import React from 'react';
import { motion } from 'framer-motion';

// EXACT IMPORT PATH FOR YOUR FOLDER STRUCTURE
import { PremiumHeading } from './ui/Animations';

const focusAreas = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Full Stack Development",
  "Backend Engineering",
  "Data Structures & Algorithms",
  "System Design"
];

export default function AboutSection() {
  return (
    <section className="bg-[#030303] text-white py-32 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00ffff]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#ff0055]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex items-baseline justify-between mb-20 border-b border-white/10 pb-6">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
            <PremiumHeading text="THE ARCHITECT" />
          </h2>
          <span className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">// System Profile</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="text-2xl md:text-3xl font-medium leading-snug tracking-tight">
              Hello, I'm <span className="text-white font-bold">Mohammad Souleh Bhat</span>, an aspiring AI Engineer and Full Stack Developer from Srinagar, Kashmir.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="text-gray-400 space-y-6 text-sm md:text-base leading-relaxed">
              <p>I am currently pursuing a B.Tech in Artificial Intelligence and Data Science at KL University. I am passionate about building intelligent systems, scalable applications, and innovative digital experiences. My interest in technology extends from developing modern web applications to exploring the deep fields of Artificial Intelligence, Machine Learning, Data Science, and Software Engineering.</p>
              <p>Over the years, I have developed strong expertise in a robust tech stack including <strong className="text-gray-200 font-medium">Java, Spring Boot, React.js, FastAPI, Python, PostgreSQL</strong>, alongside modern web fundamentals and advanced Data Structures & Algorithms. I enjoy solving complex problems, optimizing heavy systems, and transforming ideas into practical solutions through code.</p>
              <p>As an AI and Data Science student, I am constantly exploring how intelligent technologies can be used to solve real-world challenges. Every project I build is an opportunity to improve my skills, challenge myself, and move closer to becoming a world-class AI Engineer.</p>
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-12">
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="p-6 border border-white/10 bg-white/[0.02] backdrop-blur-sm hover:border-white/20 transition-colors duration-500 rounded-xl">
              <h3 className="text-[#00ffff] font-mono text-[10px] uppercase tracking-widest mb-6">// Operational Status</h3>
              <div className="space-y-4 font-mono text-xs text-gray-400">
                <div className="flex justify-between border-b border-white/5 pb-2 hover:text-gray-200 transition-colors"><span>LOCATION</span><span className="text-white text-right">SRINAGAR, KASHMIR</span></div>
                <div className="flex justify-between border-b border-white/5 pb-2 hover:text-gray-200 transition-colors"><span>EDUCATION</span><span className="text-white text-right">KL UNIVERSITY</span></div>
                <div className="flex justify-between border-b border-white/5 pb-2 hover:text-gray-200 transition-colors"><span>DEGREE</span><span className="text-white text-right">B.TECH AI & DATA SCIENCE</span></div>
                <div className="flex justify-between pb-2 hover:text-gray-200 transition-colors"><span>FUTURE GOAL</span><span className="text-[#ff0055] text-right group-hover:text-white transition-colors">AI ENGINEER</span></div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}>
              <h3 className="text-white font-mono text-[10px] uppercase tracking-widest mb-6 border-b border-white/10 pb-4">// Current Directives (Focus)</h3>
              <div className="flex flex-col gap-2">
                {focusAreas.map((area, index) => (
                  <div key={index} className="flex items-center gap-4 group cursor-default">
                    <span className="text-gray-600 font-mono text-[10px] group-hover:text-[#00ffff] transition-colors duration-300">0{index + 1}</span>
                    <span className="text-sm font-medium text-gray-400 group-hover:text-white group-hover:tracking-wide transition-all duration-300">{area}</span>
                    <div className="flex-grow h-[1px] bg-gradient-to-r from-white/5 to-transparent group-hover:from-[#00ffff]/30 transition-all duration-500" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }} className="mt-32 pt-16 border-t border-white/10 text-center">
          <p className="text-[#00ffff] font-mono text-[10px] uppercase tracking-widest mb-6">// Core Philosophy</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase leading-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 hover:to-white transition-all duration-1000">
            "Engineering intelligent solutions <br className="hidden md:block" />
            through AI, data, and <br className="hidden md:block" />
            modern software development."
          </h2>
        </motion.div>
      </div>
    </section>
  );
}