"use client";
import { useState } from "react";
import { ProjectCard } from "../ui/ProjectCard";

const SAMPLE_PROJECTS = [
  {
    id: 1,
    title: "AI Chatbot Mascot",
    description: "An interactive AI mascot built with Three.js and OpenAI API. Features real-time voice processing and emotional state mapping based on user input context.",
    images: ["/p1.jpg", "/p1b.jpg", "/p1c.jpg"], // Placeholders
    totalImages: 5
  },
  {
    id: 2,
    title: "E-Commerce Recommendation",
    description: "A collaborative filtering engine utilizing Python and TensorFlow. Analyzes user behavior patterns to suggest products with 85% accuracy improvement.",
    images: ["/p2.jpg", "/p2b.jpg", "/p2c.jpg"],
    totalImages: 3
  },
  {
    id: 3,
    title: "Portfolio V1",
    description: "The first iteration of my personal brand site. Built with plain HTML/CSS/JS, focusing on performance and raw DOM manipulation.",
    images: ["/p3.jpg", "/p3b.jpg", "/p3c.jpg"],
    totalImages: 4
  },
  {
    id: 4,
    title: "Computer Vision Drone",
    description: "Raspberry Pi based drone controller using OpenCV for object tracking and autonomous path finding in cluttered environments.",
    images: ["/p4.jpg", "/p4b.jpg", "/p4c.jpg"],
    totalImages: 6
  },
  // Extra projects hidden initially
  {
    id: 5,
    title: "Hidden Project A",
    description: "Lorem ipsum dolor sit amet.",
    images: [],
    totalImages: 2
  },
  {
    id: 6,
    title: "Hidden Project B",
    description: "Lorem ipsum dolor sit amet.",
    images: [],
    totalImages: 2
  }
];

export function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? SAMPLE_PROJECTS : SAMPLE_PROJECTS.slice(0, 4);

  return (
    <section className="w-full bg-white text-black py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight">Selected Projects</h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {visibleProjects.map((project) => (
            <ProjectCard 
                key={project.id}
                title={project.title}
                description={project.description}
                images={project.images}
                totalImages={project.totalImages}
            />
          ))}
        </div>

        {/* Explore More Button */}
        <div className="mt-20 flex justify-center">
            <button 
                onClick={() => setShowAll(!showAll)}
                className="group relative px-8 py-3 overflow-hidden rounded-full bg-transparent border border-black text-black transition-all hover:bg-black hover:text-white"
            >
                <span className="relative z-10 flex items-center gap-2 font-medium">
                    {showAll ? "Show Less" : "Explore More"}
                    {!showAll && <span>&rarr;</span>}
                </span>
            </button>
        </div>

      </div>
    </section>
  );
}