import { useAuthContext } from "../../context/AuthContext";
import { extractTime } from "../../utils/extractTime";
import useConversation from "../../zustand/useConversation";

const Message = ({ message }) => {
  const { authUser } = useAuthContext();
  const { selectedConversation } = useConversation();

  const fromMe = message.senderId === authUser._id;
  const formattedTime = extractTime(message.createdAt);
  const chatClassName = fromMe ? "chat-end" : "chat-start";
  const bubbleBgColor = fromMe ? "bg-blue-500" : "";
  const shakeClass = message.shouldShake ? "shake" : "";

  const profilePic =
    (fromMe ? authUser?.profilePic : selectedConversation?.profilePic) ?? "";

console.log("🧾 profilePic from Message:", profilePic);
console.log("fromMe:", fromMe);
console.log("authUser:", authUser);
console.log("selectedConversation:", selectedConversation);

  const backendBase = import.meta.env.VITE_BACKEND_URL ;
  const imgUrl = profilePic.startsWith("/")
    ? `${backendBase}${profilePic}`
    : profilePic;

  return (
    <div className={`chat ${chatClassName}`}>
      <div className="chat-image avatar">
        <div className="w-10 rounded-full">
          <img
            alt="avatar"
            src={imgUrl}
            
          />
        </div>
      </div>
      <div className={`chat-bubble text-white ${bubbleBgColor} ${shakeClass} pb-2`}>
        {message.message}
      </div>
      <div className="chat-footer opacity-50 text-xs flex gap-1 items-center">
        {formattedTime}
      </div>
    </div>
  );
};

export default Message;
