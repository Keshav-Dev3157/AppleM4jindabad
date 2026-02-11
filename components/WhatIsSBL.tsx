"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Users, DollarSign, Zap } from "lucide-react";

const features = [
    {
        title: "What we do",
        description: "SBL transforms your LinkedIn into a professional growth engine — premium profile, elite connections, and real visibility.",
        icon: <Cpu className="text-indigo-600" size={22} />,
    },
    {
        title: "Who delivers",
        description: "Built by Second Brain Labs — a team of engineers and growth hackers backed by real LinkedIn automation technology.",
        icon: <Users className="text-slate-700" size={22} />,
    },
    {
        title: "How you earn",
        description: "Receive a fixed monthly stipend for maintaining an active, healthy profile in the ecosystem.",
        icon: <DollarSign className="text-indigo-600" size={22} />,
    },
    {
        title: "AI-powered promotions",
        description: "Our AI handles outreach, profile optimization, and engagement — so your network grows while you sleep.",
        icon: <Zap className="text-amber-500" size={22} />,
    },
];

export default function WhatIsSBL() {
    return (
        <section id="sbl" className="py-24 px-6 relative bg-slate-50/50">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-slate-900">
                        What is <span className="text-indigo-600">SBL?</span>
                    </h2>
                    <p className="text-slate-500 text-base max-w-xl mx-auto">
                        Everything you need to know about the platform powering your growth.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-7 border border-slate-200/60 hover:border-slate-300/60 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-sm font-bold mb-2 text-slate-900">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm font-medium">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
