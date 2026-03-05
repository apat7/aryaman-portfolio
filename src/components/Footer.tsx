import { Github, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-monokai-bg-lighter py-8 px-6">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="font-[family-name:var(--font-mono)] text-xs font-light text-monokai-text-muted">
                    <span className="text-monokai-pink">&copy;</span> {new Date().getFullYear()}{" "}
                    Aryaman Patel
                    <span className="text-monokai-text-muted/50 mx-2">|</span>
                    Built with Next.js
                </p>

                <div className="flex items-center gap-4">
                    <a
                        href="https://github.com/apat7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-monokai-text-muted hover:text-monokai-text transition-colors"
                        aria-label="GitHub"
                    >
                        <Github size={16} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/aryamanp7/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-monokai-text-muted hover:text-monokai-text transition-colors"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={16} />
                    </a>
                    <a
                        href="https://www.youtube.com/glowstik"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-monokai-text-muted hover:text-monokai-text transition-colors"
                        aria-label="YouTube"
                    >
                        <Youtube size={16} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
