export function About() {
  return (
    <section id="about" className="w-full bg-white text-black py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between border-b border-gray-200 pb-12">
          <h5 className="text-xl md:text-2xl font-medium leading-relaxed md:w-1/2">
            I am an AI/ML Developer passionate about creating scalable solutions. 
            My work sits at the intersection of Data Science and Software Engineering.
          </h5>
          <div className="md:w-1/3 flex flex-col gap-4">
            <h6 className="text-sm md:text-base text-gray-600 leading-relaxed">
              Specializing in deep learning and full-stack integration. Lorem ipsum dolor sit amet, 
              consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation.
            </h6>
            
            <div className="mt-4 flex items-center gap-2 group cursor-pointer">
                <span className="font-bold text-sm uppercase tracking-wide">More about me</span>
                <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                    <span>&rarr;</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}