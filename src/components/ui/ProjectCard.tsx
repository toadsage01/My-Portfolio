import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  images: string[]; // Array of image URLs (or placeholders)
  totalImages?: number; // Total count to show +n
}

export function ProjectCard({ title, description, images, totalImages = 0 }: ProjectCardProps) {
  const extraCount = totalImages > 3 ? totalImages - 3 : 0;

  return (
    <div className="group w-full flex flex-col gap-4 cursor-pointer">
      
      {/* 1. The Collage Container */}
      <div className="w-full h-[300px] md:h-[400px] flex gap-[2px] overflow-hidden rounded-md relative">
        
        {/* LEFT: Main Image (60% Width, Full Height) */}
        <div className="w-[60%] h-full relative overflow-hidden bg-gray-200">
            {/* Image Placeholder */}
            <div className="w-full h-full bg-gray-300 transition-all duration-500 group-hover:blur-md group-hover:scale-105"></div>
            
            {/* HOVER OVERLAY: Scrolling Text */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm font-light leading-relaxed max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                        {description}
                    </p>
                </div>
            </div>
        </div>

        {/* RIGHT: Stacked Images (40% Width) */}
        <div className="w-[40%] h-full flex flex-col gap-[2px]">
            
            {/* Top Image (50% Height) */}
            <div className="w-full h-1/2 bg-gray-300 relative">
                {/* Img placeholder */}
            </div>
            
            {/* Bottom Image (50% Height) with +n overlay */}
            <div className="w-full h-1/2 bg-gray-300 relative">
                {/* Img placeholder */}
                {extraCount > 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold text-xl">
                        +{extraCount}
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* 2. Project Title (Hovering this also triggers group effects) */}
      <div className="flex justify-between items-center border-b border-transparent group-hover:border-black transition-colors pb-1">
        <h3 className="text-2xl font-bold text-black">{title}</h3>
        <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

    </div>
  );
}