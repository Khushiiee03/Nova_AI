function Sidebar({ onNewChat }) {
  return (
    <aside className="w-80 h-screen bg-[#0B1120] border-r border-slate-800 flex flex-col justify-between">

      <div>

        <div className="p-6 border-b border-slate-800">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
            NovaAI
          </h1>

          <p className="text-slate-400 mt-2 text-sm">
            Smart AI Assistant powered by Gemini
          </p>

          <button
            onClick={onNewChat}
            className="w-full mt-6 bg-gradient-to-r from-violet-600 to-indigo-600 hover:scale-105 transition-all duration-300 py-3 rounded-2xl font-semibold shadow-lg"
          >
            ✨ New Chat
          </button>
        </div>

        <div className="p-6">
          <h2 className="text-xs uppercase tracking-widest text-slate-500 mb-4">
            Recent Chats
          </h2>

          <div className="space-y-3">

            <button className="w-full text-left bg-slate-900 p-4 rounded-xl">
              📄 Resume Analyzer
            </button>

            <button className="w-full text-left bg-slate-900 p-4 rounded-xl">
              💻 Python Questions
            </button>

            <button className="w-full text-left bg-slate-900 p-4 rounded-xl">
              🤖 AI Interview
            </button>

          </div>
        </div>

      </div>

      <div className="p-6 border-t border-slate-800">
        <p className="text-center text-xs text-slate-600">
          NovaAI v1.0
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;