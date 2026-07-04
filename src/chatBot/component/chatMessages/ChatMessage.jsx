import UserProfileImage from '../../../assets/user.png';
import BotProfileImage from '../../../assets/chatbot.png';
import './ChatMessages.css'


function ChatMessage(props) {
  const { message, sender } = props; // destructure

  return (
    <div
      className={
        sender == "user" ?
          "chat-message chat-message-user" :
          "chat-message "}>
      {sender == "bot" && (
        <img className="chat-message-profile" src={BotProfileImage} width="50" />
      )}
      <div className="chat-message-text">
        {message}
      </div>
      {sender == "user" && (
        <img className="chat-message-profile" src={UserProfileImage} width="50" />
      )}
    </div>
  );
}

export default ChatMessage;