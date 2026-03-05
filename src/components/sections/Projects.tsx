"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        title: "Akawa",
        description:
            "Full-stack content moderation and video analysis platform with real-time violence and gun detection, email notifications via Cloudflare Workers, and a custom design system.",
        tech: ["TypeScript", "Python", "Next.js", "FastAPI", "Cloudflare"],
        github: "https://github.com/kaushik-sannidhi/akawa",
        live: "https://itsakawa.tech",
        award: "Top 7 / 230 @ Hack Illinois",
        featured: true,
    },
    {
        title: "Collaborate",
        description:
            "Real-time collaboration workspace with infinite canvas for organizing files, notes, and resources. Features live team presence, visual connections, and AI-assisted project management.",
        tech: ["Next.js", "Supabase", "WebSockets", "Gemini AI"],
        github: "https://github.com/apat7/collaborate",
        live: "https://usecollaborate.vercel.app",
        featured: true,
    },
    {
        title: "Pedal",
        description:
            "Route optimization app prioritizing safety with crime ratings and environmentally sustainable transportation options. Won 2nd Place Overall at Hello World 2025 (700+ participants).",
        tech: ["Python", "FastAPI", "NetworkX", "OSMnx"],
        github: "https://github.com/apat7/pedal",
        live: null,
        award: "2nd @ Hello World 2025",
        featured: true,
    },
    {
        title: "Vroom",
        description:
            "Road discovery platform analyzing geographical data to find curvy roads. Integrates real-time traffic and elevation data for detailed route analytics.",
        tech: ["Next.js", "Firebase", "Google Maps API"],
        github: "https://github.com/apat7/vroom",
        live: null,
        featured: false,
    },
    {
        title: "Projglow",
        description:
            "Python and bot development tutorials that have helped thousands of developers learn programming. 27 stars on GitHub.",
        tech: ["Python", "Discord"],
        github: "https://github.com/apat7/projglow",
        live: null,
        featured: false,
    },
    {
        title: ".glow",
        description:
            "Experimental programming language prototype with custom syntax and interpreter built from scratch.",
        tech: ["Python", "Interpreter", "Language Design"],
        github: "https://github.com/apat7/.glow",
        live: null,
        featured: false,
    },
    {
        title: "musicBotTutorial",
        description:
            "Tutorial code for building Discord music bots, accompanying a popular YouTube video.",
        tech: ["Python", "Discord.py"],
        github: "https://github.com/apat7/musicBotTutorial",
        live: null,
        featured: false,
    },
];

export default function Projects() {
    const featured = projects.filter((p) => p.featured);
    const other = projects.filter((p) => !p.featured);

    return (
        <section id="projects" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted mb-2">
                        <span className="text-monokai-pink">// </span>section: projects
                    </div>
                    <h2 className="font-[family-name:var(--font-mono)] text-3xl font-bold text-monokai-green mb-12">
                        featured_projects()
                    </h2>
                </motion.div>

                {/* Featured Projects */}
                <div className="space-y-6 mb-16">
                    {featured.map((project, i) => (
                        <motion.div
                            key={project.title}
                            className="border border-monokai-bg-lighter rounded-lg p-6 bg-monokai-bg-light/20 hover:border-monokai-cyan/30 transition-all group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 * i }}
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                        <h3 className="font-[family-name:var(--font-mono)] text-xl text-monokai-yellow font-semibold">
                                            {project.title}
                                        </h3>
                                        {project.award && (
                                            <span className="font-[family-name:var(--font-mono)] text-xs px-2 py-0.5 bg-monokai-orange/10 text-monokai-orange border border-monokai-orange/30 rounded">
                                                {project.award}
                                            </span>
                                        )}
                                    </div>
                                    <p className="font-[family-name:var(--font-sans)] text-sm font-light text-monokai-text-muted leading-relaxed mb-4 max-w-2xl">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="font-[family-name:var(--font-mono)] text-xs px-2 py-1 bg-monokai-bg-lighter/50 text-monokai-text-muted rounded"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 flex-shrink-0">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-monokai-text-muted hover:text-monokai-text transition-colors"
                                        aria-label={`GitHub: ${project.title}`}
                                    >
                                        <Github size={18} />
                                    </a>
                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-monokai-text-muted hover:text-monokai-cyan transition-colors"
                                            aria-label={`Live demo: ${project.title}`}
                                        >
                                            <ExternalLink size={18} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Other Projects */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 className="font-[family-name:var(--font-mono)] text-lg text-monokai-text-muted mb-6">
                        other_projects()
                    </h3>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {other.map((project, i) => (
                        <motion.a
                            key={project.title}
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-monokai-bg-lighter rounded-lg p-5 bg-monokai-bg-light/10 hover:border-monokai-bg-lighter/80 hover:bg-monokai-bg-light/30 transition-all group block"
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: 0.1 * i }}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-[family-name:var(--font-mono)] text-sm text-monokai-cyan group-hover:text-monokai-yellow transition-colors">
                                    {project.title}
                                </h4>
                                <Github
                                    size={14}
                                    className="text-monokai-text-muted group-hover:text-monokai-text transition-colors"
                                />
                            </div>
                            <p className="font-[family-name:var(--font-sans)] text-xs font-light text-monokai-text-muted leading-relaxed">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-1 mt-3">
                                {project.tech.slice(0, 2).map((t) => (
                                    <span
                                        key={t}
                                        className="font-[family-name:var(--font-mono)] text-[10px] px-1.5 py-0.5 text-monokai-text-muted/70"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
