import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { z } from "zod";
import { Button, Eyebrow, Photo } from "../../components/ui/Primitives.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(12, "Password must be at least 12 characters."),
});
const registerSchema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(12, "Use at least 12 characters."),
});

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login, register: registerAccount } = useAuth();
  const navigate = useNavigate();
  const schema = isRegister ? registerSchema : loginSchema;
  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(values) {
    setSubmitting(true);
    setNotice("");
    try {
      const user = isRegister
        ? await registerAccount(values)
        : await login(values.email, values.password);
      const target =
        user.role === "PATIENT"
          ? "/portal/patient"
          : user.role === "HOSPITAL"
            ? "/portal/hospital"
            : "/portal/admin";
      navigate(target);
    } catch (error) {
      setNotice(error.message || "Unable to complete authentication.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <Photo
          id="photo-1576091160550-2173dba999ef"
          alt="Stethoscope beside a laptop used to review care information"
          className="auth-photo"
        />
        <div className="auth-visual-copy">
          <Eyebrow light>A more considered journey</Eyebrow>
          <h2>
            Clarity for the
            <br />
            steps ahead.
          </h2>
          <p>A coordination concept for international care in India.</p>
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <Eyebrow>
            {isRegister ? "Begin your journey" : "Welcome back"}
          </Eyebrow>
          <h1>{isRegister ? "Create your account." : "Good to see you."}</h1>
          <p>
            {isRegister
              ? "Set up a space to keep your care journey organized."
              : "Sign in to continue to your patient space."}
          </p>
          <div className="demo-auth-warning">
            <LockKeyhole size={17} />
            <span>
              Use your account only for demonstration or authorized platform
              activity.
            </span>
          </div>
          <form
            className="auth-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {isRegister && (
              <label>
                Full name
                <input
                  autoComplete="name"
                  {...registerField("name")}
                  placeholder="Your name"
                />
                {errors.name && (
                  <span className="field-error">{errors.name.message}</span>
                )}
              </label>
            )}
            <label>
              Email address
              <input
                type="email"
                autoComplete="email"
                {...registerField("email")}
                placeholder="you@example.com"
              />
              {errors.email && (
                <span className="field-error">{errors.email.message}</span>
              )}
            </label>
            <label>
              Password
              <input
                type="password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                {...registerField("password")}
                placeholder="At least 12 characters"
              />
              {errors.password && (
                <span className="field-error">{errors.password.message}</span>
              )}
            </label>
            <button
              className="button button-dark auth-submit"
              type="submit"
              disabled={submitting}
            >
              {submitting
                ? "Please wait..."
                : isRegister
                  ? "Create account"
                  : "Log in"}
              <ArrowUpRight size={16} />
            </button>
          </form>
          {notice && (
            <p className="form-notice" role="status">
              {notice}
            </p>
          )}
          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to MediBridge?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Log in" : "Create an account"}
            </Link>
          </p>
          <p className="auth-safety">
            Please do not enter real patient or health information into this
            preview.
          </p>
        </div>
      </div>
    </div>
  );
}
