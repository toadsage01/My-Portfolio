import { Moon } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <div className="w-full h-full pointer-events-none z-50">
        
      {/* TOP LEFT: Coded By Text */}
      <div className="absolute top-6 left-6 pointer-events-auto">
        <Link 
          href="https://www.linkedin.com/in/manasranjan17" 
          target="_blank"
          // FIXED: Changed size to text-[10px] (very small)
          className="text-[#323232] font-medium hover:underline text-[10px] tracking-widest uppercase transition-colors"
        >
          Coded by Manas
        </Link>
      </div>

      {/* TOP RIGHT: Theme Toggles */}
      <div className="absolute top-6 right-6 flex items-center gap-3 pointer-events-auto">
        {/* 1. Main Toggle */}
        <button className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-[#323232] hover:bg-black/20 transition-colors backdrop-blur-md">
          <Moon size={18} fill="currentColor" className="opacity-80"/>
        </button>
        
        {/* 2. Theme 2 Circle */}
        <div className="w-3 h-3 rounded-full border border-[#323232] bg-transparent hover:bg-[#323232]/20 cursor-pointer transition-colors" title="Theme 2"></div>
        
        {/* 3. Theme 3 Circle */}
        <div className="w-3 h-3 rounded-full border border-[#323232] bg-transparent hover:bg-[#323232]/20 cursor-pointer transition-colors" title="Theme 3"></div>
      </div>

    </div>
  );
}