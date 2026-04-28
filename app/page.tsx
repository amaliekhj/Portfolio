"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white text-black">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-6xl font-bold"
      >
        Hi, I'm [Your Name]
      </motion.h1>
      <p className="mt-4 text-xl text-gray-600">Product Designer & Developer</p>
    </main>
  );}
