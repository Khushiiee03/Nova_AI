import { useRef, useState } from "react";
import { uploadPDF } from "../services/upload";

function ChatInput({ onSend }) {
  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  const fileInputRef = useRef(null);

  const handleSend = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setSelectedFile(file);
    setUploadStatus("Uploading PDF...");

    try {
      const result = await uploadPDF(file);

      setUploadStatus("✅ PDF uploaded successfully!");

      console.log(result);
    } catch (error) {
      console.error(error);
      setUploadStatus("❌ Failed to upload PDF.");
    }
  };

  return (
    <div className="bg-slate-950 p-6">
      <div className="max-w-5xl mx-auto">

        {selectedFile && (
          <div className="mb-2 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-violet-400">
            📄 {selectedFile.name}
          </div>
        )}

        {uploadStatus && (
          <div className="mb-3 text-sm text-green-400">
            {uploadStatus}
          </div>
        )}

        <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-3xl px-5 py-4 shadow-xl">

          <input
            type="file"
            accept=".pdf"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current.click()}
            className="text-2xl hover:scale-110 transition"
          >
            📎
          </button>

          <input
            type="text"
            placeholder="Message NovaAI..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-500"
          />

          <button className="text-xl">
            🎤
          </button>

          <button
            onClick={handleSend}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 rounded-2xl hover:scale-105 transition"
          >
            ➤
          </button>

        </div>
      </div>
    </div>
  );
}

export default ChatInput;
