function Header() {
  return (
    <header className="h-20 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-10">

      <div>
        <h1 className="text-3xl font-bold text-white">
          🚀 NovaAI
        </h1>

        <p className="text-slate-400">
          AI Powered by Google Gemini
        </p>
      </div>

      <div className="flex gap-3">

        <button className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-xl transition">
          🌙
        </button>

        <button className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:scale-105 transition px-6 py-3 rounded-xl font-semibold">
          Upgrade
        </button>

      </div>

    </header>
  );
}

export default Header;