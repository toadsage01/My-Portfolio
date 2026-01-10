import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer data-theme="dark" className="w-full bg-[#0a0a0a] text-white py-20 px-6 md:px-12 lg:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Let's build the <br /> 
            <span className="text-gray-500">future together.</span>
          </h2>
          <a 
            href="mailto:contact@manas.dev" 
            className="text-xl md:text-2xl font-light hover:underline underline-offset-8 decoration-gray-500"
          >
            iammanas17@gmail.com
          </a>
        </div>

        <div className="flex flex-col gap-8 items-start md:items-end">
          
          <div className="flex gap-6">
            <Link href="https://github.com/toadsage01" target="_blank" className="hover:text-gray-400 transition-colors">
              <Github size={24} />
            </Link>
            <Link href="https://linkedin.com/in/manasranjan17" target="_blank" className="hover:text-gray-400 transition-colors">
              <Linkedin size={24} />
            </Link>
            <Link href="mailto:iammanas17@gmail.com" className="hover:text-gray-400 transition-colors">
              <Mail size={24} />
            </Link>
          </div>

          <div className="flex flex-col md:items-end gap-1 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Manas Ranjan.</p>
            <p>Designed & Coded with Next.js</p>
          </div>
        </div>

      </div>
    </footer>
  );
}