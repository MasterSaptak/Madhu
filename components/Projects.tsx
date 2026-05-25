"use client";

import { motion } from "motion/react";
import { ExternalLink, Github, TerminalSquare } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Quiz Application",
    description: "An interactive, dynamic quiz platform built with vanilla web technologies. Features real-time score tracking, dynamic question handling, and an intuitive user interface for seamless assessment experiences.",
    tags: ["HTML", "CSS", "JavaScript", "DOM Manipulation"],
    image: "https://picsum.photos/seed/quiz/800/600",
    featured: true,
    links: {
      github: "https://github.com/mkguptasbraj",
      live: "#"
    }
  },
  {
    title: "Smart Calculator",
    description: "A highly responsive and visually precise calculator application handling advanced mathematical operations. Engineered with clean UI paradigms and optimized performance for instantaneous feedback.",
    tags: ["JavaScript", "CSS3", "Algorithms", "Responsive Design"],
    image: "https://picsum.photos/seed/calc/800/600",
    featured: false,
    links: {
      github: "https://github.com/mkguptasbraj",
      live: "#"
    }
  }
];

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24">
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-4">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-primary/0 w-12" />
          <h2 className="text-3xl font-heading font-bold text-foreground">
             <span className="text-primary italic mr-2">03.</span> Featured Projects
          </h2>
          <div className="h-px bg-border flex-1" />
        </div>

        <div className="flex flex-col gap-16 md:gap-24">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div 
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${isEven ? "" : "dir-rtl"}`}
              >
                {/* Image Container */}
                <div 
                  className={`relative lg:col-span-7 h-[300px] sm:h-[400px] rounded-xl overflow-hidden border border-border group ${isEven ? "lg:col-start-1" : "lg:col-start-6"}`}
                >
                  <div className="absolute inset-0 bg-primary/20 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-500 z-10" />
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Cyber Overlay effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10" />
                </div>

                {/* Content Container */}
                <div 
                  className={`relative z-20 flex flex-col gap-4 lg:col-span-6 ${isEven ? "lg:col-start-7 lg:text-right" : "lg:col-start-1 lg:text-left"} p-6 lg:p-0 bg-card lg:bg-transparent rounded-xl border lg:border-none border-border/50 -mt-20 lg:mt-0`}
                  style={{ direction: 'ltr' }} // Reset dir-rtl for content
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-primary font-mono text-sm tracking-wider flex items-center gap-2 justify-start lg:justify-end">
                      <TerminalSquare size={14} className={isEven ? "lg:hidden" : ""} />
                      {project.featured ? "Featured Project" : "Project"}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
                      {project.title}
                    </h3>
                  </div>

                  <div className={`p-6 rounded-xl bg-card border border-border/50 text-muted-foreground shadow-2xl relative ${isEven ? "lg:-ml-12" : "lg:-mr-12"}`}>
                    <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 blur-[30px] rounded-full mix-blend-screen pointer-events-none" />
                    <p className="relative z-10">{project.description}</p>
                  </div>

                  <ul className={`flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-primary/80 mt-2 ${isEven ? "justify-start lg:justify-end" : "justify-start"}`}>
                    {project.tags.map(tag => (
                      <li key={tag} className="px-2 py-1 bg-primary/10 rounded-md border border-primary/20">{tag}</li>
                    ))}
                  </ul>

                  <div className={`flex items-center gap-4 mt-2 ${isEven ? "justify-start lg:justify-end" : "justify-start"}`}>
                    <a 
                      href={project.links.github} 
                      className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                      aria-label="GitHub Repository"
                    >
                      <Github size={20} className="group-hover:-translate-y-1 transition-transform" />
                    </a>
                    <a 
                      href={project.links.live} 
                      className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
