"use client";

import React from "react";
import { motion } from "framer-motion";
import { Network, Cpu, Users2 } from "lucide-react";

const features = [
    {
        title: "The OS for Experts",
        description: "SBL is the Execution Operating System that turns your professional reputation into a scalable asset.",
        icon: <Cpu className="text-accent" size={24} />,
    },
    {
        title: "Built on Trust",
        description: "Every member is verified for authority, creating a high-signal environment for CEOs and Leaders.",
        icon: <Network className="text-blue-400" size={24} />,
    },
    {
        title: "Global Synergy",
        description: "Connect with the world's most ambitious experts to co-create, collaborate, and scale together.",
        icon: <Users2 className="text-indigo-400" size={24} />,
    },
];

export default function WhatIsSBL() {
    return (
        <section id="sbl" className="min-h-screen flex items-center justify-center py-24 px-6 relative bg-white">
            <div className="container mx-auto">
                <div className="text-center mb-24">
                    <div className="inline-flex items-center space-x-2 text-cyan-500 font-extrabold uppercase tracking-widest text-[10px] mb-6 bg-cyan-50 px-3 py-1 rounded-full">
                        <span>The SBL Engine</span>
                    </div>
                    <h2 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter leading-tight text-blue-950 italic">
                        How we activate your
                        <br />
                        <span className="text-cyan-500">growth.</span>
                    </h2>
                    <p className="text-slate-500 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed font-semibold">
                        Our AI engine identifies and connects with target CEOs,
                        driving growth that manual efforts can&apos;t touch.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto grid md:grid-cols-1 gap-10">
                    {/* Featured card from screenshot 2 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass-card p-16 md:p-24 text-center flex flex-col items-center group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-50/50 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />

                        <div className="w-24 h-24 rounded-3xl bg-cyan-50 flex items-center justify-center mb-12 shadow-inner group-hover:scale-110 transition-transform">
                            <Cpu className="text-cyan-500" size={48} />
                        </div>
                        <h3 className="text-5xl font-black mb-8 text-blue-950">12% Weekly Growth</h3>
                        <p className="text-slate-500 leading-relaxed text-xl max-w-xl font-medium mb-12">
                            Our AI engine identifies and connects with target
                            CEOs, driving growth that manual efforts can&apos;t touch.
                        </p>

                        <div className="w-full pt-10 border-t border-slate-50 flex justify-between items-center text-xs font-black uppercase tracking-widest">
                            <span className="text-slate-400">Target Metric</span>
                            <span className="text-cyan-500">2.4K+ Connections/Year</span>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-20 flex justify-center">
                    <div className="inline-flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 bg-slate-50 px-6 py-3 rounded-full border border-slate-100">
                        <span className="animate-bounce">🪁</span>
                        <span>Keep scrolling to explore engine features</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
