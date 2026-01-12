"use client";
import { useEffect, useState } from "react";
import { FileText, FolderGit2, User, Github, Sparkles } from "lucide-react";
import clsx from "clsx";

export function StickyNavigator() {
  const [isDarkBg, setIsDarkBg] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const x = window.innerWidth / 2;
      const y = window.innerHeight - 80;
      const elements = document.elementsFromPoint(x, y);
      const darkSection = elements.find((el) => 
        el.getAttribute("data-theme") === "dark" || el.closest('[data-theme="dark"]')
      );
      setIsDarkBg(!!darkSection);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const NAV_ITEMS = [
    { icon: <FileText size={18} />, label: "Resume", action: () => window.open('/resume.pdf', '_blank') },
    { icon: <FolderGit2 size={18} />, label: "Projects", action: () => scrollToSection('projects') },
    { icon: <User size={18} />, label: "Profile", action: () => scrollToSection('about') },
    { icon: <Github size={18} />, label: "GitHub", action: () => window.open('https://github.com/manasranjan', '_blank') },
    { icon: <Sparkles size={18} />, label: "Skills", action: () => scrollToSection('skills') },
  ];

  return (
    <>
      <style jsx global>{`
        @keyframes spin-ray {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-ray {
          animation: spin-ray 1.5s linear 1 forwards; 
        }
      `}</style>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 group">
        
        <div className="absolute -inset-[2px] rounded-full overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0">
          <div className="absolute -inset-[100%] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#0000_80%,#ffffff_100%)] group-hover:animate-ray" />
        </div>

        <div className={clsx(
          "relative z-10 flex gap-5 px-6 py-2.5 rounded-full backdrop-blur-xl shadow-2xl transition-all duration-300",
          "border ring-1 inset",
          isDarkBg 
            ? "bg-white/10 border-white/20 ring-white/10" 
            : "bg-black/5 border-black/10 ring-black/5",
          
          "group-hover:bg-gray-900 group-hover:border-transparent"
        )}>
          
          {NAV_ITEMS.map((item, index) => (
            <button 
              key={index}
              onClick={item.action}
              className="group/icon relative flex items-center justify-center p-2"
            >
              <span className={clsx(
                "transition-transform duration-300 ease-out group-hover/icon:scale-110", 
                isDarkBg 
                  ? "text-white" 
                  : "text-[#323232] group-hover:text-white"
              )}>
                {item.icon}
              </span>

              <span className="absolute -top-10 px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider bg-white text-black opacity-0 translate-y-2 group-hover/icon:opacity-100 group-hover/icon:translate-y-0 transition-all duration-200 pointer-events-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}