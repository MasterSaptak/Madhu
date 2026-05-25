"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Terminal, User, Code, BookOpen, Mail, Trophy } from "lucide-react";

const links = [
  { name: "About", href: "#about", icon: User },
  { name: "Skills", href: "#skills", icon: Terminal },
  { name: "Projects", href: "#projects", icon: Code },
  { name: "Education", href: "#education", icon: BookOpen },
  { name: "Contact", href: "#contact", icon: Mail },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={`relative flex items-center justify-between rounded-2xl border transition-all duration-500 ${
            scrolled 
              ? "bg-background/70 backdrop-blur-md border-border shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] shadow-cyan-900/10 px-6 py-3" 
              : "bg-transparent border-transparent px-4 py-2"
            }`}
          >
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="flex items-center justify-center p-2 rounded-lg bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary/20 transition-colors">
                <Terminal size={20} />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-foreground">
                M<span className="text-primary">.</span>Kumar
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1 bg-background/50 backdrop-blur-sm border border-white/5 rounded-full px-2 py-1">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className="relative flex items-center justify-center px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Icon size={14} className="opacity-70 group-hover:opacity-100 group-hover:text-primary transition-all" />
                      {link.name}
                    </span>
                    <span className="absolute inset-x-2 -bottom-px h-px bg-gradient-to-r from-primary/0 via-primary/70 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                );
              })}
            </nav>

            <div className="hidden md:block">
              <a 
                href="#contact"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                style={{ boxShadow: "0 0 20px -5px var(--color-primary)" }}
              >
                Hire Me
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 pb-8 px-4 flex flex-col"
          >
            <div className="flex flex-col gap-4 mt-8">
              {links.map((link, i) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-4 text-2xl font-heading text-muted-foreground hover:text-primary transition-colors p-4 rounded-xl hover:bg-primary/5"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Icon size={24} />
                    </div>
                    {link.name}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
