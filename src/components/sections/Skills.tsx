"use client";

import { motion } from "framer-motion";

const skillCategories = [
    {
        label: "languages",
        color: "monokai-pink",
        items: ["Python", "Java", "C", "JavaScript", "TypeScript", "R", "SQL"],
    },
    {
        label: "ml_data",
        color: "monokai-orange",
        items: ["PyTorch", "YOLOv8", "Pandas", "NumPy", "Matplotlib", "NetworkX", "Scikit-learn"],
    },
    {
        label: "web_cloud",
        color: "monokai-cyan",
        items: [
            "React",
            "Next.js",
            "FastAPI",
            "Node.js",
            "Firebase",
            "Supabase",
            "Tailwind",
            "WebSockets",
            "Cloudflare R2",
        ],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted mb-2">
                        <span className="text-monokai-pink">// </span>section: skills
                    </div>
                    <h2 className="font-[family-name:var(--font-mono)] text-3xl font-bold text-monokai-green mb-12">
                        tech_stack()
                    </h2>
                </motion.div>

                <div className="space-y-8">
                    {skillCategories.map((category, i) => (
                        <motion.div
                            key={category.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 * i }}
                        >
                            <div className="font-[family-name:var(--font-mono)] text-sm mb-4">
                                <span className="text-monokai-pink">const</span>{" "}
                                <span className={`text-${category.color}`}>{category.label}</span>{" "}
                                <span className="text-monokai-pink">=</span>{" "}
                                <span className="text-monokai-text-muted">[</span>
                            </div>

                            <div className="flex flex-wrap gap-2 pl-6 mb-2">
                                {category.items.map((item, j) => (
                                    <motion.span
                                        key={item}
                                        className="font-[family-name:var(--font-mono)] text-sm px-3 py-1.5 border border-monokai-bg-lighter rounded bg-monokai-bg-light/20 text-monokai-text/80 hover:border-monokai-text-muted/50 hover:text-monokai-text transition-all cursor-default"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.2, delay: 0.03 * j + 0.1 * i }}
                                    >
                                        <span className="text-monokai-yellow">&quot;</span>
                                        {item}
                                        <span className="text-monokai-yellow">&quot;</span>
                                        {j < category.items.length - 1 && (
                                            <span className="text-monokai-text-muted">,</span>
                                        )}
                                    </motion.span>
                                ))}
                            </div>

                            <div className="font-[family-name:var(--font-mono)] text-sm text-monokai-text-muted">
                                <span>];</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
