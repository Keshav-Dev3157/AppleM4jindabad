"use client";

import React from "react";
import Link from "next/link";
import { Linkedin, Twitter, Instagram, Mail } from "lucide-react";
import WhatsAppCTA from "./WhatsAppCTA";

export default function Footer() {
    return (
        <footer className="py-24 px-6 border-t border-slate-100 bg-white">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
                    <div className="max-w-sm">
                        <Link href="/" className="flex items-center space-x-2 mb-8">
                            <span className="text-2xl font-black tracking-tighter text-blue-950">
                                SBL.so
                            </span>
                        </Link>
                        <p className="text-slate-500 text-base leading-relaxed mb-8 font-medium">
                            The world&apos;s first social verification layer for high-authority professionals.
                            Build your legacy, earn your worth.
                        </p>
                        <div className="flex items-center space-x-6">
                            <a href="#" className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:text-blue-900 transition-all border border-slate-100">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:text-blue-900 transition-all border border-slate-100">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:text-blue-900 transition-all border border-slate-100">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:text-blue-900 transition-all border border-slate-100">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-16">
                        <div>
                            <h4 className="font-black text-blue-950 mb-8 uppercase tracking-widest text-[10px]">Platform</h4>
                            <ul className="space-y-5">
                                <li><Link href="#sbl" className="text-sm text-slate-500 font-bold hover:text-blue-900 transition-colors">Network</Link></li>
                                <li><Link href="#calculator" className="text-sm text-slate-500 font-bold hover:text-blue-900 transition-colors">Earnings</Link></li>
                                <li><Link href="#benefits" className="text-sm text-slate-500 font-bold hover:text-blue-900 transition-colors">Academy</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-black text-blue-950 mb-8 uppercase tracking-widest text-[10px]">Support</h4>
                            <ul className="space-y-5">
                                <li><Link href="#" className="text-sm text-slate-500 font-bold hover:text-blue-900 transition-colors">Privacy</Link></li>
                                <li><Link href="#" className="text-sm text-slate-500 font-bold hover:text-blue-900 transition-colors">Terms</Link></li>
                                <li><Link href="#" className="text-sm text-slate-500 font-bold hover:text-blue-900 transition-colors">Security</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="glass-card p-10 bg-blue-50/30 border-blue-100">
                        <h4 className="text-2xl font-black text-blue-950 mb-4 italic">Ready to Start?</h4>
                        <p className="text-slate-500 text-sm mb-8 font-medium">Connect with your ambassador to begin your onboarding.</p>
                        <WhatsAppCTA />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-slate-100 gap-6">
                    <p className="text-xs text-slate-400 font-bold">
                        © {new Date().getFullYear()} SBL Execution OS. Build with Authority.
                    </p>
                    <div className="flex items-center space-x-8">
                        <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-900">Privacy Policy</Link>
                        <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-900">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
