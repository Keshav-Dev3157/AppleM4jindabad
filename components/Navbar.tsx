"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "glass-nav py-3" : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2">
                    <span className="text-2xl font-black tracking-tighter text-blue-950">
                        SBL.so
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link
                        href="#sbl"
                        className="text-sm font-semibold text-slate-600 hover:text-blue-950 transition-colors"
                    >
                        Network
                    </Link>
                    <Link
                        href="#calculator"
                        className="text-sm font-semibold text-slate-600 hover:text-blue-950 transition-colors"
                    >
                        Earnings
                    </Link>
                    <Link
                        href="#benefits"
                        className="text-sm font-semibold text-slate-600 hover:text-blue-950 transition-colors"
                    >
                        Academy
                    </Link>
                    <Link
                        href="#safety"
                        className="text-sm font-semibold text-slate-600 hover:text-blue-950 transition-colors"
                    >
                        Security
                    </Link>
                    <button className="px-6 py-2.5 bg-blue-900 hover:bg-blue-950 text-white rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-blue-900/20">
                        Apply Now &rarr;
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-blue-950"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-slate-100 py-6 px-6 flex flex-col space-y-4">
                    <Link
                        href="#sbl"
                        className="text-lg font-bold text-slate-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Network
                    </Link>
                    <Link
                        href="#calculator"
                        className="text-lg font-bold text-slate-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Earnings
                    </Link>
                    <Link
                        href="#benefits"
                        className="text-lg font-bold text-slate-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Academy
                    </Link>
                    <Link
                        href="#safety"
                        className="text-lg font-bold text-slate-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Security
                    </Link>
                    <button className="w-full py-4 bg-blue-900 text-white rounded-xl font-bold">
                        Apply Now &rarr;
                    </button>
                </div>
            )}
        </nav>
    );
}
