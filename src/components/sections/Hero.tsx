import { StickyNavigator } from "../ui/StickyNavigator";
import { Header } from "../layout/Header";

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-[#9ea2a3] overflow-hidden flex flex-col">
      <Header />

      {/* Main Container */}
      <div className="flex-1 w-full h-full flex flex-col md:flex-row max-w-7xl mx-auto px-6 relative">
        
        {/* LEFT COLUMN: Text Content */}
        {/* Removed pt-20. Added justify-center to vertically center the whole block */}
        <div className="w-full md:w-1/2 h-full flex flex-col justify-center text-[#323232] z-10">
          
          {/* This wrapper ensures the text block itself stays together */}
          <div className="flex flex-col">
            <h1 className="text-5xl md:text-7xl font-bold mb-2">I'm Manas Ranjan</h1>
            <h2 className="text-2xl md:text-3xl font-light text-[#323232]/90 mb-6">AI/ML Developer</h2>
            
            <p className="max-w-md text-[#323232]/80 leading-relaxed mb-10 font-medium">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="flex flex-col items-start gap-2">
              <span className="text-sm font-bold text-[#323232] uppercase tracking-wider">
                Got a Project in mind? Let's talk
              </span>
              <button className="bg-[#323232] text-white font-bold py-3 px-8 rounded-full hover:bg-black transition-transform hover:scale-105 flex items-center gap-2 shadow-lg">
                Let's talk or Hire me <span>-&gt;</span>
              </button>
            </div>
          </div>
        
        </div>

        {/* RIGHT COLUMN: Image Cut */}
        {/* Added items-center and justify-center to float the image exactly in the middle */}
        <div className="w-full md:w-1/2 h-full relative flex items-center justify-center md:justify-end">
             <div className="relative w-[80%] h-[70%] bg-[#323232]/10 rounded-t-full border-t border-l border-r border-[#323232]/20 backdrop-blur-sm overflow-hidden z-0">
                <div className="absolute inset-0 flex items-center justify-center text-[#323232]/50 font-bold tracking-widest uppercase">
                    [Image Cutout]
                </div>
             </div>
        </div>
      </div>

      <StickyNavigator />
    </section>
  );
}