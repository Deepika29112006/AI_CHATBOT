# 🤖 AI ChatBot

An AI-powered chatbot web application built using **Flask**, **Groq API**, **SQLite**, **HTML**, **CSS**, and **JavaScript**.

The chatbot allows users to have intelligent conversations with an AI assistant, maintains conversation history, supports multiple chats, and remembers context within each conversation.

---

## 🚀 Features

- 💬 Chat with AI using Groq API
- 🧠 Context-aware conversations
- ➕ Create New Chat
- 📜 View Previous Conversations
- 💾 Store chat history using SQLite
- 📝 Automatic conversation titles
- ⚡ Fast and responsive interface
- 🎨 ChatGPT-inspired UI

---

## 🛠️ Technologies Used

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- SQLite
- Groq API
- python-dotenv

---

## 📂 Project Structure

```
AI_ChatBot/
│
├── app.py
├── requirements.txt
├── .env
│
├── database/
│   └── chatbot.db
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
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/AI_ChatBot.git
```

### 2. Open the project

```bash
cd AI_ChatBot
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the virtual environment

Windows

```bash
venv\Scripts\activate
```

Mac/Linux

```bash
source venv/bin/activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

---

## 🔑 API Key Setup

Create a file named **.env**

Add your Groq API key

```env
GROQ_API_KEY=your_api_key_here
```

---

## ▶️ Run the Application

```bash
python app.py
```

Open your browser and visit

```
http://127.0.0.1:5000
```

---

## 📌 How It Works

1. User enters a message.
2. Flask receives the request.
3. Previous conversation history is loaded from SQLite.
4. The complete conversation is sent to the Groq API.
5. AI generates a response.
6. User and AI messages are saved in the database.
7. Conversation titles are generated automatically from the first user message.

---

## 📸 Features Demonstrated

- AI conversation
- Context memory
- New Chat
- Conversation History
- Automatic Chat Titles
- SQLite Database Storage

---

## 📷 Screenshots

Add screenshots of your chatbot interface here.

Example:

- Home Screen
- Chat Window
- Conversation History

---

## 🔮 Future Improvements

- Delete Conversation
- Rename Conversation
- AI Typing Animation
- Streaming Responses
- User Authentication
- Dark/Light Mode
- Voice Chat
- File Upload Support

---

## 👩‍💻 Author

**Deepika Uppu**

B.Tech CSE (AI & ML)

---

## 📄 License

This project is developed for educational purposes.