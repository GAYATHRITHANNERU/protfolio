"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code, BrainCircuit, BarChart3, Cpu, Sparkles } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Code":
        return <Code className="w-5 h-5" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-5 h-5" />;
      case "BarChart3":
        return <BarChart3 className="w-5 h-5" />;
      default:
        return <Cpu className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-mono mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white tracking-tight mb-4">
            Tech Stack & <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A comprehensive overview of programming languages, frameworks, AI libraries, and developer tools I work with daily.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isActive = activeCategory === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/25 scale-105"
                    : "glass-panel text-slate-400 hover:text-white hover:bg-slate-900 border border-white/10"
                }`}
              >
                {getIcon(category.iconName)}
                <span>{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Skill Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          {SKILL_CATEGORIES[activeCategory].skills.map((skill, sIdx) => (
            <motion.div
              key={sIdx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: sIdx * 0.05 }}
              className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyan-500/40 hover:bg-slate-900/80 transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-heading font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors text-base">
                  {skill.name}
                </span>
                <Sparkles className="w-4 h-4 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Level</span>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium">
                  {skill.level}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Skill Badges Summary */}
        <div className="mt-16 pt-12 border-t border-white/10 text-center max-w-4xl mx-auto">
          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-6">
            CORE SKILLS & TECHNOLOGIES AT A GLANCE
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              "React.js", "Next.js", "Python", "SQL", "Streamlit",
              "Pandas", "NumPy", "Scikit-Learn", "NLP", "Tailwind CSS",
              "TypeScript", "Power BI", "Git & GitHub", "AWS Cloud"
            ].map((badge, bIdx) => (
              <span
                key={bIdx}
                className="px-4 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-slate-300 text-sm font-medium hover:border-cyan-500/40 hover:text-cyan-300 hover:scale-105 transition-all shadow-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
