"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Youtube } from "lucide-react";

const socials = [
    {
        label: "Email",
        href: "mailto:pate2794@purdue.edu",
        icon: Mail,
        value: "pate2794@purdue.edu",
    },
    {
        label: "GitHub",
        href: "https://github.com/apat7",
        icon: Github,
        value: "apat7",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/aryamanp7/",
        icon: Linkedin,
        value: "aryamanp7",
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/glowstik",
        icon: Youtube,
        value: "Glowstik",
    },
];

export default function Contact() {
    return (
        <section id="contact" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted mb-2">
                        <span className="text-monokai-pink">// </span>section: contact
                    </div>
                    <h2 className="font-[family-name:var(--font-mono)] text-3xl font-bold text-monokai-green mb-4">
                        get_in_touch()
                    </h2>
                    <p className="font-[family-name:var(--font-sans)] text-monokai-text-muted text-lg font-light max-w-xl mb-12">
                        Currently open to internship opportunities and collaborations.
                        Feel free to reach out.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {socials.map((social, i) => (
                        <motion.a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-5 border border-monokai-bg-lighter rounded-lg hover:border-monokai-cyan/30 hover:bg-monokai-bg-light/20 transition-all group"
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: 0.1 * i }}
                        >
                            <social.icon
                                size={18}
                                className="text-monokai-text-muted group-hover:text-monokai-cyan transition-colors flex-shrink-0"
                            />
                            <div>
                                <div className="font-[family-name:var(--font-mono)] text-xs text-monokai-text-muted">
                                    {social.label}
                                </div>
                                <div className="font-[family-name:var(--font-mono)] text-sm text-monokai-text group-hover:text-monokai-cyan transition-colors">
                                    {social.value}
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
