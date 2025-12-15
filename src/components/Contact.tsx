import { Section } from './Section';
import { Mail, Linkedin, Github, Phone, Send, MapPin } from 'lucide-react';
import { personalInfo } from '../data/content';

export function Contact() {
    return (
        <Section id="contact" title="Get In Touch">
            <div className="grid md:grid-cols-2 gap-12">

                {/* Contact Info */}
                <div className="space-y-8">
                    <p className="text-slate-400 text-lg leading-relaxed">
                        I'm currently available for freelance projects and full-time opportunities.
                        If you're interested in working together, please don't hesitate to get in touch.
                    </p>

                    <div className="space-y-6">
                        <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/30 backdrop-blur-md border border-white/10 hover:border-devops-primary/50 hover:bg-slate-900/50 transition-all group hover:shadow-lg hover:shadow-black/20">
                            <div className="p-3 rounded-lg bg-devops-primary/10 text-devops-primary group-hover:bg-devops-primary group-hover:text-white transition-colors">
                                <Mail size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200">Email</h4>
                                <span className="text-slate-400 text-sm">{personalInfo.email}</span>
                            </div>
                        </a>

                        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/30 backdrop-blur-md border border-white/10 hover:border-devops-secondary/50 hover:bg-slate-900/50 transition-all group hover:shadow-lg hover:shadow-black/20">
                            <div className="p-3 rounded-lg bg-devops-secondary/10 text-devops-secondary group-hover:bg-devops-secondary group-hover:text-white transition-colors">
                                <Linkedin size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200">LinkedIn</h4>
                                <span className="text-slate-400 text-sm">Connect on LinkedIn</span>
                            </div>
                        </a>

                        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/30 backdrop-blur-md border border-white/10 hover:border-devops-accent/50 hover:bg-slate-900/50 transition-all group hover:shadow-lg hover:shadow-black/20">
                            <div className="p-3 rounded-lg bg-devops-accent/10 text-devops-accent group-hover:bg-devops-accent group-hover:text-white transition-colors">
                                <Github size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200">GitHub</h4>
                                <span className="text-slate-400 text-sm">Check out my Repos</span>
                            </div>
                        </a>

                        <a href={personalInfo.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/30 backdrop-blur-md border border-white/10 hover:border-pink-500/50 hover:bg-slate-900/50 transition-all group hover:shadow-lg hover:shadow-black/20">
                            <div className="p-3 rounded-lg bg-pink-500/10 text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                                <Send size={20} className="stroke-current" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200">Instagram</h4>
                                <span className="text-slate-400 text-sm">Follow me</span>
                            </div>
                        </a>

                        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/30 backdrop-blur-md border border-white/10 group hover:bg-slate-900/50 hover:shadow-lg hover:shadow-black/20 transition-all">
                            <div className="p-3 rounded-lg bg-slate-800 text-slate-400 text-devops-primary/80 group-hover:text-devops-primary transition-colors">
                                <Phone size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200">Phone</h4>
                                <span className="text-slate-400 text-sm">{personalInfo.phone}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/30 backdrop-blur-md border border-white/10 hover:bg-slate-900/50 hover:shadow-lg hover:shadow-black/20 transition-all">
                            <div className="p-3 rounded-lg bg-slate-800 text-slate-400">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200">Location</h4>
                                <span className="text-slate-400 text-sm">{personalInfo.location}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <form className="space-y-4 bg-slate-950/30 backdrop-blur-2xl p-8 rounded-2xl border border-white/10 shadow-xl shadow-black/20 supports-[backdrop-filter]:bg-slate-900/10">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Name</label>
                            <input type="text" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-lg px-4 py-3 focus:outline-none focus:border-devops-primary/50 focus:ring-1 focus:ring-devops-primary/50 transition-all text-slate-200 placeholder:text-slate-600" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Email</label>
                            <input type="email" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-lg px-4 py-3 focus:outline-none focus:border-devops-primary/50 focus:ring-1 focus:ring-devops-primary/50 transition-all text-slate-200 placeholder:text-slate-600" placeholder="john@example.com" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Subject</label>
                        <input type="text" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-lg px-4 py-3 focus:outline-none focus:border-devops-primary/50 focus:ring-1 focus:ring-devops-primary/50 transition-all text-slate-200 placeholder:text-slate-600" placeholder="Project Inquiry" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Message</label>
                        <textarea rows={4} className="w-full bg-slate-950/50 border border-slate-700/50 rounded-lg px-4 py-3 focus:outline-none focus:border-devops-primary/50 focus:ring-1 focus:ring-devops-primary/50 transition-all text-slate-200 placeholder:text-slate-600 resize-none" placeholder="Tell me about your project..." />
                    </div>

                    <button type="button" className="w-full bg-gradient-to-r from-devops-primary to-devops-secondary hover:opacity-90 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all mt-4">
                        <Send size={18} />
                        <span>Send Message</span>
                    </button>
                </form>
            </div>
        </Section>
    );
}
