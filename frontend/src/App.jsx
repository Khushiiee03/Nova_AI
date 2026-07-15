import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

import { sendMessage } from "./services/api";

function App() {
  const welcomeMessage = {
    sender: "ai",
    message: "👋 Hello! I'm NovaAI. How can I help you today?",
  };

  const [messages, setMessages] = useState([welcomeMessage]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        message: text,
      },
    ]);

    setLoading(true);

    try {
      const data = await sendMessage(text);

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message: data.reply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message: "❌ Failed to connect to NovaAI.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([welcomeMessage]);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <Sidebar onNewChat={handleNewChat} />

      <div className="flex flex-col flex-1">
        <Header />

        <ChatWindow
          messages={messages}
          loading={loading}
        />

        <ChatInput
          onSend={handleSend}
          setMessages={setMessages}
        />
      </div>
    </div>
  );
}

export default App;