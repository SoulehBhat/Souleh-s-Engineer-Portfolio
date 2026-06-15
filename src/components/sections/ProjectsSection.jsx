import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "WrathReader",
    description: "A professional, high-performance article publishing and management platform. Features a rich text editor, sophisticated content management system, and optimized database queries.",
    tech: ["React.js", "Java", "Spring Boot", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "CryptoPortfolioTracker",
    description: "A secure and highly responsive cryptocurrency management tool. Tracks real-time asset values, visualizes portfolio distribution, and provides detailed historical market analysis.",
    tech: ["React.js", "FastAPI", "Python", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

export default function ProjectsSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 w-full py-20 bg-[#050505] text-white">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Selected Work.</h2>
        <div className="w-20 h-[2px] bg-white" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="border border-white/10 bg-white/[0.02] backdrop-blur-md rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-white/20 transition-colors"
          >
            <div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">{project.title}</h3>
              <p className="text-gray-400 text-sm md:text-base mb-6 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mt-4">
              {/* Replaced the crashing icons with standard text buttons */}
              <a href={project.githubUrl} className="px-4 py-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white text-sm font-medium">
                GitHub
              </a>
              <a href={project.liveUrl} className="px-5 py-2 bg-white text-black rounded-full font-medium text-sm hover:scale-105 transition-transform">
                Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}