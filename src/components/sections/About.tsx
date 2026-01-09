export function About() {
  return (
    <section className="w-full bg-white text-black py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Top Row: H5 and H6 paragraphs */}
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between border-b border-gray-200 pb-12">
          <h5 className="text-xl md:text-2xl font-medium leading-relaxed md:w-1/2">
            I am a passionate AI/ML Developer dedicated to building intelligent systems. 
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
            incididunt ut labore et dolore magna aliqua.
          </h5>
          <div className="md:w-1/3 flex flex-col gap-4">
            <h6 className="text-sm md:text-base text-gray-600 leading-relaxed">
              Specializing in deep learning and full-stack integration. Lorem ipsum dolor sit amet, 
              consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation.
            </h6>
            
            {/* "More about me" Link */}
            <div className="mt-4 flex items-center gap-2 group cursor-pointer">
                <span className="font-bold text-sm uppercase tracking-wide">More about me</span>
                <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                    <span>&rarr;</span>
                </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: 60:40 Split Columns */}
        <div className="flex flex-col md:flex-row gap-12">
            {/* 60% Column */}
            <div className="w-full md:w-[60%]">
                <p className="text-lg leading-relaxed text-gray-800">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
            </div>
            
            {/* 40% Column */}
            <div className="w-full md:w-[40%]">
                 <p className="text-base leading-relaxed text-gray-600">
                    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. 
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
                </p>
            </div>
        </div>

      </div>
    </section>
  );
}