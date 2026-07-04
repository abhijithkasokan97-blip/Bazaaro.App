import { useRef, useEffect } from "react";
import ChatMessage  from './ChatMessage'
import './ChatMessages.css';


function ChatMessages({ chatDetails }) {
    const chatMessageContainerRef = useRef(null);

    useEffect(() => {
        const containerElem = chatMessageContainerRef.current;
        if (containerElem) {
            containerElem.scrollTop = containerElem.scrollHeight;
        }
        }, 
        [chatDetails]
    ); // Run when after the component is created

    return (
        <div
            className="chat-message-container"
            ref={chatMessageContainerRef}
        >
            {chatDetails.map((chat, index) => (
                <ChatMessage
                    message={chat.message}
                    sender={chat.sender}
                    key={index} />
            ))
            }
        </div>
    );
}

export default ChatMessages;