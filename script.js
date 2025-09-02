const input = document.getElementById("input");
const sendBtn = document.getElementById("send");
const messages = document.getElementById("messages");
const agendaList = document.getElementById("agenda-list");

function addMessage(text, sender="bot") {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

sendBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "user");
  input.value = "";

  // IA simulada básica
  if (text.toLowerCase().includes("agenda")) {
    const item = text.replace(/agenda/gi, "").trim();
    const li = document.createElement("li");
    li.textContent = item;
    agendaList.appendChild(li);
    addMessage("✅ Agendado: " + item);
  } else {
    addMessage("🤖 Estoy aquí para ayudarte con tu agenda y tus ideas.");
  }
});
