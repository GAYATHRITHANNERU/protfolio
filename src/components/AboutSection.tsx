"use client";

import { motion } from "framer-motion";
import { User, Briefcase, GraduationCap, Award, CheckCircle2, Sparkles, MapPin, Calendar, BookOpen } from "lucide-react";
import { PERSONAL_INFO, EXPERIENCES, CERTIFICATIONS } from "@/data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/60">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <User className="w-3.5 h-3.5" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white tracking-tight mb-4">
            About <span className="text-gradient">Gayathri Thanneeru</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Dedicated Full Stack Developer & AI/ML Engineer with hands-on industry experience building scalable AI solutions and modern web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Bio & Core Values */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Bio Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                <Sparkles className="w-32 h-32 text-cyan-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyan-400 inline-block"></span>
                My Journey & Passion
              </h3>
              <p className="text-slate-300 text-base leading-relaxed mb-4">
                {PERSONAL_INFO.bio}
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                During my Machine Learning Internship at IBM, I collaborated with data science teams to preprocess large-scale datasets using Pandas and NumPy, while assisting in NLP algorithm development for business automation.
              </p>

              {/* Highlights List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
                {[
                  "IBM Machine Learning Intern",
                  "Python Full Stack Development",
                  "NLP & Sentiment Analysis",
                  "Data Cleaning & Processing",
                  "AWS Cloud Infrastructure",
                  "Interactive Web Dashboards"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* IBM Internship Card */}
            {EXPERIENCES.filter(e => e.type === 'Internship').map((exp, idx) => (
              <div key={idx} className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-heading font-bold text-white">{exp.role}</h4>
                      <p className="text-cyan-400 text-sm font-medium">{exp.company} • {exp.location}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-white/10 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 mb-4 text-sm text-slate-300">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {exp.skillsUsed.map((skill, sIdx) => (
                    <span key={sIdx} className="px-2.5 py-1 rounded-lg bg-cyan-950/60 text-cyan-300 text-xs font-mono border border-cyan-500/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right Column: Education & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Education Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl bg-violet-500/20 text-violet-400 border border-violet-500/30">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-white">Education</h3>
                  <p className="text-slate-400 text-xs font-mono">Academic Background</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-base font-semibold text-white">
                    {PERSONAL_INFO.education.degree}
                  </h4>
                  <p className="text-slate-300 text-sm mt-1">
                    {PERSONAL_INFO.education.institution}
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-400 mt-3 pt-3 border-t border-white/10">
                    <span className="flex items-center gap-1 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {PERSONAL_INFO.education.period}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono font-semibold border border-emerald-500/20">
                      CGPA: {PERSONAL_INFO.education.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-white">Certifications</h3>
                  <p className="text-slate-400 text-xs font-mono">Verified Credentials</p>
                </div>
              </div>

              <div className="space-y-3">
                {CERTIFICATIONS.map((cert, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-cyan-500/30 transition-all flex items-start gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">{cert.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5 font-mono">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
