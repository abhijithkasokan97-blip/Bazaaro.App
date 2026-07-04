import { useState } from "react";
import { Chatbot } from "supersimpledev";
import './ChatInput.css';

function ChatInput({ chatDetails, setChatDetails }) {
  const [inputText, setInput] = useState('');

  function onInputChanges(event) {
    setInput(event.target.value);
  }

  function onSendMessage() {
    let updateChatDetails = [
      ...chatDetails,
      {
        message: inputText,
        sender: "user"
      }
    ];

    setChatDetails(updateChatDetails);
    setInput("");

    const response = Chatbot.getResponse(inputText);
    updateChatDetails = [
      ...updateChatDetails,
      {
        message: response,
        sender: "bot"
      }
    ];
    setChatDetails(updateChatDetails);
  }

  return (
    <div className="chat-input-container">
      <input
        className="chat-input"
        placeholder="Type your message"
        size="30"
        value={inputText}
        onChange={onInputChanges}
      >
      </input>
      <button className="primary-btn" onClick={onSendMessage}>Send</button>
    </div>
  );
}

export default ChatInput;