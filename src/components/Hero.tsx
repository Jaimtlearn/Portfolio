import { motion } from 'framer-motion';
import { Terminal, ArrowDown } from 'lucide-react';
import profileImg from '../assets/profile-2.jpg';
import { personalInfo } from '../data/content';

export function Hero() {
    return (
        <div id="hero" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-16">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 -z-10" />

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-devops-primary/10 text-devops-primary border border-devops-primary/20 mb-6 font-mono text-sm"
                    >
                        <Terminal size={14} />
                        <span>DevOps Engineer</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-tight"
                    >
                        Hi, I'm <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-devops-primary via-devops-secondary to-devops-accent animate-gradient-x">
                            {personalInfo.name}
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-slate-400 text-xl md:text-2xl max-w-lg mb-10 leading-relaxed font-light"
                    >
                        Building robust CI/CD pipelines, managing cloud infrastructure, and ensuring <span className="text-slate-100 font-semibold">99.9% uptime</span>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-wrap gap-4"
                    >
                        <a href="#experience" className="bg-devops-primary hover:bg-devops-secondary text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg shadow-devops-primary/25 hover:shadow-devops-secondary/40 hover:-translate-y-1">
                            View Experience
                        </a>
                        <a href="#contact" className="group flex items-center gap-2 border border-slate-700 hover:border-slate-500 text-white px-8 py-4 rounded-full font-medium transition-all hover:bg-slate-800/50">
                            Contact Me
                            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="order-1 md:order-2 flex justify-center"
                >
                    <div className="relative w-72 h-72 md:w-96 md:h-96">
                        <div className="absolute inset-0 bg-devops-primary/20 rounded-full blur-3xl animate-pulse" />
                        <img
                            src={profileImg}
                            alt="Profile"
                            className="relative w-full h-full object-cover rounded-2xl border-2 border-slate-700/50 shadow-2xl z-10 mask-image-gradient"
                            style={{ clipPath: "polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%)" }}
                        />

                        {/* Decorative elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-devops-accent rounded-tr-3xl opacity-60" />
                        <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-devops-secondary rounded-bl-3xl opacity-60" />
                    </div>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500"
            >
                <ArrowDown size={24} />
            </motion.div>
        </div>
    );
}
