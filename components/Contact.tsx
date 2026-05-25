"use client";

import { motion } from "motion/react";
import { Send, Github, Linkedin, Mail, Phone } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formState, setFormState] = useState({
    status: "idle", // idle, submitting, success, error
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState({ status: "submitting" });
    // Simulate network delay
    setTimeout(() => {
      setFormState({ status: "success" });
    }, 1500);
  };

  return (
    <section id="contact" className="relative scroll-mt-24">
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-4">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-primary/0 w-12" />
          <h2 className="text-3xl font-heading font-bold text-foreground">
             <span className="text-primary italic mr-2">05.</span> Initialize Contact
          </h2>
          <div className="h-px bg-border flex-1" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <h3 className="text-4xl font-heading font-bold text-foreground">
                Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">exceptional.</span>
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Whether you have a question, a project opportunity, or just want to say hi, my inbox is always open. I'll try my best to get back to you!
              </p>
            </div>

            <div className="flex flex-col gap-6 mt-8">
              <a href="mailto:mkguptasbraj@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="text-primary" size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-muted-foreground font-mono">EMAIL</span>
                  <span className="text-foreground font-medium text-lg">mkguptasbraj@gmail.com</span>
                </div>
              </a>
              <a href="tel:+91-9523898432" className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="text-primary" size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-muted-foreground font-mono">PHONE</span>
                  <span className="text-foreground font-medium text-lg">+91-9523898432</span>
                </div>
              </a>

              <div className="flex items-center gap-4 mt-4">
                <a 
                  href="https://github.com/mkguptasbraj" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all hover:-translate-y-1"
                >
                  <Github size={24} />
                </a>
                <a 
                  href="https://linkedin.com/in/mkguptasbraj1431" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all hover:-translate-y-1"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/30 to-purple-600/30 opacity-50 blur-xl transition-opacity duration-500" />
            <form onSubmit={handleSubmit} className="relative bg-card/80 backdrop-blur-xl border border-border/50 p-8 sm:p-10 rounded-2xl flex flex-col gap-6 shadow-2xl">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-mono text-muted-foreground">01. NAME</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-mono text-muted-foreground">02. EMAIL</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-mono text-muted-foreground">03. MESSAGE</label>
                <textarea 
                  id="message" 
                  rows={5}
                  required
                  className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="Hello Madhu, I'd like to discuss..."
                />
              </div>
              
              <button 
                disabled={formState.status === "submitting" || formState.status === "success"}
                type="submit" 
                className={`flex items-center justify-center gap-2 w-full py-4 rounded-lg font-bold transition-all relative overflow-hidden ${
                  formState.status === "success" 
                    ? "bg-green-500/20 text-green-400 border border-green-500/50" 
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
                style={formState.status !== "success" ? { boxShadow: "0 0 20px -5px var(--color-primary)" } : {}}
              >
                {formState.status === "idle" && (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
                {formState.status === "submitting" && (
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                )}
                {formState.status === "success" && (
                  "Transmission Successful ✓"
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
