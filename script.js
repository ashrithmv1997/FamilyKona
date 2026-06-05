const messages =
document.getElementById("messages");

const input =
document.getElementById("messageInput");

const sendBtn =
document.getElementById("sendBtn");

function addMessage(
text,
type="user"
){

const div =
document.createElement("div");

div.className =
`message ${type}`;

div.innerText = text;

messages.appendChild(div);

messages.scrollTop =
messages.scrollHeight;

}

sendBtn.onclick = () => {

const text =
input.value.trim();

if(!text) return;

addMessage(text,"me");

input.value = "";

setTimeout(()=>{

addMessage(
"🐨 Kona: Interesting nonsense detected.",
"bot"
);

},500);

};