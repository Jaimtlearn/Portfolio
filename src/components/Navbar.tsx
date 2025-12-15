import { motion } from 'framer-motion';
import { Terminal, Briefcase, Code, Image as ImageIcon, Mail } from 'lucide-react';
import { cn } from '../lib/utils';
import { personalInfo } from '../data/content';
import { useState, useEffect } from 'react';

const navItems = [
    { name: 'Home', href: '#hero', icon: Terminal },
    { name: 'Experience', href: '#experience', icon: Briefcase },
    { name: 'Skills', href: '#skills', icon: Code },
    { name: 'Gallery', href: '#gallery', icon: ImageIcon },
    { name: 'Contact', href: '#contact', icon: Mail },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Simple spy logic
            const sections = navItems.map(item => item.href.substring(1));
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(section);
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-slate-950/30 backdrop-blur-2xl border-white/10 py-3 shadow-lg shadow-black/10 supports-[backdrop-filter]:bg-slate-900/10"
                    : "bg-transparent border-transparent py-5"
            )}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 font-mono font-bold text-xl text-slate-100">
                    <span className="text-devops-primary">~/</span>
                    {personalInfo.name}
                </a>

                <div className="hidden md:flex items-center gap-1 bg-slate-900/50 p-1 rounded-full border border-slate-800/50 backdrop-blur-sm">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                                activeSection === item.href.substring(1)
                                    ? "bg-devops-primary/10 text-devops-primary"
                                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                            )}
                        >
                            <item.icon size={14} />
                            {item.name}
                        </a>
                    ))}
                </div>

                <a
                    href="mailto:contact@example.com"
                    className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 text-slate-950 font-medium hover:bg-white transition-colors"
                >
                    <Mail size={16} />
                    <span>Contact</span>
                </a>
            </div>
        </motion.nav>
    );
}
