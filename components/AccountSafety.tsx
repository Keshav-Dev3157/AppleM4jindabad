"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Server, CheckCircle } from "lucide-react";

const safetyCards = [
    {
        title: "LinkedIn API Compliant",
        description: "We use LinkedIn's official API and operate strictly within their rate limits and usage policies. Your profile is never at risk of flagging or restriction.",
        icon: <ShieldCheck className="text-indigo-600" size={22} />,
    },
    {
        title: "Industry-Standard Providers",
        description: "We use the same trusted automation providers that other major LinkedIn platforms rely on. Nothing custom, nothing experimental — battle-tested infrastructure only.",
        icon: <Server className="text-slate-700" size={22} />,
    },
    {
        title: "100% Policy Compliant",
        description: "Your profile is handled the same way top industry tools operate — fully compliant, fully transparent. We follow the same playbook trusted by thousands of professionals.",
        icon: <CheckCircle className="text-indigo-600" size={22} />,
    },
];

export default function AccountSafety() {
    return (
        <section id="safety" className="py-24 px-6 relative bg-white">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-slate-900">
                        Your Profile is <span className="text-indigo-600">Safe.</span>
                    </h2>
                    <p className="text-slate-500 text-base max-w-2xl mx-auto">
                        We know your LinkedIn profile is your professional identity — and we treat it that way.
                        SBL is built with enterprise-grade security so your expert journey is 100% worry-free.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-slate-50/80 rounded-2xl border border-slate-200/60 p-8 md:p-10 mb-12"
                >
                    <h3 className="text-base font-black text-slate-900 mb-4">
                        🔒 Straight From Our CTO
                    </h3>
                    <div className="space-y-3 text-slate-500 text-sm leading-relaxed">
                        <p>
                            <span className="font-bold text-slate-700">1.</span> We use LinkedIn&apos;s API and operate strictly within their limits. Every action is rate-limited and monitored to ensure your account stays clean.
                        </p>
                        <p>
                            <span className="font-bold text-slate-700">2.</span> We use the same trusted providers that other major platforms use for automation. This is industry-standard infrastructure — nothing experimental, nothing risky.
                        </p>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-5">
                    {safetyCards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-7 border border-slate-200/60 hover:border-slate-300/60 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                {card.icon}
                            </div>
                            <h3 className="text-sm font-bold mb-2 text-slate-900">{card.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm font-medium">
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
