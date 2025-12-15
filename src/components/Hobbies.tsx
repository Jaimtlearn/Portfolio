import { Section } from './Section';
import { Camera, Gamepad2, Plane, Music, Code, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

const hobbies = [
    { name: "Photography", icon: Camera, desc: "Capturing moments in nature and urban settings." },
    { name: "Gaming", icon: Gamepad2, desc: "Strategy and FPS games." },
    { name: "Traveling", icon: Plane, desc: "Exploring new cultures and places." },
    { name: "Music", icon: Music, desc: "Lo-fi beats and coding playlists." },
    { name: "Open Source", icon: Code, desc: "Contributing to community projects." },
    { name: "Coffee", icon: Coffee, desc: "Brewing the perfect pour-over." },
];

export function Hobbies() {
    return (
        <Section id="hobbies" title="Hobbies">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {hobbies.map((hobby, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5, backgroundColor: 'rgba(30, 41, 59, 0.8)' }}
                        className="flex flex-col items-center text-center p-6 bg-slate-900/30 backdrop-blur-sm rounded-xl border border-slate-800/50 hover:border-devops-primary/50 transition-all duration-300 group cursor-default"
                    >
                        <div className="p-4 bg-slate-800/50 rounded-full text-devops-primary mb-4 group-hover:bg-devops-primary group-hover:text-white transition-colors">
                            <hobby.icon size={24} />
                        </div>
                        <h3 className="text-lg font-bold mb-2 text-slate-200">{hobby.name}</h3>
                        <p className="text-slate-400 text-sm font-light">{hobby.desc}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
