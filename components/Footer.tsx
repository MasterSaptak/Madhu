"use client";

import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 bg-background/80 backdrop-blur-md mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
            <Terminal size={18} />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight text-foreground">
            M<span className="text-primary">.</span>Kumar
          </span>
        </div>

        <div className="text-sm text-muted-foreground font-mono text-center md:text-left">
          <p>© {new Date().getFullYear()} Madhu Kumar. All rights reserved.</p>
          <p className="opacity-50 mt-1">Designed & Built with Next.js</p>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

      </div>
    </footer>
  );
}
