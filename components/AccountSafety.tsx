"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Fingerprint, Lock, ShieldCheck } from "lucide-react";

const safetyCards = [
    {
        title: "End-to-End Encryption",
        description: "Your LinkedIn data never touches our servers in plain text. Everything is encrypted via military-grade protocols.",
        icon: <Lock className="text-accent" size={24} />,
    },
    {
        title: "Privacy-Safe Sync",
        description: "We only access minimum required data for verification. We never store passwords or sensitive personal info.",
        icon: <ShieldAlert className="text-blue-400" size={24} />,
    },
    {
        title: "Verified SBL Node",
        description: "Your connection is routed through a certified SBL node, ensuring 100% compliance with platform policies.",
        icon: <Fingerprint className="text-emerald-400" size={24} />,
    },
];

export default function AccountSafety() {
    return (
        <section id="safety" className="min-h-screen flex items-center justify-center py-24 px-6 relative bg-white">
            <div className="container mx-auto">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-50 border border-cyan-100 rounded-full mb-8">
                        <ShieldCheck className="text-cyan-500" size={16} />
                        <span className="text-[10px] font-black text-cyan-600 uppercase tracking-widest">Enterprise Trust Protocol</span>
                    </div>
                    <h2 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter leading-tight text-blue-950 italic">Your Identity is <span className="text-cyan-500 underline underline-offset-8 decoration-cyan-100">Safe.</span></h2>
                    <p className="text-slate-500 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed font-semibold">
                        We prioritize your professional reputation above all. SBL is built with
                        military-grade security to ensure your expert journey is 100% compliant.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {safetyCards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card p-12 relative overflow-hidden group hover:bg-slate-50 transition-all border-slate-100"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                {card.icon}
                            </div>
                            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                                {card.icon}
                            </div>
                            <h3 className="text-2xl font-black mb-4 text-blue-950">{card.title}</h3>
                            <p className="text-slate-500 leading-relaxed text-base font-medium">
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
