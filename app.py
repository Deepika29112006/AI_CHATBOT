from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
from groq import Groq
import os

from utils.database import (
    init_db,
    create_conversation,
    save_message,
    get_messages,
    get_conversations,
    get_all_messages,
    delete_conversation,
    update_conversation_title
)

load_dotenv()

app = Flask(__name__)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# Current conversation
current_conversation_id = None


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    global current_conversation_id

    data = request.get_json()
    user_message = data["message"]
    if current_conversation_id is None:
      current_conversation_id = create_conversation("New Chat")

    # Save user message
    save_message(current_conversation_id, "user", user_message)

    # Load history
    history = get_messages(current_conversation_id)

    # Update title on first message
    if len(history) == 1:
        update_conversation_title(current_conversation_id, user_message[:30])

    messages = [
        {
            "role": "system",
            "content": "You are a helpful AI assistant."
        }
    ]

    for msg in history:
        messages.append({
            "role": msg["role"],
            "content": msg["content"]
        })

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=messages
    )

    ai_reply = response.choices[0].message.content

    save_message(current_conversation_id, "assistant", ai_reply)

    return jsonify({
    "reply": ai_reply,
    "conversation_id": current_conversation_id
})



@app.route("/new_chat", methods=["POST"])
def new_chat():

    global current_conversation_id

    current_conversation_id = create_conversation("New Chat")

    return jsonify({
        "status": "success"
    })
@app.route("/conversations")
def conversations():

    chats = get_conversations()

    return jsonify([
        {
            "id": chat["id"],
            "title": chat["title"],
            "created_at": chat["created_at"]
        }
        for chat in chats
    ])


@app.route("/conversation/<int:conversation_id>")
def conversation(conversation_id):

    global current_conversation_id

    current_conversation_id = conversation_id

    messages = get_all_messages(conversation_id)

    return jsonify(messages)


@app.route("/delete/<int:conversation_id>", methods=["DELETE"])
def delete(conversation_id):

    delete_conversation(conversation_id)

    return jsonify({"status": "deleted"})

if __name__ == "__main__":
    init_db()
    app.run(debug=True)


