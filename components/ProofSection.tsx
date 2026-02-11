"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TrendingUp, Users } from "lucide-react";

export default function ProofSection() {
    return (
        <section id="proof" className="py-24 px-6 bg-slate-50/50 relative">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
                        Real Results,{" "}
                        <span className="text-indigo-600">Real Growth.</span>
                    </h2>
                    <p className="text-slate-500 text-base max-w-2xl mx-auto">
                        Don&apos;t just take our word for it. Here are real LinkedIn analytics showing the organic
                        reach and connection growth our Experts experience.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden">
                            <div className="relative w-full">
                                <Image
                                    src="/proof-reach.png.png"
                                    alt="LinkedIn Organic Reach Analytics"
                                    width={800}
                                    height={600}
                                    className="w-full h-auto"
                                />
                            </div>
                            <div className="p-7">
                                <div className="flex items-center space-x-2 mb-2">
                                    <TrendingUp className="text-indigo-600" size={16} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">Organic Reach</span>
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-1">Organic Reach Growth</h3>
                                <p className="text-slate-600 text-sm font-medium">
                                    Massive improvement in post impressions and profile views through SBL&apos;s network effect.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden">
                            <div className="relative w-full">
                                <Image
                                    src="/proof-connections.png.png"
                                    alt="LinkedIn Connections Growth"
                                    width={800}
                                    height={600}
                                    className="w-full h-auto"
                                />
                            </div>
                            <div className="p-7">
                                <div className="flex items-center space-x-2 mb-2">
                                    <Users className="text-indigo-600" size={16} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">Network Growth</span>
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-1">Profile Connections Improvement</h3>
                                <p className="text-slate-600 text-sm font-medium">
                                    Exponential growth in high-quality professional connections — CEOs, CXOs, and Founders.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                    className="mt-12 flex justify-center"
                >
                    <div className="inline-flex items-center space-x-2 px-5 py-3 bg-white border border-slate-200/60 rounded-full text-slate-600 text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                        <span>Results from Purvik Sharma&apos;s own LinkedIn analytics</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
