import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <main className="flex-1 overflow-y-auto px-12 py-8 bg-slate-950">

      <div className="max-w-4xl mx-auto space-y-6">

        {messages.map((msg, index) => (
          <MessageBubble
            key={index}
            sender={msg.sender}
            message={msg.message}
          />
        ))}

        {loading && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center text-white">
              AI
            </div>

            <div className="bg-slate-800 px-5 py-3 rounded-2xl text-slate-300">
              NovaAI is thinking...
            </div>
          </div>
        )}

        <div ref={bottomRef}></div>

      </div>

    </main>
  );
}

export default ChatWindow;