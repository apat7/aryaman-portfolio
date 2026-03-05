"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
    { href: "#about", label: "about" },
    { href: "#experience", label: "experience" },
    { href: "#projects", label: "projects" },
    { href: "#skills", label: "skills" },
    { href: "#contact", label: "contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = navLinks.map((link) =>
                document.querySelector(link.href)
            );
            const scrollPos = window.scrollY + 100;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i] as HTMLElement;
                if (section && section.offsetTop <= scrollPos) {
                    setActiveSection(navLinks[i].href);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className="fixed top-6 left-0 right-0 z-50 flex flex-col items-center px-4 pointer-events-none">
            <div
                className={`pointer-events-auto transition-all duration-300 flex items-center justify-between px-6 py-3 rounded-full relative overflow-hidden w-full max-w-4xl ${scrolled ? "border border-monokai-bg-lighter shadow-2xl" : "border border-transparent"
                    }`}
            >
                {/* Blurred background with faded edges */}
                <div
                    className={`absolute inset-0 -z-10 transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"}`}
                >
                    <div className="absolute inset-0 bg-monokai-bg/70 backdrop-blur-md [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]" />
                </div>

                <a
                    href="#"
                    className="font-[family-name:var(--font-mono)] text-lg font-semibold hover:text-monokai-cyan transition-colors"
                >
                    <span className="text-monokai-pink">~/</span>aryaman
                </a>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link, i) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`font-[family-name:var(--font-mono)] text-sm font-medium px-3 py-2 rounded transition-colors ${activeSection === link.href
                                ? "text-monokai-cyan"
                                : "text-monokai-text-muted hover:text-monokai-text"
                                }`}
                        >
                            <span className="text-monokai-text-muted">{i}:</span>
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-3 font-[family-name:var(--font-mono)] text-sm font-medium px-4 py-2 border border-monokai-cyan text-monokai-cyan rounded hover:bg-monokai-cyan/10 transition-colors"
                    >
                        resume.pdf
                    </a>
                </div>

                {/* Mobile toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-monokai-text-muted hover:text-monokai-text transition-colors"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden pointer-events-auto w-full max-w-4xl mt-3 bg-monokai-bg/95 backdrop-blur-md rounded-2xl border border-monokai-bg-lighter shadow-2xl px-6 py-4 flex flex-col">
                    {navLinks.map((link, i) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block font-[family-name:var(--font-mono)] text-sm py-3 text-monokai-text-muted hover:text-monokai-cyan transition-colors"
                        >
                            <span className="text-monokai-text-muted mr-2">{i}:</span>
                            {link.label}
                        </a>
                    ))}
                    <div className="pt-2 mt-2 border-t border-monokai-bg-lighter/30">
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block font-[family-name:var(--font-mono)] text-sm py-2 px-4 mt-2 text-monokai-cyan border border-monokai-cyan rounded hover:bg-monokai-cyan/10 transition-colors"
                        >
                            resume.pdf
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
