"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";

export default function Hero() {
    const [displayText, setDisplayText] = useState("");
    const fullText = "Aryaman Patel";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            if (i <= fullText.length) {
                setDisplayText(fullText.slice(0, i));
                i++;
            } else {
                clearInterval(interval);
            }
        }, 80);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
            {/* Dot pattern background */}
            <DotPattern
                width={20}
                height={20}
                cx={1}
                cy={1}
                cr={1.5}
                className={cn(
                    "fill-monokai-text-muted/30",
                    "[mask-image:radial-gradient(800px_circle_at_center,white,transparent)]"
                )}
            />

            <div className="max-w-3xl w-full mx-auto flex flex-col items-center text-center pt-20 relative z-10">
                <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="font-[family-name:var(--font-mono)] text-sm font-light text-monokai-text-muted tracking-wide">
                        <span className="text-monokai-pink font-medium">const</span>{" "}
                        <span className="text-monokai-green font-medium">developer</span>{" "}
                        <span className="text-monokai-pink font-medium">=</span>{" "}
                        <span className="text-monokai-yellow font-medium">{`{`}</span>
                    </div>

                    <h1 className="font-[family-name:var(--font-mono)] text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                        <span className="text-monokai-text">{displayText}</span>
                        <span className="cursor-blink text-monokai-cyan">_</span>
                    </h1>

                    <p className="font-[family-name:var(--font-sans)] text-lg font-light text-monokai-text-muted max-w-lg mx-auto leading-relaxed tracking-wide">
                        CS @ Purdue · AI Researcher · Full-Stack Developer · YouTube Educator
                    </p>

                    <div className="font-[family-name:var(--font-mono)] text-sm space-y-1 text-monokai-text-muted">
                        <p>
                            <span className="text-monokai-orange font-medium ml-4">views</span>:{" "}
                            <span className="text-monokai-purple font-semibold">1_000_000</span>,
                        </p>
                        <p>
                            <span className="text-monokai-orange font-medium ml-4">subscribers</span>:{" "}
                            <span className="text-monokai-purple font-semibold">4_000</span>,
                        </p>
                        <p>
                            <span className="text-monokai-orange font-medium ml-4">projects</span>:{" "}
                            <span className="text-monokai-purple font-semibold">7</span>,
                        </p>
                    </div>

                    <div className="font-[family-name:var(--font-mono)] text-sm text-monokai-text-muted font-medium">
                        <span className="text-monokai-yellow">{`}`}</span>;
                    </div>

                    <div className="flex justify-center gap-4 pt-6">
                        <a
                            href="#projects"
                            className="font-[family-name:var(--font-mono)] text-sm font-medium px-6 py-3 bg-monokai-cyan/10 border border-monokai-cyan/30 text-monokai-cyan rounded hover:bg-monokai-cyan/20 transition-all"
                        >
                            view_projects()
                        </a>
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-[family-name:var(--font-mono)] text-sm font-medium px-6 py-3 border border-monokai-bg-lighter text-monokai-text-muted rounded hover:border-monokai-text-muted hover:text-monokai-text transition-all"
                        >
                            download_resume()
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <ArrowDown size={16} className="text-monokai-text-muted" />
            </motion.div>
        </section>
    );
}
