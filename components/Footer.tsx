"use client";

import React from "react";
import Link from "next/link";
import { Linkedin, Twitter, Instagram, Mail } from "lucide-react";
import WhatsAppCTA from "./WhatsAppCTA";

export default function Footer() {
    return (
        <footer className="py-20 px-6 border-t border-slate-100 bg-white">
            <div className="container mx-auto max-w-5xl">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
                    <div className="max-w-sm">
                        <Link href="/" className="flex items-center space-x-2 mb-6">
                            <span className="text-lg font-black tracking-tight text-slate-900">
                                SBL Experts
                            </span>
                        </Link>
                        <p className="text-slate-500 text-sm leading-relaxed mb-6">
                            The SBL Expert Program — build your CEO-level network, earn a stipend,
                            and supercharge your career while still in college.
                        </p>
                        <div className="flex items-center space-x-3">
                            <a href="#" className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-900 transition-all border border-slate-200/60">
                                <Linkedin size={16} />
                            </a>
                            <a href="#" className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-900 transition-all border border-slate-200/60">
                                <Twitter size={16} />
                            </a>
                            <a href="#" className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-900 transition-all border border-slate-200/60">
                                <Instagram size={16} />
                            </a>
                            <a href="#" className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-900 transition-all border border-slate-200/60">
                                <Mail size={16} />
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-12">
                        <div>
                            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-[10px]">Explore</h4>
                            <ul className="space-y-4">
                                <li><Link href="#sbl" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">What is SBL</Link></li>
                                <li><Link href="#benefits" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Benefits</Link></li>
                                <li><Link href="#proof" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Proof</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-[10px]">Trust</h4>
                            <ul className="space-y-4">
                                <li><Link href="#safety" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Safety</Link></li>
                                <li><Link href="#" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Privacy</Link></li>
                                <li><Link href="#" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Terms</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="bg-indigo-50/50 rounded-2xl border border-indigo-200/60 p-7">
                        <h4 className="text-base font-black text-slate-900 mb-2">Ready to Start?</h4>
                        <p className="text-slate-500 text-sm mb-5">Apply now to join the SBL Expert Program.</p>
                        <WhatsAppCTA />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-100 gap-4">
                    <p className="text-xs text-slate-400" suppressHydrationWarning>
                        &copy; {new Date().getFullYear()} SBL Expert Program. Purvik Sharma.
                    </p>
                    <div className="flex items-center space-x-6">
                        <Link href="#" className="text-[10px] font-medium uppercase tracking-widest text-slate-400 hover:text-slate-900">Privacy Policy</Link>
                        <Link href="#" className="text-[10px] font-medium uppercase tracking-widest text-slate-400 hover:text-slate-900">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
