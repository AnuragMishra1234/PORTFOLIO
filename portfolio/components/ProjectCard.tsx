"use client";

import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  tags: string[];
  description: string;
  index: number;
}

export default function ProjectCard({ title, tags, description, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative border-t border-[#222] pt-8 pb-12 cursor-pointer transition-all duration-500 hover:border-blue-500"
    >
      <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-transform duration-500 group-hover:-translate-y-1">
        <div>
          <h3 className="text-2xl md:text-4xl font-light text-white tracking-tight mb-2">
            {title}
          </h3>
          <p className="text-[#888] font-light max-w-xl text-sm md:text-base">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 border border-[#333] rounded-full text-[#666] group-hover:border-blue-500/30 group-hover:text-blue-400 transition-colors duration-500"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
