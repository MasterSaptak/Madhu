import type {Metadata} from 'next';
import './globals.css';
import { Inter, Space_Grotesk } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});
const displayFont = Space_Grotesk({subsets:['latin'],variable:'--font-display'});

export const metadata: Metadata = {
  title: 'Madhu Kumar | Software Developer',
  description: 'Premium software developer portfolio of Madhu Kumar.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={cn("dark scroll-smooth", inter.variable, displayFont.variable)}>
      <body className="bg-background text-foreground antialiased selection:bg-cyan-500/30 selection:text-cyan-200" suppressHydrationWarning>
        <div className="relative min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
