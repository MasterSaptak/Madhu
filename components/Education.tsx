"use client";

import { motion } from "motion/react";
import { GraduationCap, Award, Zap, Target } from "lucide-react";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Banaras Hindu University (BHU)",
    period: "2023 - 2025",
    status: "Graduated with Honors",
    details: "Specialized in advanced software engineering, algorithmic design, and full-stack web architecture. Graduated with honors, demonstrating exceptional aptitude in core computer science disciplines."
  },
  {
    degree: "Bachelor of Science (Mathematics)",
    institution: "University",
    period: "2019 - 2023",
    status: "Graduated with Honors",
    details: "Developed rigorous analytical thinking and problem-solving methodologies. Applied mathematical logic to computational models and algorithms."
  }
];

const achievements = [
  {
    title: "DSA Competitor",
    desc: "Active participant in competitive programming contests, consistently ranking high and solving complex algorithmic challenges.",
    icon: Target
  },
  {
    title: "Continuous Learner",
    desc: "Rapidly adapting to modern web environments and emerging frontend architectures.",
    icon: Zap
  }
];

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-24">
      <div className="flex flex-col gap-24">
        
        {/* Education Timeline */}
        <div className="flex flex-col gap-12">
          <div className="flex items-center gap-4">
            <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-primary/0 w-12" />
            <h2 className="text-3xl font-heading font-bold text-foreground">
               <span className="text-primary italic mr-2">04.</span> Education Nexus
            </h2>
            <div className="h-px bg-border flex-1" />
          </div>

          <div className="relative pl-6 sm:pl-0 sm:mx-auto sm:max-w-3xl">
            {/* Vertical Line */}
            <div className="absolute left-[39px] sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-border/50">
              <motion.div 
                className="w-full bg-gradient-to-b from-primary via-purple-500 to-transparent absolute top-0"
                initial={{ height: 0 }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </div>

            <div className="flex flex-col gap-12">
              {education.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                    className={`relative flex flex-col sm:flex-row items-center gap-8 ${isEven ? "sm:flex-row-reverse" : ""}`}
                  >
                    {/* Center Node */}
                    <div className="absolute left-0 sm:left-1/2 -translate-x-[20px] sm:-translate-x-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                      <GraduationCap size={18} className="text-primary" />
                    </div>

                    <div className={`w-full sm:w-1/2 flex flex-col gap-2 pl-12 sm:pl-0 ${isEven ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                      <span className="text-primary font-mono text-sm">{item.period}</span>
                      <h3 className="text-xl font-heading font-bold text-foreground">{item.degree}</h3>
                      <div className="text-muted-foreground font-medium">{item.institution}</div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono bg-primary/10 border border-primary/20 text-primary w-fit px-3 py-1 rounded-full mt-2">
                        <Award size={14} />
                        {item.status}
                      </div>
                      <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                        {item.details}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Achievements Cards */}
        <div className="flex flex-col gap-8 mt-12">
          <h3 className="text-2xl font-heading font-bold text-foreground text-center">Core Competencies</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border flex flex-col gap-4 group hover:border-primary/50 transition-colors relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Icon size={100} className="text-primary" />
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors relative z-10">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h4 className="text-lg font-bold text-foreground font-heading relative z-10">{item.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed relative z-10">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
