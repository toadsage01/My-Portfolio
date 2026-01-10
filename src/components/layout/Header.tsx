import { Moon } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <div className="w-full h-full pointer-events-none z-50">
        
      <div className="absolute top-6 left-6 pointer-events-auto">
        <Link 
          href="https://www.linkedin.com/in/manasranjan17" 
          target="_blank"
          className="text-[#323232] font-medium hover:underline text-[10px] tracking-widest camelcase transition-colors"
        >
          Coded by <u>Manas</u>
        </Link>
      </div>

      
      <div className="absolute top-6 right-6 flex items-center gap-3 pointer-events-auto">
        <button className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-[#323232] hover:bg-black/20 cursor-pointer transition-colors backdrop-blur-md">
          <Moon size={18} fill="currentColor" className="opacity-80"/>
        </button>
        
        
        <div className="w-10 h-10 rounded-full border border-[transparent] bg-black/5 hover:bg-[#323232]/20 cursor-pointer transition-colors" title="Theme 2"></div>
        <div className="w-10 h-10 rounded-full border border-[transparent] bg-black/10 hover:bg-[#323232]/20 cursor-pointer transition-colors" title="Theme 3"></div>
      </div>

    </div>
  );
}