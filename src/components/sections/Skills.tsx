import clsx from "clsx";
import Image from "next/image";

type SkillCategory = {
  id: string;
  title: string;
  description?: string;
  type: "icons" | "tags"; 
  layoutType?: "default"; 
  skills: { name: string; url?: string }[];
  className?: string;
};

const SKILL_DATA: SkillCategory[] = [
  {
    id: "frontend",
    title: "Front-End Development",
    description: "Building engaging and user-friendly web interfaces using modern frameworks.",
    type: "icons",
    skills: [
      { name: "HTML5", url: "/icons/html5.svg" },
      { name: "JavaScript", url: "/icons/javascript.svg" },
      { name: "TypeScript", url: "/icons/typescript.svg" },
      { name: "React", url: "/icons/react.svg" },
      { name: "Next.js", url: "/icons/next.svg" },
      { name: "Tailwind", url: "/icons/tailwind.svg" },
    ],
  },
  {
    id: "backend",
    title: "Back-End Development",
    description: "Developing robust server-side logic and APIs for scalable applications.",
    type: "icons",
    skills: [
      { name: "Node.js", url: "/icons/node.svg" },
      { name: "Express", url: "/icons/express.svg" },
      { name: "GraphQL", url: "/icons/graphql.svg" },
    ],
  },
  {
    id: "softskills",
    title: "",
    description: "Continuous learning and growth in professional environments.",
    type: "tags",
    skills: [
      { name: "Communication" }, 
      { name: "Collaboration" }, 
      { name: "Management" }, 
      { name: "Problem Solving" }
    ],
  },

  {
    id: "aiml",
    title: "AI & Machine Learning",
    description: "Developing intelligent agents and data pipelines using Python ecosystems.",
    type: "icons",
    skills: [
      { name: "Tensorflow", url: "/icons/tensorflow.svg" },
      { name: "LangChain", url: "/icons/langchain.svg" },
      { name: "CrewAI", url: "/icons/crewai.svg" },
      { name: "Pandas", url: "/icons/pandas.svg" },
      { name: "Numpy", url: "/icons/numpy.svg" },
      { name: "Scikit-Learn", url: "/icons/scikit-learn.svg" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    description: "Deploying and managing applications using modern cloud platforms.",
    type: "icons",
    skills: [
      { name: "Docker", url: "/icons/docker.svg" },
      { name: "Kubernetes", url: "/icons/kubernetes.svg" },
      { name: "AWS", url: "/icons/aws.svg" },
      { name: "Vercel", url: "/icons/vercel.svg" }
    ],
  },
  {
    id: "core",
    title: "",
    description: "Strong foundation in CS principles and systems.",
    type: "tags",
    skills: [
      { name: "OS" }, 
      { name: "Networks" }, 
      { name: "OOP" }, 
      { name: "DSA" }, 
      { name: "System Design" },
    ],
  },

  {
    id: "languages",
    title: "Programming Languages",
    description: "Applying languages to implement efficient algorithms.",
    type: "icons",
    skills: [
        { name: "Python", url: "/icons/python.svg" },
        { name: "C++", url: "/icons/cpp.svg" },
        { name: "C", url: "/icons/cpp.svg" },
        { name: "Java", url: "/icons/java.svg" },
    ],
  },
  {
    id: "database",
    title: "Database Management",
    description: "Designing secure and efficient data storage.",
    type: "icons",
    skills: [
      { name: "MySQL", url: "/icons/mysql.svg" },
      { name: "PostgreSQL", url: "/icons/postgresql.svg" },
      { name: "MongoDB", url: "/icons/mongodb.svg" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile App Dev",
    description: "Creating cross-platform mobile apps.",
    type: "icons",
    skills: [
      { name: "React Native", url: "/icons/react.svg" },
      { name: "Expo", url: "/icons/expo.svg" },
    ],
  },
  {
    id: "versioncontrol",
    title: "",
    description: "", 
    type: "icons",
    className: "w-fit", 
    skills: [
      { name: "Git", url: "/icons/git.svg" },
      { name: "GitHub", url: "/icons/github.svg" },
    ],
  },
];


function DynamicIconLayout({ skills }: { skills: { name: string; url?: string }[] }) {
    const count = skills.length;

    const renderIcon = (skill: { name: string; url?: string }, idx: number) => (
        <div 
            key={idx}
            className="relative w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center border border-white/5 hover:bg-[#252525] transition-colors shadow-sm group/icon shrink-0"
            title={skill.name}
        >
             <div className="relative w-5 h-5 md:w-6 md:h-6">
                {skill.url && (
                    <Image 
                        src={skill.url} 
                        alt={skill.name} 
                        fill 
                        className="object-contain opacity-90 group-hover/icon:opacity-100 transition-opacity"
                    />
                )}
            </div>
        </div>
    );

    if (count === 4) {
        return (
            <div className="flex flex-col gap-2 mb-3">
                <div className="flex gap-2">
                    {skills.slice(0, 2).map(renderIcon)}
                </div>
                <div className="flex gap-2 ml-6"> 
                    {skills.slice(2, 4).map(renderIcon)}
                </div>
            </div>
        );
    }

    if (count > 4) {
        const row1 = skills.slice(0, 3);
        const row2 = skills.slice(3, 6);
        return (
            <div className="flex flex-col gap-2 mb-3">
                <div className="flex gap-2">
                    {row1.map(renderIcon)}
                </div>
                <div className="flex gap-2 ml-6">
                    {row2.map(renderIcon)}
                </div>
            </div>
        );
    }

    return (
        <div className="flex gap-2 justify-start">
            {skills.map(renderIcon)}
        </div>
    );
}

function TagLayout({ skills }: { skills: { name: string }[] }) {
    return (
        <div className="flex flex-wrap gap-2 mb-3">
            {skills.map((skill, idx) => (
                <span 
                    key={idx} 
                    className="px-3 py-1.5 bg-[#1A1A1A] rounded-full text-[10px] md:text-xs text-gray-200 border border-white/5 hover:text-white transition-colors cursor-default whitespace-nowrap"
                >
                    {skill.name}
                </span>
            ))}
        </div>
    );
}

function SkillCard({ title, description, type, skills, className }: SkillCategory) {
  const hasText = title || description;

  return (
    <div className={clsx(
        "break-inside-avoid mb-4 group h-fit bg-[#111111] rounded-[1.5rem] border border-white/5 hover:border-white/10 transition-colors max-w-[300px]",
        className || "w-full",
        hasText ? "p-5" : "p-3"
    )}>
      
      <div className="flex flex-col">
        {type === "icons" ? <DynamicIconLayout skills={skills} /> : <TagLayout skills={skills} />}
        
        {hasText && (
            <div className="mt-2">
                {title && (
                    <h3 className="text-sm font-bold text-gray-200 mb-1">
                        {title}
                    </h3>
                )}
                {description && (
                    <p className="text-xs text-gray-500 leading-snug font-medium max-w-[220px]">
                        {description}
                    </p>
                )}
            </div>
        )}
      </div>

    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" data-theme="dark" className="w-full bg-[#050505] py-20 px-4">

      <div className="w-full md:w-[67%] mx-auto columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        
        {SKILL_DATA.map((cat, i) => (
            <SkillCard key={i} {...cat} />
        ))}

      </div>
    </section>
  );
}