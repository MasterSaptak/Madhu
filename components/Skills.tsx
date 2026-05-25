"use client";

import { motion } from "motion/react";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Java", level: 90 },
      { name: "Python", level: 85 },
      { name: "C++", level: 70 },
    ]
  },
  {
    title: "Frontend Engineering",
    skills: [
      { name: "ReactJS", level: 85 },
      { name: "JavaScript / ES6+", level: 90 },
      { name: "HTML & CSS", level: 95 },
      { name: "Tailwind CSS", level: 80 },
    ]
  },
  {
    title: "Database & Backend",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "SQL", level: 90 },
      { name: "Node.js", level: 60 },
    ]
  },
  {
    title: "Tools & Ecosystem",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Jupyter Notebook", level: 85 },
      { name: "VS Code", level: 95 },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24">
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-4">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-primary/0 w-12" />
          <h2 className="text-3xl font-heading font-bold text-foreground">
             <span className="text-primary italic mr-2">02.</span> Technical Arsenal
          </h2>
          <div className="h-px bg-border flex-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
              className="p-6 md:p-8 rounded-2xl bg-card border border-border/50 group hover:border-primary/30 transition-colors"
            >
              <h3 className="text-xl font-heading font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="text-primary text-sm font-mono tracking-tighter">0{catIdx + 1}</span>
                {category.title}
              </h3>
              
              <div className="flex flex-col gap-5">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skill.name} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">{skill.name}</span>
                      <span className="font-mono text-xs text-primary/70">{skill.level}%</span>
                    </div>
                    {/* Animated Progress Bar */}
                    <div className="h-1.5 w-full bg-background rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + (skillIdx * 0.1), ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary/50 to-primary relative"
                      >
                        <div className="absolute inset-0 bg-white/20 w-4 blur-[2px] -skew-x-12 animate-[shimmer_2s_infinite]" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
