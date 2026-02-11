"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Info, DollarSign, Users } from "lucide-react";

export default function EarningsCalculator() {
    const [cxoConnections, setCxoConnections] = useState(1);
    const [displayConnections, setDisplayConnections] = useState(1);

    const connectionRef = useRef(null);

    useEffect(() => {
        if (!connectionRef.current) return;

        gsap.to(connectionRef.current, {
            duration: 0.5,
            innerText: cxoConnections,
            snap: { innerText: 1 },
            onUpdate: function () {
                setDisplayConnections(parseInt(this.targets()[0].innerText));
            }
        });
    }, [cxoConnections]);

    return (
        <section id="calculator" className="min-h-screen flex items-center justify-center py-24 px-6 relative bg-white">
            <div className="container mx-auto">
                <div className="max-w-6xl mx-auto glass-card p-12 md:p-20 relative shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] overflow-hidden border-slate-100">
                    {/* Background decorative glow */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-50/50 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />

                    <div className="grid md:grid-cols-2 gap-20 items-center">
                        <div>
                            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-50 border border-cyan-100 rounded-full mb-8">
                                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                                <span className="text-[10px] font-black text-cyan-600 uppercase tracking-widest">Active Expert Growth Tracking</span>
                            </div>
                            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight text-blue-950 italic">
                                Your <span className="text-cyan-500 underline underline-offset-8 decoration-cyan-100">Expert Identity.</span>
                            </h2>
                            <p className="text-slate-500 text-lg md:text-xl mb-12 leading-relaxed font-semibold">
                                Joining SBL as an Expert isn&apos;t just about the stipend—it&apos;s about building
                                your professional presence alongside the world&apos;s top CXOs.
                            </p>

                            <div className="space-y-12">
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <label className="text-sm font-black text-blue-950 uppercase tracking-widest">CXO Network Growth</label>
                                        <span className="text-3xl font-black text-cyan-500">{cxoConnections.toLocaleString()}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="1"
                                        max="500"
                                        step="1"
                                        value={cxoConnections}
                                        onChange={(e) => setCxoConnections(parseInt(e.target.value))}
                                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                                    />
                                    <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                        <span>Base Tier</span>
                                        <span>Elite Circle</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-[40px] p-12 border border-slate-100 text-center relative overflow-hidden group shadow-inner">
                            <div className="absolute inset-0 bg-cyan-50/20 opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="relative z-10">
                                <div className="w-20 h-20 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-8 ring-1 ring-cyan-200">
                                    <span className="text-3xl font-black text-cyan-600">₹</span>
                                </div>

                                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-3">Guaranteed Monthly Stipend</p>
                                <div className="flex items-center justify-center space-x-2 mb-10">
                                    <span className="text-3xl font-black text-slate-400">INR</span>
                                    <span className="text-7xl md:text-8xl font-black text-blue-950">1,000</span>
                                </div>

                                <div className="mb-10 p-6 bg-white rounded-2xl border border-slate-100 flex items-center space-x-6 shadow-sm">
                                    <div className="w-16 h-16 bg-blue-900 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-900/20">
                                        <Users className="text-white" size={32} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Projected Network</p>
                                        <p className="text-3xl font-black text-blue-950"><span ref={connectionRef}>{displayConnections}</span> Leaders</p>
                                    </div>
                                </div>

                                <div className="p-5 bg-white rounded-2xl border border-slate-100 text-left flex items-start space-x-4">
                                    <Info className="text-cyan-500 shrink-0 mt-1" size={18} />
                                    <p className="text-[10px] text-slate-400 leading-relaxed font-bold uppercase tracking-tight">
                                        Fixed payout for the Expert role. Your exponential gain is the direct network proximity and digital authority built.
                                    </p>
                                </div>

                                <button className="w-full mt-10 py-6 bg-blue-900 hover:bg-blue-950 text-white rounded-2xl font-black text-xl transition-all shadow-2xl shadow-blue-900/10 active:scale-95">
                                    Secure My Expert Identity &rarr;
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
