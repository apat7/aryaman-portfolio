"use client";

import { motion } from "framer-motion";
import { Microscope, Code2, Video } from "lucide-react";

const cards = [
    {
        icon: Microscope,
        title: "AI Research",
        description:
            "Fine-tuning LLMs on large datasets. Building computer vision systems with YOLOv8. Analyzing AI policy adoption across higher education.",
        color: "monokai-pink",
    },
    {
        icon: Code2,
        title: "Full-Stack Development",
        description:
            "Building real-time applications with Next.js, FastAPI, and WebSockets. Working with Firebase, Supabase, and cloud infrastructure.",
        color: "monokai-cyan",
    },
    {
        icon: Video,
        title: "Content Creation",
        description:
            "Teaching 4,000+ developers on YouTube with over 1M views. Creating tutorials on Python, Discord bots, and web development.",
        color: "monokai-green",
    },
];

export default function About() {
    return (
        <section id="about" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted mb-2">
                        <span className="text-monokai-pink">// </span>section: about
                    </div>
                    <h2 className="font-[family-name:var(--font-mono)] text-3xl font-bold text-monokai-green mb-8">
                        about_me()
                    </h2>
                </motion.div>

                <motion.p
                    className="font-[family-name:var(--font-sans)] text-monokai-text-muted text-lg font-light max-w-3xl leading-relaxed mb-14"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    I&apos;m a Computer Science student at{" "}
                    <span className="text-monokai-orange font-medium">Purdue University</span>{" "}
                    passionate about building software that solves real problems.
                    From researching automated license plate recognition systems to
                    creating programming tutorials watched by over a million people,
                    I thrive at the intersection of technology and education.
                </motion.p>

                <div className="grid md:grid-cols-3 gap-6">
                    {cards.map((card, i) => (
                        <motion.div
                            key={card.title}
                            className="p-6 border border-monokai-bg-lighter rounded-lg bg-monokai-bg-light/30 hover:border-monokai-bg-lighter/80 transition-all group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 * i }}
                        >
                            <card.icon
                                size={20}
                                className={`text-${card.color} mb-4 group-hover:scale-110 transition-transform`}
                            />
                            <h3 className={`font-[family-name:var(--font-mono)] text-${card.color} font-semibold mb-3`}>
                                {card.title}
                            </h3>
                            <p className="font-[family-name:var(--font-sans)] text-sm font-light text-monokai-text-muted leading-relaxed">
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
