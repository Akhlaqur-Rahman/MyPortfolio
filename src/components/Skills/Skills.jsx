import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import { Sparkles, Terminal, Database, Shield, Layers, HelpCircle } from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Tech' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
     { id: "genai", label: "AI / GenAI" },
    { id: 'tools', label: 'Tools' },
     { id: "other", label: "Other" }
  ];

  // Helper icons for categories
  const getCategoryIcon = (id) => {
    switch (id) {
      case 'frontend': return <Layers className="w-4 h-4" />;
      case 'backend': return <Terminal className="w-4 h-4" />;
      case 'database': return <Database className="w-4 h-4" />;
      case 'tools': return <Shield className="w-4 h-4" />;
      case 'genai': return <Sparkles className="w-4 h-4 animate-pulse" />;
      default: return <HelpCircle className="w-4 h-4" />;
    }
  };

  // Extract all skills for the 'all' tab, or filter accordingly
  const filteredSkills = activeTab === 'all'
    ? skillCategories.flatMap(cat => cat.skills.map(s => ({ ...s, categoryId: cat.id })))
    : skillCategories.find(cat => cat.id === activeTab)?.skills.map(s => ({ ...s, categoryId: activeTab })) || [];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-dark-bg/40">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold text-accent uppercase tracking-widest font-mono"
          >
            Technical Expertise
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-2"
          >
            Technical Skills & Engineering Expertise
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-2xl mx-auto">
          {tabs.map((tab) => {
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 flex items-center space-x-1.5 cursor-pointer border ${
                  isTabActive
                    ? 'bg-gradient-to-r from-primary to-secondary text-white border-transparent shadow-md shadow-primary/25'
                    : 'bg-white/3 text-gray-400 hover:text-white border-white/5 hover:bg-white/5'
                }`}
              >
                {tab.id !== 'all' && getCategoryIcon(tab.id)}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              // Get category meta
              const parentCat = skillCategories.find(c => c.id === skill.categoryId);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  key={`${skill.categoryId}-${skill.name}`}
                  className="p-6 rounded-2xl border border-white/8 bg-white/3 flex flex-col justify-between glassmorphism relative overflow-hidden group glow-card shadow-lg hover:border-accent/30"
                >
                  {/* Decorative background glow on hover */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/5 rounded-bl-full opacity-50 pointer-events-none group-hover:scale-125 transition-transform duration-300"></div>

             <div className="flex items-start justify-between mb-4 z-10">
  <div className="flex items-center space-x-3">
    <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-accent flex items-center justify-center">
      {getCategoryIcon(skill.categoryId)}
    </div>

    <div>
      <h4 className="font-display font-semibold text-base text-white">
        {skill.name}
      </h4>

      <span
        className={`inline-block mt-2 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
          skill.level === "Expert"
            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
            : skill.level === "Advanced"
            ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
        }`}
      >
        {skill.level}
      </span>
    </div>
  </div>

  <span className="font-mono text-[10px] font-semibold text-accent uppercase tracking-wider py-1 px-2 rounded-full bg-accent/10">
    {parentCat?.title.split(" ")[0]}
  </span>
</div>
  
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
