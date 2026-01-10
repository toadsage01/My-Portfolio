import clsx from "clsx";
import Image from "next/image";

type SkillCategory = {
  title: string;
  type: "icons" | "text"; 
  skills: { name: string; url?: string }[];
  className?: string;
};

const SKILL_DATA: SkillCategory[] = [
  {
    title: "AI / ML",
    type: "icons",
    className: "md:col-span-2",
    skills: [
      { name: "Tensorflow", url: "https://cdn.simpleicons.org/tensorflow/white" },
      { name: "Langchain", url: "https://cdn.simpleicons.org/langchain/white" },
      { name: "Numpy", url: "https://cdn.simpleicons.org/numpy/white" },
      { name: "Pandas", url: "https://cdn.simpleicons.org/pandas/white" },
      { name: "OpenCV", url: "https://cdn.simpleicons.org/opencv/white" },
      { name: "Python", url: "https://cdn.simpleicons.org/python/white" },
    ],
  },
  {
    title: "Front-End",
    type: "icons",
    skills: [
      { name: "HTML5", url: "https://cdn.simpleicons.org/html5/white" },
      { name: "JavaScript", url: "https://cdn.simpleicons.org/javascript/white" },
      { name: "TypeScript", url: "https://cdn.simpleicons.org/typescript/white" },
      { name: "React", url: "https://cdn.simpleicons.org/react/white" },
      { name: "Next.js", url: "https://cdn.simpleicons.org/nextdotjs/white" },
      { name: "Tailwind", url: "https://cdn.simpleicons.org/tailwindcss/white" },
    ],
  },
  {
    title: "Back-End",
    type: "icons",
    skills: [
      { name: "Node.js", url: "https://cdn.simpleicons.org/nodedotjs/white" },
      { name: "Express", url: "https://cdn.simpleicons.org/express/white" },
      { name: "GraphQL", url: "https://cdn.simpleicons.org/graphql/white" },
    ],
  },
  {
    title: "Database",
    type: "icons",
    skills: [
      { name: "MySQL", url: "https://cdn.simpleicons.org/mysql/white" },
      { name: "PostgreSQL", url: "https://cdn.simpleicons.org/postgresql/white" },
      { name: "MongoDB", url: "https://cdn.simpleicons.org/mongodb/white" },
    ],
  },
  {
    title: "Languages",
    type: "icons",
    skills: [
      { name: "C", url: "https://cdn.simpleicons.org/c/white" },
      { name: "C++", url: "https://cdn.simpleicons.org/cplusplus/white" },
      { name: "Java", url: "https://cdn.simpleicons.org/openjdk/white" },
    ],
  },
  {
    title: "Cloud & Deployment",
    type: "icons",
    className: "md:col-span-2",
    skills: [
      { name: "Docker", url: "https://cdn.simpleicons.org/docker/white" },
      { name: "Kubernetes", url: "https://cdn.simpleicons.org/kubernetes/white" },
      { name: "AWS", url: "https://cdn.simpleicons.org/amazonwebservices/white" },
      { name: "Vercel", url: "https://cdn.simpleicons.org/vercel/white" },
      { name: "Render", url: "https://cdn.simpleicons.org/render/white" },
    ],
  },
  {
    title: "Core Concepts",
    type: "text", // TEXT ONLY
    className: "md:col-span-2",
    skills: [
      { name: "Operating Systems" }, 
      { name: "Computer Networks" }, 
      { name: "OOP" }, 
      { name: "DSA" }, 
      { name: "System Design" },
      { name: "Prompt Engineering" } // Moved here as it has no standard logo
    ],
  },
  {
    title: "Mobile",
    type: "icons",
    skills: [
      { name: "React Native", url: "https://cdn.simpleicons.org/react/white" },
      { name: "Expo", url: "https://cdn.simpleicons.org/expo/white" },
    ],
  },
  {
    title: "Version Control",
    type: "icons",
    skills: [
      { name: "Git", url: "https://cdn.simpleicons.org/git/white" },
      { name: "GitHub", url: "https://cdn.simpleicons.org/github/white" },
    ],
  },
  {
    title: "Soft Skills",
    type: "text", // TEXT ONLY
    className: "md:col-span-3",
    skills: [
      { name: "Communication" }, 
      { name: "Collaboration" }, 
      { name: "Management" }, 
      { name: "Problem Solving" }
    ],
  },
];

function BentoCard({ title, type, skills, className }: SkillCategory) {
  return (
    <div className={clsx(
      "bg-[#1e1e1e] rounded-2xl p-6 flex flex-col gap-6 border border-white/5 hover:border-white/10 transition-colors", 
      className
    )}>
      <h3 className="text-white/40 text-sm font-bold uppercase tracking-widest">
        {title}
      </h3>
      
      <div className="flex flex-wrap gap-4">
        {skills.map((skill, idx) => {
          
          if (type === "icons" && skill.url) {
            return (
              <div 
                key={idx} 
                className="group relative w-12 h-12 rounded-full bg-[#141414] border border-white/5 flex items-center justify-center hover:bg-[#252525] hover:border-white/20 transition-all cursor-help"
                title={skill.name} // Tooltip
              >
                <div className="relative w-6 h-6">
                    <Image 
                        src={skill.url} 
                        alt={skill.name} 
                        fill 
                        className="object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                    />
                </div>
              </div>
            );
          }

          return (
            <div 
              key={idx}
              className="px-4 py-2 rounded-full bg-[#141414] text-gray-300 text-sm font-medium border border-white/5 hover:text-white hover:border-white/20 transition-colors cursor-default"
            >
              {skill.name}
            </div>
          );

        })}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" data-theme="dark" className="w-full bg-[#121212] py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 tracking-tight">
          Technical Arsenal
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {SKILL_DATA.map((category, index) => (
            <BentoCard 
              key={index}
              title={category.title}
              type={category.type}
              skills={category.skills}
              className={category.className}
            />
          ))}
        </div>

      </div>
    </section>
  );
}