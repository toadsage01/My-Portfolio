export function StickyNavigator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-3 rounded-full flex gap-6 items-center shadow-lg">
        {/* Placeholders for icons 'a' to 'e' */}
        {['a', 'b', 'c', 'd', 'e'].map((item, index) => (
            <button 
                key={index}
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold hover:bg-white/40 transition-all"
            >
                {item}
            </button>
        ))}
      </div>
    </div>
  );
}