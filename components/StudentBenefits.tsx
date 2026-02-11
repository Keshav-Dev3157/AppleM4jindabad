"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Users } from "lucide-react";

const benefits = [
    {
        title: "Career Acceleration",
        description: "Get direct access to mentorship and opportunities within an elite circle of decision-makers.",
        icon: <Briefcase className="text-emerald-400" size={24} />,
    },
    {
        title: "High-Caliber Network",
        description: "Build relationships with CEOs and industry leaders that would take years to reach elsewhere.",
        icon: <Users className="text-blue-400" size={24} />,
    },
    {
        title: "Practical Mastery",
        description: "Learn high-income skills through real-world execution side-by-side with global experts.",
        icon: <GraduationCap className="text-purple-400" size={24} />,
    },
];

export default function StudentBenefits() {
    return (
        <section id="benefits" className="min-h-screen flex items-center justify-center py-24 px-6 relative bg-white">
            <div className="container mx-auto">
                <div className="max-w-5xl mx-auto text-center mb-24">
                    <div className="inline-flex items-center space-x-2 text-cyan-500 font-extrabold uppercase tracking-widest text-[10px] mb-6 bg-cyan-50 px-3 py-1 rounded-full">
                        <span>Why SBL?</span>
                    </div>
                    <h2 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter leading-tight text-blue-950 italic">
                        The SBL <span className="text-cyan-500 underline underline-offset-8 decoration-cyan-100">Advantage.</span>
                    </h2>
                    <p className="text-slate-500 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed font-semibold">
                        Joining SBL isn&apos;t just about participation—it&apos;s about building
                        exponential digital authority with the world&apos;s top experts.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card p-12 text-center flex flex-col items-center group hover:bg-slate-50 transition-all border-slate-100"
                        >
                            <div className="w-20 h-20 rounded-2xl bg-slate-50 flex items-center justify-center mb-10 border border-slate-100 group-hover:scale-110 transition-all">
                                {benefit.icon}
                            </div>
                            <h3 className="text-2xl font-black mb-6 text-blue-950">{benefit.title}</h3>
                            <p className="text-slate-500 leading-relaxed text-base font-medium">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
