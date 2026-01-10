import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  images: string[];
  totalImages?: number;
}

export function ProjectCard({ title, description, images, totalImages = 0 }: ProjectCardProps) {
  const extraCount = totalImages > 3 ? totalImages - 3 : 0;

  return (
    <div className="group w-full flex flex-col gap-4 cursor-pointer">
      
      {/* 1. Collage Container */}
      <div className="w-full h-[300px] md:h-[400px] flex gap-[2px] overflow-hidden rounded-md relative bg-gray-100">
        
        {/* LEFT: Main Image */}
        <div className="w-[60%] h-full relative overflow-hidden bg-gray-200">
            {images[0] && (
              <Image 
                src={images[0]} 
                alt={`${title} Main`} 
                fill 
                className="object-cover transition-all duration-500 group-hover:blur-sm group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-10">
                <div className="text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500 w-full">
                    <p className="text-sm font-light leading-relaxed max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                        {description}
                    </p>
                </div>
            </div>
        </div>

        {/* RIGHT: Stacked Images */}
        <div className="w-[40%] h-full flex flex-col gap-[2px]">
            
            {/* Top Right - CHANGED to flex-1 */}
            <div className="w-full flex-1 relative bg-gray-200 overflow-hidden">
               {images[1] && (
                 <Image src={images[1]} alt="Detail 1" fill className="object-cover" />
               )}
            </div>
            
            {/* Bottom Right - CHANGED to flex-1 */}
            <div className="w-full flex-1 relative bg-gray-200 overflow-hidden">
               {images[2] && (
                 <Image src={images[2]} alt="Detail 2" fill className="object-cover" />
               )}
               {extraCount > 0 && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold text-xl z-20">
                      +{extraCount}
                  </div>
               )}
            </div>
        </div>
      </div>

      {/* 2. Project Title */}
      <div className="flex justify-between items-center border-b border-transparent group-hover:border-black transition-colors pb-1">
        <h3 className="text-2xl font-bold text-black">{title}</h3>
        <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
}