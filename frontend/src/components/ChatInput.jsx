import { useRef } from "react";
import { uploadPDF } from "../services/upload";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

function ChatInput({ onSend, setMessages }) {
  const fileInputRef = useRef(null);

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  const handleSend = () => {
    if (!transcript.trim()) return;

    onSend(transcript);

    resetTranscript();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      await uploadPDF(file);

      setMessages((prev) => [
        ...prev,
        {
          sender: "user",
          message: `📄 ${file.name}`,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message: "❌ Failed to upload PDF.",
        },
      ]);
    }
  };

  if (!browserSupportsSpeechRecognition) {
    return <h2>Your browser doesn't support Speech Recognition.</h2>;
  }

  return (
    <div className="bg-slate-950 p-6">
      <div className="max-w-5xl mx-auto">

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
            value={transcript}
            readOnly
            className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-500"
          />

          <button
            onClick={() =>
              SpeechRecognition.startListening({
                continuous: true,
                language: "en-IN",
              })
            }
            className={`text-xl ${
              listening ? "text-red-500 animate-pulse" : ""
            }`}
          >
            🎤
          </button>

          <button
            onClick={() => SpeechRecognition.stopListening()}
            className="text-yellow-400"
          >
            ⏹
          </button>

          <button
            onClick={handleSend}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 rounded-2xl hover:scale-105 transition"
          >
            ➤
          </button>

        </div>

        {listening && (
          <p className="text-red-400 mt-2">
            🎤 Listening...
          </p>
        )}

      </div>
    </div>
  );
}

export default ChatInput;