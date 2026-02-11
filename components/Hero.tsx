"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

function HeroContent() {
    const searchParams = useSearchParams();
    const ambassadorName = searchParams.get("ambassador") || "Keshav";

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden bg-white">
            <div className="container mx-auto relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center space-x-2 mb-8 bg-slate-50 border border-slate-100 px-4 py-2 rounded-full"
                >
                    <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                    <span className="text-sm font-bold text-slate-600">
                        A Personal Invitation from <span className="text-blue-900">{ambassadorName}</span>
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.05] text-blue-950"
                >
                    Turn your profile into a
                    <br />
                    <span className="relative inline-block mt-2">
                        <span className="relative z-10 text-cyan-500">CEO-level machine</span>
                        <div className="absolute bottom-4 left-0 w-full h-4 bg-cyan-100 -z-10" />
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-16 leading-relaxed"
                >
                    Your LinkedIn profile is a dormant professional asset. SBL activates it for you—building
                    you a world-class network while you earn guaranteed passive income.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <button className="w-full sm:w-auto px-10 py-5 bg-blue-900 hover:bg-blue-950 text-white rounded-2xl font-black text-xl transition-all shadow-2xl shadow-blue-900/20 flex items-center justify-center group">
                        Start Building Your Network &rarr;
                    </button>
                    <button className="w-full sm:w-auto px-10 py-5 bg-white text-blue-900 rounded-2xl font-black text-xl transition-all flex items-center justify-center border border-slate-100 hover:bg-slate-50">
                        How it works
                    </button>
                </motion.div>

                {/* Sub-hero proof tags from screenshot 1 */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-32 pt-20 border-t border-slate-50 grid md:grid-cols-3 gap-12 text-left"
                >
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-cyan-500 font-black uppercase tracking-widest text-xs">
                            <span className="p-1 bg-cyan-100 rounded">⚡</span>
                            <span>Passive Income</span>
                        </div>
                        <h3 className="text-3xl font-black text-blue-950">$20 / month</h3>
                        <p className="text-sm text-slate-500 font-medium">Guaranteed stipend for passive state activation.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-cyan-500 font-black uppercase tracking-widest text-xs">
                            <span className="p-1 bg-cyan-100 rounded">👥</span>
                            <span>Network Growth</span>
                        </div>
                        <h3 className="text-3xl font-black text-blue-950">200+ Connections</h3>
                        <p className="text-sm text-slate-500 font-medium">Automated growth with CEOs and CXOs in 90 days.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-cyan-500 font-black uppercase tracking-widest text-xs">
                            <span className="p-1 bg-cyan-100 rounded">🛡️</span>
                            <span>100% Secure</span>
                        </div>
                        <h3 className="text-3xl font-black text-blue-950">Encrypted Vault</h3>
                        <p className="text-sm text-slate-500 font-medium">Your credentials never leave SBL&apos;s secure infrastructure.</p>
                    </div>
                </motion.div>
            </div>

            {/* Background Decorations */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-50/50 rounded-full blur-[150px] -z-10" />
        </section>
    );
}

export default function Hero() {
    return (
        <Suspense fallback={<div className="min-h-screen" />}>
            <HeroContent />
        </Suspense>
    );
}
