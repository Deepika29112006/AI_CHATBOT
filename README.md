# 🤖 AI ChatBot

An AI-powered chatbot web application built using **Flask**, **Groq API**, **SQLite**, **HTML**, **CSS**, and **JavaScript**.

The chatbot allows users to chat with an AI assistant, maintains conversation history, supports multiple conversations, and remembers context within each chat session.

---

# 🚀 Features

- 💬 AI Chat using Groq API
- 🧠 Context-aware conversations
- ➕ Create New Chat
- 📜 View Previous Conversations
- 🗑 Delete Conversations
- 💾 SQLite Database Storage
- 📝 Automatic Chat Titles
- ⌛ Typing Indicator
- ⚡ Fast & Responsive Interface
- 🎨 ChatGPT-inspired UI

---

# 🛠 Technologies Used

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- SQLite
- Groq API
- python-dotenv

---

# 📂 Project Structure

```
AI_CHATBOT/
│
├── app.py
├── requirements.txt
├── README.md
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── utils/
│   └── database.py
│
└── database/
```

---

# ⚙ Installation

Clone the repository

```bash
git clone https://github.com/Deepika29112006/AI_CHATBOT.git
```

Move into the project folder

```bash
cd AI_CHATBOT
```

Create virtual environment

```bash
python -m venv venv
```

Activate virtual environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / Mac

```bash
source venv/bin/activate
```

Install packages

```bash
pip install -r requirements.txt
```

---

# 🔑 API Key Setup

Create a `.env` file.

Add:

```
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

---

# ▶ Run

```bash
python app.py
```

Open

```
http://127.0.0.1:5000
```

---

# 📌 How It Works

1. User enters a message.
2. Flask receives the request.
3. Conversation history is loaded from SQLite.
4. The complete conversation is sent to the Groq API.
5. AI generates a response.
6. Both user and AI messages are stored in the database.
7. Users can create, view, and delete conversations.

---

# ✅ Features Demonstrated

- AI Conversation
- Context Memory
- New Chat
- Conversation History
- Delete Conversation
- Automatic Chat Titles
- Typing Indicator
- SQLite Storage

---

# 🔮 Future Improvements

- Rename Conversations
- Voice Chat
- Streaming Responses
- User Authentication
- File Upload Support
- Export Chat History

---

# 👩‍💻 Author

**Deepika Uppu**

B.Tech CSE (AI & ML)

---

# 📄 License

Developed for educational purposes.