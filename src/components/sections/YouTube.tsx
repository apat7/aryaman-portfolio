"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function YouTube() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted mb-2">
                        <span className="text-monokai-pink">// </span>section: youtube
                    </div>
                    <h2 className="font-[family-name:var(--font-mono)] text-3xl font-bold text-monokai-green mb-10">
                        youtube_channel()
                    </h2>
                </motion.div>

                <motion.div
                    className="border border-monokai-bg-lighter rounded-lg p-8 bg-monokai-bg-light/20 hover:border-monokai-pink/30 transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <h3 className="font-[family-name:var(--font-mono)] text-2xl text-monokai-pink font-bold mb-2">
                                Glowstik
                            </h3>
                            <p className="font-[family-name:var(--font-sans)] font-light text-monokai-text-muted mb-4 max-w-lg">
                                Programming tutorials on Python, Discord bot development, web technologies,
                                and developer tools. Growing a community of 4,000+ subscribers.
                            </p>
                            <div className="flex flex-wrap gap-4 font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted">
                                <span>
                                    <span className="text-monokai-purple font-semibold">4,000+</span> subscribers
                                </span>
                                <span className="text-monokai-bg-lighter">|</span>
                                <span>
                                    <span className="text-monokai-purple font-semibold">1M+</span> views
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-4">
                                {["Discord Bots", "Python", "Web Dev", "Dev Tools"].map((topic) => (
                                    <span
                                        key={topic}
                                        className="font-[family-name:var(--font-mono)] text-xs px-2 py-1 bg-monokai-bg-lighter/50 text-monokai-text-muted rounded"
                                    >
                                        {topic}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <a
                            href="https://www.youtube.com/glowstik"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-sm px-6 py-3 border border-monokai-pink/30 text-monokai-pink rounded hover:bg-monokai-pink/10 transition-all flex-shrink-0"
                        >
                            watch()
                            <ExternalLink size={14} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
