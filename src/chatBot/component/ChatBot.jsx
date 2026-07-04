import { useState } from 'react';
import ChatInput  from './chatInput/ChatInput';
import ChatMessages  from './chatMessages/ChatMessages'
import "./ChatBot.css";

function ChatBot() {

  const sampleMessages = [
    { message: "Hello! Can you help me with a question?", sender: "user" },
    { message: "Hi there! I would be happy to help. What's on your mind?", sender: "bot" },
    { message: "I am building a chat application using React and CSS.", sender: "user" },
    { message: "That sounds like an excellent project! Are you using functional components?", sender: "bot" },
    { message: "Yes, I am using React hooks like useState for the chat history.", sender: "user" },
    { message: "Awesome. Hooks make state management much cleaner to read.", sender: "bot" },
    { message: "I ran into a small bug where a vertical scrollbar appeared on my page.", sender: "user" },
    { message: "Ah, the classic screen overflow. Did it happen because of the 100vh container sizing?", sender: "bot" },
    { message: "Exactly! The padding was making it taller than the window.", sender: "user" },
    { message: "A fast trick for that is adding box-sizing: border-box to your layout properties.", sender: "bot" },
    { message: "I added that, and now the page fits perfectly without breaking.", sender: "user" },
    { message: "Terrific! Now you can restrict the scrolling just to the message window block.", sender: "bot" },
    { message: "How do I ensure the scrolling window updates to the bottom on new texts?", sender: "user" },
    { message: "You can use a React useRef hook to grab the container element and scroll it into view.", sender: "bot" },
    { message: "Got it! Thanks for walking me through the setup.", sender: "user" }
  ];

  const [chatDetails, setChatDetails] = useState(sampleMessages);

    return (
        <div className="chat-container">
            <ChatMessages chatDetails={chatDetails} />
            <ChatInput chatDetails={chatDetails} setChatDetails={setChatDetails} />
        </div>
    );
}
export default ChatBot;