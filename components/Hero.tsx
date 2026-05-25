"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowRight, Download, FileText, ChevronDown } from "lucide-react";
import Image from "next/image";

const roles = [
  "Software Developer",
  "React Developer",
  "Python Programmer",
  "Problem Solver"
];

export function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    if (isTyping) {
      if (displayText.length < roles[currentRoleIndex].length) {
        timeout = setTimeout(() => {
          setDisplayText(roles[currentRoleIndex].slice(0, displayText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000); // Pause before deleting
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
      } else {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }
    
    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentRoleIndex]);

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10 w-full">
        
        {/* Text Content */}
        <div className="flex flex-col gap-8 max-w-3xl order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new opportunities
            </div>
            
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-heading font-bold text-foreground leading-[1.1] tracking-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Madhu Kumar</span>
            </h1>
            
            <div className="mt-4 text-3xl sm:text-4xl xl:text-5xl font-heading font-semibold text-muted-foreground min-h-[60px] flex items-center">
              <span className="mr-2">&gt;</span>
              <span className="text-foreground">{displayText}</span>
              <span className="animate-pulse w-[3px] h-[40px] bg-primary ml-1"></span>
            </div>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed"
          >
            A motivated Computer Applications postgraduate focused on building efficient, scalable applications and crafting exceptional digital experiences.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <a
              href="#projects"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all hover:scale-105 border border-transparent"
              style={{ boxShadow: "0 0 20px -5px var(--color-primary)" }}
            >
              View Projects
              <ArrowRight size={18} />
            </a>
            <a
              href="/resume.pdf"
              className="flex items-center gap-2 bg-card text-foreground px-6 py-3 rounded-lg font-medium border border-border hover:bg-muted transition-all hover:border-primary/50 group"
            >
              <Download size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 bg-transparent text-foreground px-6 py-3 rounded-lg font-medium hover:text-primary transition-all underline-offset-4 hover:underline"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Image Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.2, type: "spring", stiffness: 100 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end relative w-full lg:pr-8"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[450px] lg:h-[450px] flex items-center justify-center">
            
            {/* Cyber background frames - Animated */}
            <div className="absolute inset-0 rounded-full border border-primary/30 mix-blend-screen scale-[1.05] animate-[spin_12s_linear_infinite] border-t-primary border-r-purple-500" />
            <div className="absolute inset-0 rounded-full border border-cyan-500/20 mix-blend-screen scale-[1.1] animate-[spin_18s_linear_infinite_reverse] border-b-cyan-500 border-l-transparent" />
            
            {/* Inner dynamic blur glow */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary/20 to-purple-500/20 blur-2xl animate-pulse" />

            {/* Profile image container */}
            <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-primary/50 shadow-[0_0_40px_rgba(6,182,212,0.4)] bg-card group">
              <Image
                src="https://picsum.photos/seed/madhukumar1431/800/800"
                alt="Madhu Kumar"
                fill
                priority
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              {/* Scanline overlay for that cyber feel */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none group-hover:opacity-10 transition-opacity" 
                style={{ 
                  backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.25) 50%)', 
                  backgroundSize: '100% 4px' 
                }} 
              />
              {/* Glassmorphism gradient sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent opacity-50 mix-blend-overlay" />
            </div>

            {/* Tech badges floating */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-1/4 bg-card/80 backdrop-blur border border-border px-4 py-2 rounded-lg text-sm font-mono text-primary shadow-lg"
            >
              ReactJS
            </motion.div>
            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-4 bottom-1/4 bg-card/80 backdrop-blur border border-border px-4 py-2 rounded-lg text-sm font-mono text-purple-400 shadow-lg"
            >
              Python
            </motion.div>

          </div>
        </motion.div>

      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground z-10"
      >
        <a href="#about" aria-label="Scroll down">
          <ChevronDown size={32} className="opacity-50 hover:opacity-100 hover:text-primary transition-all" />
        </a>
      </motion.div>
    </section>
  );
}
