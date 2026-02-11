"use client";

import React from "react";
import { motion } from "framer-motion";
import WhatsAppCTA from "./WhatsAppCTA";

export default function FinalCTA() {
    return (
        <section className="min-h-screen flex items-center justify-center py-24 px-6 relative overflow-hidden bg-white">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto glass-card p-16 md:p-28 text-center relative overflow-hidden flex flex-col items-center shadow-[0_32px_120px_-15px_rgba(0,0,0,0.08)] border-slate-100"
                >
                    {/* Decorative glows */}
                    <div className="absolute top-0 left-0 w-96 h-96 bg-blue-50/50 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-50/50 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

                    <h2 className="text-6xl md:text-9xl font-black mb-12 leading-[1] tracking-tighter max-w-4xl text-blue-950 italic">
                        Build Your Legacy. <br /> Join the <span className="text-cyan-500">Elite.</span>
                    </h2>

                    <p className="text-slate-500 text-lg md:text-3xl mb-16 max-w-3xl leading-relaxed font-semibold cursor-default">
                        Don&apos;t just update your profile. Upgrade your life. Connect with your
                        Ambassador now to secure your spot in the global SBL Expert network.
                    </p>

                    <div className="scale-125 transform mb-20">
                        <WhatsAppCTA />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">
                        <span className="flex items-center space-x-2"><span className="text-cyan-500">✓</span> <span>No Sign-up Fees</span></span>
                        <span className="hidden sm:block text-slate-200">/</span>
                        <span className="flex items-center space-x-2"><span className="text-cyan-500">✓</span> <span>Enterprise Security</span></span>
                        <span className="hidden sm:block text-slate-200">/</span>
                        <span className="flex items-center space-x-2"><span className="text-cyan-500">✓</span> <span>Direct Ambassador Intro</span></span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
