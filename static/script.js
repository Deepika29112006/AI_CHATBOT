const sendBtn = document.getElementById("send-btn");
const input = document.getElementById("message");
const chatBox = document.getElementById("chat-box");
const newChatBtn = document.getElementById("new-chat");
const historyDiv = document.getElementById("history");

// Send Message
async function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    // User message
    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.innerText = message;
    chatBox.appendChild(userDiv);

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // Typing indicator
    const typingDiv = document.createElement("div");
    typingDiv.className = "bot-message";
    typingDiv.id = "typing";
    typingDiv.innerText = "🤖 Thinking...";
    chatBox.appendChild(typingDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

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

        const typing = document.getElementById("typing");
        if (typing) typing.remove();

        const botDiv = document.createElement("div");
        botDiv.className = "bot-message";
        botDiv.innerText = data.reply;
        chatBox.appendChild(botDiv);

        chatBox.scrollTop = chatBox.scrollHeight;

        loadConversations();

    } catch (err) {

        const typing = document.getElementById("typing");
        if (typing) typing.remove();

        alert("Something went wrong.");

    }

}

// Buttons
sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

// New Chat
newChatBtn.addEventListener("click", async function () {

    await fetch("/new_chat", {
        method: "POST"
    });

    chatBox.innerHTML = `
        <div class="bot-message">
            👋 Hello! I'm your AI Assistant.
        </div>
    `;

    loadConversations();

});

// Load Conversation History
async function loadConversations() {

    const response = await fetch("/conversations");
    const chats = await response.json();

    historyDiv.innerHTML = "";

    const groups = {
        "Recent": [],
        "Yesterday": [],
        "Previous 7 Days": [],
        "Older": []
    };

    const today = new Date();

    chats.forEach(chat => {

      const chatDate = new Date(chat.created_at);
        const diffDays = Math.floor(
            (today - chatDate) / (1000 * 60 * 60 * 24)
        );

        if (diffDays === 0)
            groups["Recent"].push(chat);
        else if (diffDays === 1)
            groups["Yesterday"].push(chat);
        else if (diffDays <= 7)
            groups["Previous 7 Days"].push(chat);
        else
            groups["Older"].push(chat);

    });

    for (const section in groups) {

        if (groups[section].length === 0) continue;

        const heading = document.createElement("h3");
        heading.className = "history-heading";
        heading.innerText = section;

        historyDiv.appendChild(heading);

        groups[section].forEach(chat => {

            const div = document.createElement("div");
            div.className = "history-item";

            const title = document.createElement("span");
            title.innerText = chat.title;
            title.style.cursor = "pointer";

            title.onclick = () => loadConversation(chat.id);

            const delBtn = document.createElement("button");
            delBtn.innerText = "🗑";
            delBtn.className = "delete-btn";

            delBtn.onclick = async function (e) {

                e.stopPropagation();

                if (confirm("Delete this conversation?")) {

                    await fetch(`/delete/${chat.id}`, {
                        method: "DELETE"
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

}

// Load Selected Conversation
async function loadConversation(id) {

    const response = await fetch(`/conversation/${id}`);

    const messages = await response.json();

    chatBox.innerHTML = "";

    messages.forEach(msg => {

        const div = document.createElement("div");

        div.className =
            msg.role === "user"
                ? "user-message"
                : "bot-message";

        div.innerText = msg.content;

        chatBox.appendChild(div);

    });

    chatBox.scrollTop = chatBox.scrollHeight;

}

// Load history when page opens
loadConversations();