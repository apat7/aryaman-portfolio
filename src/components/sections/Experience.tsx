"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        role: "Undergraduate Data Science Researcher",
        company: "The Data Mine, Purdue University (V2X Contract)",
        period: "Aug 2025 — Present",
        points: [
            "Engineered automated license plate recognition system achieving 96% accuracy at 3,000 plates/hour",
            "Implemented YOLOv8-based detection pipeline for nationwide tolling infrastructure",
            "Evaluated 8 OCR libraries including ChandraOCR for optimal speed-accuracy tradeoffs",
        ],
    },
    {
        role: "Artificial Intelligence Researcher",
        company: "SPARK Labs, Purdue University",
        period: "Oct 2025 — Present",
        points: [
            "Fine-tuning open-source LLMs on 70,000+ syllabi to analyze AI policy adoption in higher education",
            "Built web scraping pipelines using Selenium and BeautifulSoup across 200+ institutions",
        ],
    },
    {
        role: "Content Creator & Educator",
        company: "YouTube (Glowstik)",
        period: "Jan 2021 — Oct 2024",
        points: [
            "Grew channel to 4,000+ subscribers and 1,000,000+ cumulative views",
            "Produced tutorials on Python, Discord bot development, and web technologies",
        ],
    },
    {
        role: "Data Analytics Intern",
        company: "Oza Intel (Salesforce Consulting)",
        period: "Jul 2023 — Sep 2023",
        points: [
            "Designed dashboard prototypes and performed SQL data migration for enterprise clients",
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted mb-2">
                        <span className="text-monokai-pink">// </span>section: experience
                    </div>
                    <h2 className="font-[family-name:var(--font-mono)] text-3xl font-bold text-monokai-green mb-12">
                        work_history()
                    </h2>
                </motion.div>

                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-monokai-bg-lighter" />

                    <div className="space-y-10">
                        {experiences.map((exp, i) => (
                            <motion.div
                                key={i}
                                className="relative pl-8 md:pl-14"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.1 * i }}
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-0 md:left-4 top-2 w-2 h-2 -translate-x-[3px] rounded-full bg-monokai-cyan" />

                                <div className="font-[family-name:var(--font-mono)] text-xs font-medium text-monokai-orange mb-1">
                                    {exp.period}
                                </div>
                                <h3 className="font-[family-name:var(--font-mono)] text-monokai-yellow font-semibold text-lg">
                                    {exp.role}
                                </h3>
                                <p className="font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted mb-3">
                                    {exp.company}
                                </p>
                                <ul className="space-y-2">
                                    {exp.points.map((point, j) => (
                                        <li
                                            key={j}
                                            className="font-[family-name:var(--font-sans)] text-sm font-light text-monokai-text/80 relative pl-5 before:content-['▸'] before:absolute before:left-0 before:text-monokai-pink before:text-xs"
                                        >
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
