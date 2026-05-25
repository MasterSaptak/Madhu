"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MapPin, Mail, Phone, Calendar, Code2, Globe } from "lucide-react";

const stats = [
  { label: "DSA Problems Solved", value: "300+", prefix: "> " },
  { label: "Projects Completed", value: "15+", prefix: "" },
  { label: "Months Experience", value: "24", prefix: "" },
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["0 1", "1 1"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.3], [50, 0]);

  return (
    <section id="about" className="relative scroll-mt-24" ref={containerRef}>
      <motion.div style={{ opacity, y }} className="flex flex-col gap-12">
        
        <div className="flex items-center gap-4">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-primary/0 w-12" />
          <h2 className="text-3xl font-heading font-bold text-foreground">
             <span className="text-primary italic mr-2">01.</span> About Me
          </h2>
          <div className="h-px bg-border flex-1" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
          
          {/* Text Content */}
          <div className="flex flex-col gap-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I am a motivated and detail-oriented <span className="text-foreground tracking-wide font-medium">Computer Applications</span> postgraduate with a strong foundation in programming, full-stack web development, and algorithmic problem-solving.
            </p>
            <p>
              My journey into software development started with a deep curiosity for computing during my Mathematics degree, leading me to pursue an MCA at <span className="text-primary font-medium">Banaras Hindu University (BHU)</span>. Since then, I've immersed myself in modern web architecture, crafting efficient backends and polished frontends.
            </p>
            <p>
              Whether I'm optimizing database queries or creating fluid user interfaces, I approach every engineering challenge with a focus on performance, scalability, and elegant code.
            </p>
            
            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6 mt-8 p-6 rounded-2xl bg-card border border-border/50 relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               {stats.map((stat, idx) => (
                 <div key={idx} className="flex flex-col gap-2 relative z-10">
                   <span className="text-3xl font-heading font-bold text-foreground">
                     <span className="text-primary/70">{stat.prefix}</span>{stat.value}
                   </span>
                   <span className="text-sm text-muted-foreground">{stat.label}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Profile Card */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary to-purple-600 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative p-8 rounded-2xl bg-card border border-border/50 shadow-2xl flex flex-col gap-6">
              
              <div className="flex flex-col gap-1 pb-6 border-b border-border/50">
                <h3 className="text-2xl font-heading font-bold text-foreground">Madhu Kumar</h3>
                <p className="text-primary">Software Engineer</p>
              </div>

              <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-primary" />
                  <span>Bihar, India</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-primary" />
                  <a href="mailto:mkguptasbraj@gmail.com" className="hover:text-primary transition-colors">
                    mkguptasbraj@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-primary" />
                  <span>+91-9523898432</span>
                </li>
                <li className="flex items-center gap-3">
                  <Calendar size={18} className="text-primary" />
                  <span>Available Full-time</span>
                </li>
                <li className="flex items-center gap-3">
                  <Globe size={18} className="text-primary" />
                  <span>English, Hindi</span>
                </li>
              </ul>
              
              <div className="pt-6 border-t border-border/50">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <Code2 size={14} className="text-primary" />
                  STATUS: <span className="text-green-400 animate-pulse">ONLINE_AND_READY</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
