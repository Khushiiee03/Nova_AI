function Avatar({ type }) {
  return (
    <div
      className={`w-11 h-11 rounded-full flex items-center justify-center text-lg font-bold
      ${
        type === "ai"
          ? "bg-gradient-to-r from-violet-600 to-blue-600"
          : "bg-slate-700"
      }`}
    >
      {type === "ai" ? "🤖" : "👤"}
    </div>
  );
}

export default Avatar;
