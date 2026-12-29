import fs from 'node:fs/promises'
import path from 'node:path'
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3'
import { env } from '../config/env.js'

function s3Client() {
  return new S3Client({
    region: env.AWS_REGION,
    ...(env.AWS_S3_ENDPOINT ? { endpoint: env.AWS_S3_ENDPOINT, forcePathStyle: true } : {}),
  })
}

export async function putPrivateFile(storageKey, buffer, mediaType) {
  if (env.STORAGE_DRIVER === 'local') {
    const filePath = path.resolve(env.PRIVATE_STORAGE_DIR, storageKey)
    await fs.mkdir(path.dirname(filePath), { recursive: true })
    await fs.writeFile(filePath, buffer, { mode: 0o600 })
    return
  }
  await s3Client().send(new PutObjectCommand({
    Bucket: env.AWS_S3_BUCKET,
    Key: storageKey,
    Body: buffer,
    ContentType: mediaType,
    ServerSideEncryption: 'AES256',
  }))
}

export async function getPrivateFile(storageKey) {
  if (env.STORAGE_DRIVER === 'local') {
    const filePath = path.resolve(env.PRIVATE_STORAGE_DIR, storageKey)
    return fs.readFile(filePath)
  }
  const response = await s3Client().send(new GetObjectCommand({
    Bucket: env.AWS_S3_BUCKET,
    Key: storageKey,
  }))
  const chunks = []
  for await (const chunk of response.Body) chunks.push(Buffer.from(chunk))
  return Buffer.concat(chunks)
}
