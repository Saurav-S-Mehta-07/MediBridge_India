function initInteractions() {
  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const success = form.querySelector("[data-form-success]");
      if (success) success.hidden = false;
    });
  });

  document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = button.parentElement.querySelector("input");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      button.setAttribute(
        "aria-label",
        show ? "Hide password" : "Show password",
      );
    });
  });

  document.querySelectorAll("[data-chat-form]").forEach((form) => {
    const messages = form.parentElement.querySelector("[data-chat-messages]");
    const clear = form.parentElement.querySelector("[data-clear-chat]");
    const send = (text) => {
      if (!text) return;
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
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.elements.message;
      send(input.value.trim());
      input.value = "";
    });
    form.parentElement.querySelectorAll("[data-prompt]").forEach((button) => {
      button.addEventListener("click", () => send(button.dataset.prompt));
    });
    if (clear)
      clear.addEventListener("click", () => {
        messages.innerHTML =
          '<div class="chat-bubble assistant">Conversation cleared. How can I help with administrative coordination?</div>';
      });
  });
}

if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", initInteractions);
else initInteractions();
