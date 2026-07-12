const sendBtn = document.getElementById("send-btn");
const input = document.getElementById("message");
const chatBox = document.getElementById("chat-box");
const newChatBtn = document.getElementById("new-chat");

async function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
userDiv.innerText = message;
chatBox.appendChild(userDiv);
   // Show typing indicator
const typingDiv = document.createElement("div");
typingDiv.className = "bot-message";
typingDiv.id = "typing";
typingDiv.innerText = "🤖 Thinking...";
chatBox.appendChild(typingDiv);
input.value = "";
chatBox.scrollTop = chatBox.scrollHeight;
    const response = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const data = await response.json();



// Remove typing indicator
const typing = document.getElementById("typing");

if (typing) {
    typing.remove();
}

const botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.innerText = data.reply;
    chatBox.appendChild(botDiv);
    loadConversations();
    chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

newChatBtn.addEventListener("click", async function () {

    await fetch("/new_chat", {
        method: "POST"
    });

    chatBox.innerHTML = `
        <div class="bot-message">
            👋 Hello! I'm your AI Assistant.
        </div>
    `;

});
const historyDiv = document.getElementById("history");

async function loadConversations() {

    const response = await fetch("/conversations");

    const chats = await response.json();

    historyDiv.innerHTML = "";

    chats.forEach(chat => {

    const div = document.createElement("div");
div.className = "history-item";

// Chat title
const title = document.createElement("span");
title.innerText = chat.title;
title.style.cursor = "pointer";

title.onclick = () => loadConversation(chat.id);

// Delete button
const delBtn = document.createElement("button");
delBtn.innerText = "🗑";
delBtn.className = "delete-btn";

delBtn.onclick = async (e) => {

    e.stopPropagation();

    if(confirm("Delete this conversation?")){

        await fetch(`/delete/${chat.id}`,{
            method:"DELETE"
        });

        loadConversations();

        chatBox.innerHTML = `
        <div class="bot-message">
            Conversation deleted.
        </div>
        `;
    }

};

div.appendChild(title);
div.appendChild(delBtn);

historyDiv.appendChild(div);    
    });

}

loadConversations();
async function loadConversation(id) {

    const response = await fetch(`/conversation/${id}`);

    const messages = await response.json();

    chatBox.innerHTML = "";

    messages.forEach(msg => {

        const div = document.createElement("div");

        if (msg.role === "user") {
            div.className = "user-message";
        } else {
            div.className = "bot-message";
        }

        div.innerText = msg.content;

        chatBox.appendChild(div);

    });

    chatBox.scrollTop = chatBox.scrollHeight;

}    