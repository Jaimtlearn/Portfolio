import { experiences } from '../data/content';
import { Section } from './Section';
import { Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="relative border-l border-slate-800 ml-3 md:ml-6 space-y-12">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 md:pl-12"
                    >
                        {/* Dot */}
                        <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-devops-primary ring-4 ring-slate-950" />

                        <div className="bg-slate-950/30 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 hover:border-devops-primary/50 hover:bg-slate-900/40 transition-all duration-300 group hover:shadow-[0_0_30px_-10px_rgba(14,165,233,0.3)] hover:-translate-y-1 supports-[backdrop-filter]:bg-slate-900/10">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-devops-primary transition-colors">{exp.role}</h3>
                                    <div className="text-devops-secondary font-medium font-mono tracking-wide">{exp.company}</div>
                                </div>
                                <div className="flex flex-col text-sm text-slate-400 gap-1">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={14} />
                                        <span>{exp.period}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin size={14} />
                                        <span>{exp.location}</span>
                                    </div>
                                </div>
                            </div>

                            <ul className="space-y-2">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex gap-3 text-slate-300">
                                        <span className="text-devops-accent mt-1.5 min-w-[6px] h-[6px] rounded-full bg-current" />
                                        <span className="text-sm md:text-base leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
