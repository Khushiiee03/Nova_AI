import Avatar from "./Avatar";
import { FaRegCopy } from "react-icons/fa";

function MessageBubble({ sender, message }) {
  const isUser = sender === "user";

  const copyMessage = () => {
    navigator.clipboard.writeText(message);
    alert("Copied!");
  };

  return (
    <div
      className={`flex items-start gap-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && <Avatar type="ai" />}

      <div
        className={`max-w-[75%] rounded-3xl px-6 py-4 shadow-xl transition-all duration-300 ${
          isUser
            ? "bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white rounded-br-md"
            : "bg-slate-900 border border-slate-700 text-gray-100 rounded-bl-md"
        }`}
      >
        <div className="flex flex-col gap-3">
          <p className="whitespace-pre-wrap leading-7 text-[15px]">
            {message}
          </p>

          {!isUser && (
            <button
              onClick={copyMessage}
              className="self-end flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
            >
              <FaRegCopy />
              Copy
            </button>
          )}
        </div>
      </div>

      {isUser && <Avatar type="user" />}
    </div>
  );
}

export default MessageBubble;