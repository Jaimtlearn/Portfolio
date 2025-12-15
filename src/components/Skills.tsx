import { useState } from 'react';
import { skills } from '../data/content';
import { Section } from './Section';
import { motion, AnimatePresence } from 'framer-motion';

export function Skills() {
    const [activeCategory, setActiveCategory] = useState("All");

    // Get unique categories
    const categories = ["All", ...skills.map(s => s.category)];

    // Filter skills based on active category
    const filteredSkills = activeCategory === "All"
        ? skills.flatMap(s => s.items.map(item => ({ ...s, item })))
        : skills.find(s => s.category === activeCategory)?.items.map(item => ({
            category: activeCategory,
            item,
            icon: skills.find(s => s.category === activeCategory)?.icon
        })) || [];

    return (
        <Section id="skills" title="Skills & Expertise">
            <div className="space-y-12">
                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === category
                                ? "bg-devops-primary text-white border-devops-primary shadow-lg shadow-devops-primary/25"
                                : "bg-slate-950/30 backdrop-blur-md text-slate-400 border-white/10 hover:border-devops-primary/50 hover:text-white hover:bg-slate-900/50"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredSkills.map((skill) => {
                            // Handle case where skill might be an object or string depending on flatMap logic above
                            // But based on current content.ts structure:
                            // skills = [{ category, items: string[], icon }]
                            // flatMap produces: { category, items: string[], icon, item: string }

                            const Icon = skill.icon;

                            return (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.2 }}
                                    key={`${skill.category}-${skill.item}`}
                                    className="group relative bg-slate-950/30 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-3 hover:border-devops-primary/50 hover:bg-slate-900/50 transition-all cursor-default hover:shadow-lg hover:shadow-black/20 supports-[backdrop-filter]:bg-slate-900/10">
                                    <div className="p-3 rounded-lg bg-slate-800/50 text-devops-primary group-hover:bg-devops-primary/10 group-hover:scale-110 transition-all duration-300">
                                        {Icon && <Icon size={24} />}
                                    </div>
                                    <span className="text-slate-300 font-medium text-center group-hover:text-white transition-colors">
                                        {skill.item}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div >
        </Section >
    );
}
