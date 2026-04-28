"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#1a1a1a] selection:bg-black selection:text-white">
      
      {/* Hero Section */}
      <section className="flex flex-col items-start justify-center px-8 pt-32 pb-20 max-w-5xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm uppercase tracking-widest font-medium mb-4 opacity-50"
        >
          Available for new projects
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Hi, I'm Amalie. <br />
          I design digital products.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-500 max-w-2xl leading-relaxed"
        >
          Currently focusing on creating simple, human-centric interfaces 
          at the intersection of design and code.
        </motion.p>
      </section>

      {/* Project Section Placeholder */}
      <section className="px-8 pb-32 max-w-5xl mx-auto">
        <div className="h-[1px] bg-black/5 w-full mb-16" />
        <h2 className="text-2xl font-semibold mb-12">Selected Work</h2>
        {/* We will put the Project Grid here next */}
      </section>

    </main>
  );
}