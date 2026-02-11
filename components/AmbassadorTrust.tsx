"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Globe } from "lucide-react";

function AmbassadorTrustContent() {
    const searchParams = useSearchParams();
    const ambassadorName = searchParams.get("ambassador") || "Keshav";

    return (
        <section id="trust" className="py-24 px-6 relative bg-slate-50">
            <div className="container mx-auto">
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center space-x-2 text-cyan-500 font-extrabold uppercase tracking-widest text-[10px] mb-8 bg-white px-4 py-2 rounded-full border border-slate-100 shadow-sm"
                        >
                            <ShieldCheck size={14} />
                            <span>Why I invited you</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-tight text-blue-950 italic"
                        >
                            Building with <br />
                            <span className="text-cyan-500 underline underline-offset-8 decoration-cyan-100 italic">Authority.</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-slate-500 text-lg md:text-2xl max-w-xl mb-12 leading-relaxed font-semibold italic"
                        >
                            &quot;I&apos;ve helped top-tier experts scale their digital authority.
                            SBL isn&apos;t just another tool—it&apos;s a social verification layer
                            for the world&apos;s most ambitious leaders.&quot;
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center space-x-6"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-blue-900 flex items-center justify-center shadow-lg shadow-blue-900/20">
                                <span className="text-white font-black text-xl italic">{ambassadorName[0]}</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-black text-blue-950">{ambassadorName}</h4>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Global Ambassador, SBL</p>
                            </div>
                        </motion.div>
                    </div>

                    <div className="space-y-8">
                        <div className="glass-card p-10 group hover:bg-white transition-all border-slate-200">
                            <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Zap className="text-cyan-500" size={24} />
                            </div>
                            <h3 className="text-2xl font-black mb-4 text-blue-950">The SBL Philosophy</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">
                                We believe in human capital as the ultimate asset. Our platform verifies
                                and amplifies your authority while you sleep.
                            </p>
                        </div>

                        <div className="glass-card p-10 group hover:bg-white transition-all border-slate-200">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Globe className="text-blue-900" size={24} />
                            </div>
                            <h3 className="text-2xl font-black mb-4 text-blue-950">Personal Endorsement</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">
                                You weren&apos;t found by an algorithm. You were hand-picked based on your
                                trajectory and professional signal.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function AmbassadorTrust() {
    return (
        <Suspense fallback={<div className="h-96" />}>
            <AmbassadorTrustContent />
        </Suspense>
    );
}
