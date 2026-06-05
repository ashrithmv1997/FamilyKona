const messages = document.getElementById("messages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

// Replace with your Worker URL
const WORKER_URL =
  "wss://family-kona-api.ashrithmv.workers.dev";

let ws;

function connect() {

  ws = new WebSocket(WORKER_URL);

  ws.onopen = () => {
    console.log("Connected to Family Kona");
  };

  ws.onmessage = (event) => {

    const data = JSON.parse(event.data);

    addMessage(
      data.user,
      data.message,
      "user"
    );

  };

  ws.onclose = () => {

    console.log(
      "Disconnected. Reconnecting..."
    );

    setTimeout(
      connect,
      2000
    );

  };

}

connect();

const username =
  localStorage.getItem("konaUser")
  ||
  prompt("Enter nickname");

localStorage.setItem(
  "konaUser",
  username
);

function addMessage(
  user,
  text,
  type
) {

  const div =
    document.createElement("div");

  div.className =
    `message ${type}`;

  div.innerHTML = `
    <b>${user}</b><br>
    ${text}
  `;

  messages.appendChild(div);

  messages.scrollTop =
    messages.scrollHeight;

}

function sendMessage() {

  const text =
    input.value.trim();

  if (!text) return;

  addMessage(
    username,
    text,
    "me"
  );

  ws.send(
    JSON.stringify({
      user: username,
      message: text
    })
  );

  input.value = "";

}

sendBtn.addEventListener(
  "click",
  sendMessage
);

input.addEventListener(
  "keypress",
  (e) => {

    if (
      e.key === "Enter"
    ) {
      sendMessage();
    }

  }
);
