import clsx from "clsx";

// 1. Define the Data Structure
type SkillCategory = {
  title: string;
  skills: string[];
  className?: string; // To allow some bento boxes to span wider
};

const SKILL_DATA: SkillCategory[] = [
  {
    title: "AI / ML",
    skills: ["Tensorflow", "Langchain", "Numpy", "Pandas", "OpenCV", "Prompt Engineering"],
    className: "md:col-span-2", // This box is wider
  },
  {
    title: "Front-End",
    skills: ["HTML5", "JavaScript", "TypeScript", "Next.js", "React", "Tailwind"],
  },
  {
    title: "Back-End",
    skills: ["Node.js", "Express", "REST APIs", "GraphQL"],
  },
  {
    title: "Database",
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Languages",
    skills: ["C", "C++", "Java", "Python"],
  },
  {
    title: "Cloud & Deployment",
    skills: ["Docker", "Kubernetes", "AWS", "Vercel", "Render"],
    className: "md:col-span-2", // Wider box
  },
  {
    title: "Core Concepts",
    skills: ["Operating Systems", "Computer Networks", "OOP", "DSA", "System Design"],
    className: "md:col-span-2",
  },
  {
    title: "Mobile",
    skills: ["React Native", "Expo"],
  },
  {
    title: "Soft Skills",
    skills: ["Communication", "Collaboration", "Management", "Problem Solving"],
    className: "md:col-span-3", // Full width box
  },
  {
    title: "Version Control",
    skills: ["Git", "GitHub", "GitLab"],
  },
];

// 2. The Bento Card Component
function BentoCard({ title, skills, className }: SkillCategory) {
  return (
    <div className={clsx(
      "bg-[#1e1e1e] rounded-2xl p-6 flex flex-col gap-4 border border-white/5 hover:border-white/10 transition-colors", 
      className
    )}>
      <h3 className="text-white/40 text-sm font-bold uppercase tracking-widest mb-2">
        {title}
      </h3>
      
      {/* The Brick Layout: Flex wrap with gap handles the '1 sp 2 sp 3' flow naturally */}
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, idx) => (
          <div 
            key={idx}
            className="px-4 py-2 rounded-full bg-[#141414] text-gray-300 text-sm font-medium border border-white/5 hover:text-white hover:border-white/20 transition-colors cursor-default"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

// 3. The Main Section Export
export function Skills() {
  return (
    <section className="w-full bg-[#121212] py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 tracking-tight">
          Technical Arsenal
        </h2>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {SKILL_DATA.map((category, index) => (
            <BentoCard 
              key={index}
              title={category.title}
              skills={category.skills}
              className={category.className}
            />
          ))}
        </div>

      </div>
    </section>
  );
}