function sendChatMessage(form, text) {
  if (!text) return;
  const messages = form.parentElement.querySelector("[data-chat-messages]");
  if (!messages) return;

  const user = document.createElement("div");
  user.className = "chat-bubble user";
  user.textContent = text;
  messages.appendChild(user);

  const lower = text.toLowerCase();
  let reply =
    "For this demo, prepare a clear list of questions and keep the information limited to administrative details.";
  if (lower.includes("quotation") || lower.includes("cost"))
    reply =
      "Compare each sample quotation by treatment estimate, doctor fees, hospital charges, accommodation and travel. Confirm inclusions directly with the provider.";
  if (lower.includes("document"))
    reply =
      "A typical checklist includes a passport copy, relevant medical summary, diagnostic reports and a list of current medicines for provider review.";
  if (lower.includes("travel") || lower.includes("visa"))
    reply =
      "Plan passport validity, visa requirements, accommodation, airport pickup, local transportation and interpreter needs. Official sources determine visa decisions.";

  const assistant = document.createElement("div");
  assistant.className = "chat-bubble assistant";
  assistant.textContent = reply;
  messages.appendChild(assistant);
  messages.scrollTop = messages.scrollHeight;
}

function initInteractions() {
  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (form.matches("[data-demo-form]")) {
      event.preventDefault();
      const success = form.querySelector("[data-form-success]");
      if (success) success.hidden = false;
      return;
    }

    if (form.matches("[data-chat-form]")) {
      event.preventDefault();
      const input = form.elements.message;
      sendChatMessage(form, input?.value.trim());
      if (input) input.value = "";
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const toggle = target?.closest("[data-toggle-password]");
    if (toggle) {
      const input = toggle.parentElement.querySelector("input");
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
      return;
    }

    const prompt = target?.closest("[data-prompt]");
    if (prompt) {
      const form = prompt.closest(".chat-layout")?.querySelector("[data-chat-form]") ||
        prompt.closest(".assistant-demo")?.querySelector("[data-chat-form]");
      if (form) sendChatMessage(form, prompt.dataset.prompt);
      return;
    }

    const clear = target?.closest("[data-clear-chat]");
    if (clear) {
      const messages = clear
        .closest(".chat-window")
        ?.querySelector("[data-chat-messages]");
      if (messages)
        messages.innerHTML =
          '<div class="chat-bubble assistant">Conversation cleared. How can I help with administrative coordination?</div>';
    }
  });
}

initInteractions();
