"use client";
import Image from "next/image"
import { useState } from "react";
import { ProjectCard } from "../ui/ProjectCard";

const SAMPLE_PROJECTS = [
  {
    id: 1,
    title: "AI Meeting Assistant",
    description: "A commercial grade assistant made to summarize the conversation, assign the taks, and save log. One click and the everyone gets their copy.",
    images: [
        "/images/project1a.jpg",
        "/images/project1b.jpg",
        "/images/project1c.jpg"
    ],
    totalImages: 5
  },
  {
    id: 2,
    title: "E-Commerce Recommendation",
    description: "A collaborative filtering engine utilizing Python and TensorFlow. Analyzes user behavior patterns to suggest products with 85% accuracy improvement.",
    images: [
        "/images/project2a.jpg",
        "/images/project2b.jpg",
        "/images/project2c.jpg"
    ],
    totalImages: 3
  },
  {
    id: 3,
    title: "Portfolio V1",
    description: "The first iteration of my personal brand site. Built with plain HTML/CSS/JS, focusing on performance and raw DOM manipulation.",
    images: ["/images/project3a.jpg", "/images/project3b.jpg", "/images/project3c.jpg"
    ],
    totalImages: 4
  },
  
  {
    id: 4,
    title: "Computer Vision Drone",
    description: "Raspberry Pi based drone controller using OpenCV for object tracking and autonomous path finding in cluttered environments.",
    images: [
        "/images/project1a.jpg",
        "/images/project1b.jpg",
        "/images/project1c.jpg"
    ],
    totalImages: 6
  },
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
    <section id="projects" className="w-full bg-white text-black py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight">Selected Projects</h2>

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