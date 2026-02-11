"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, UserCheck } from "lucide-react";

const cxoConnections = [
    { name: "Siddharth P.", role: "CEO, TechFlow", location: "Singapore" },
    { name: "Ananya R.", role: "Founder, GrowthOps", location: "Bangalore" },
    { name: "David L.", role: "CTO, Prism AI", location: "London" },
    { name: "Elena V.", role: "Managing Director", location: "Dubai" },
    { name: "Rahul S.", role: "Operations Head", location: "Mumbai" },
];

function AmbassadorStatsContent() {
    const searchParams = useSearchParams();
    const ambassadorName = searchParams.get("ambassador") || "Keshav";

    return (
        <section id="proof" className="min-h-screen flex items-center justify-center py-32 px-6 bg-blue-900 relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950 to-blue-900 -z-10" />

            <div className="container mx-auto relative z-10">
                <div className="grid md:grid-cols-2 gap-24 items-center">
                    {/* Video Player Placeholder from Screenshot 3 */}
                    <div className="relative group">
                        <div className="aspect-square bg-blue-800/50 rounded-[40px] border border-white/10 overflow-hidden relative flex items-center justify-center shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent" />

                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-blue-900 shadow-2xl z-20"
                            >
                                <svg className="w-10 h-10 fill-current ml-1" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </motion.button>

                            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-cyan-400">Transparency First</p>
                                    <div className="w-32 h-1 bg-white/20 rounded-full">
                                        <div className="w-1/3 h-full bg-cyan-400 rounded-full" />
                                    </div>
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Harish, Co-Founder of SBL</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-12">
                        <h2 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter leading-[1.1] uppercase">
                            &quot;We&apos;re not building a job. We&apos;re building a massive human-capital engine.&quot;
                        </h2>

                        <p className="text-blue-100 text-xl font-medium leading-relaxed max-w-xl">
                            We started SBL because LinkedIn growth is broken. You shouldn&apos;t
                            have to spend 4 hours a day on outreach just to stay relevant.
                            We automate the work, you own the network.
                        </p>

                        <div className="pt-10 border-t border-white/10 grid grid-cols-2 gap-10">
                            <div>
                                <p className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.2em] mb-3">Co-Founder & CEO</p>
                                <h4 className="text-4xl font-black text-white">Harish</h4>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.2em] mb-3">Co-Founder & CTO</p>
                                <h4 className="text-4xl font-black text-white">Keshav</h4>
                            </div>
                        </div>

                        <div className="inline-flex items-center space-x-3 px-6 py-4 bg-blue-950/50 border border-white/10 rounded-2xl text-blue-200 font-bold">
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                            <span>Join 2,400+ experts world-wide.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function AmbassadorStats() {
    return (
        <Suspense fallback={<div className="h-96" />}>
            <AmbassadorStatsContent />
        </Suspense>
    );
}
