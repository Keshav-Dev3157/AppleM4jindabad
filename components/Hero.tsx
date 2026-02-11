"use client";

import React from "react";
import { motion } from "framer-motion";
import WhatsAppCTA from "./WhatsAppCTA";

const WHATSAPP_URL = `https://wa.me/917734984176?text=${encodeURIComponent("I want to be an Expert !!")}`;

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden bg-white">
            <div className="container mx-auto text-center relative z-10 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center space-x-3 px-5 py-2 bg-indigo-50 rounded-full mb-10 border border-indigo-100"
                >
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                    <span className="text-sm font-medium text-slate-600">
                        SBL Expert Program — <span className="font-semibold text-slate-900">Purvik Sharma</span>
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-[80px] font-bold mb-6 tracking-tight leading-[1.05] text-slate-900"
                >
                    Your Career,{" "}
                    <span className="text-indigo-600">Supercharged.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-sm text-slate-600 mb-8 font-bold underline decoration-slate-300 underline-offset-4"
                >
                    (Join the Expert Network That Builds Your Future)
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-base md:text-lg text-slate-500 mb-14 max-w-2xl mx-auto leading-relaxed font-semibold"
                >
                    Get LinkedIn Premium for free, access 20,000+ courses, build a CEO-level network, and earn a monthly stipend — all while still in college.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
                >
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold transition-all shadow-sm hover:shadow-md"
                    >
                        Get Started Free →
                    </a>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-xs text-slate-400 font-medium mb-0"
                >
                    Trusted by Experts Across India
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.0 }}
                    className="mt-28 pt-16 border-t border-slate-100 grid md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto"
                >
                    {[
                        { emoji: "💰", label: "Monthly Stipend", value: "$5–10 / month", desc: "Guaranteed stipend for active Expert profiles." },
                        { emoji: "📚", label: "Free Learning", value: "20,000+ Courses", desc: "Full LinkedIn Learning access — Python, Marketing, Finance & more." },
                        { emoji: "👥", label: "CEO Network", value: "Elite Connections", desc: "CEO, CXO & Founder-level connections added to your profile." },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl p-7 border border-slate-200/60 hover:border-slate-300/60 transition-colors">
                            <div className="flex items-center space-x-2 text-indigo-600 font-bold uppercase tracking-widest text-[10px] mb-3">
                                <span>{stat.emoji}</span>
                                <span>{stat.label}</span>
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-1">{stat.value}</h3>
                            <p className="text-sm text-slate-500">{stat.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Soft background blobs */}
            <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[150px] opacity-20" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-50 rounded-full blur-[120px]" />
        </section>
    );
}
