"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const WHATSAPP_URL = `https://wa.me/917734984176?text=${encodeURIComponent("I want to be an Expert !!")}`;

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: "What is SBL", href: "#sbl" },
        { label: "Benefits", href: "#benefits" },
        { label: "Proof", href: "#proof" },
        { label: "Safety", href: "#safety" },
    ];

    return (
        <nav className={`glass-nav transition-all duration-300 ${isScrolled ? "py-2 shadow-sm" : "py-3"}`}>
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between bg-white/90 backdrop-blur-md rounded-full px-6 py-2.5 border border-slate-200/60 shadow-sm max-w-4xl mx-auto">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-lg font-black tracking-tight text-slate-900">
                            SBL Experts
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <button className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold transition-all">
                                Try For Free →
                            </button>
                        </a>
                    </div>

                    <button
                        className="md:hidden p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="text-slate-900" size={22} /> : <Menu className="text-slate-900" size={22} />}
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden mx-6 mt-2 bg-white rounded-2xl border border-slate-200/60 shadow-lg px-6 py-6 space-y-4 max-w-4xl mx-auto">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="block text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                    >
                        <button className="w-full px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold transition-all">
                            Try For Free →
                        </button>
                    </a>
                </div>
            )}
        </nav>
    );
}
