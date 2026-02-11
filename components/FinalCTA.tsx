"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CheckCheck, Send, Phone, Video, MoreVertical } from "lucide-react";

const WHATSAPP_URL = `https://wa.me/917734984176?text=${encodeURIComponent("I want to be an Expert !!")}`;

const messages = [
    {
        id: 1,
        type: "sent" as const,
        text: "I want to be an Expert!! 🚀",
        time: "11:42 PM",
        status: "read" as const,
    },
    {
        id: 2,
        type: "received" as const,
        text: "Hey! Welcome to SBL 🎉",
        time: "11:42 PM",
    },
    {
        id: 3,
        type: "received" as const,
        text: "Let me get you started right away. Here's what you'll get in the next 24 hours:",
        time: "11:42 PM",
    },
    {
        id: 4,
        type: "received" as const,
        text: "✅ LinkedIn Premium activated\n✅ 50+ CEO-level connections queued\n✅ Access to 20,000+ courses\n✅ Your first stipend info",
        time: "11:43 PM",
    },
    {
        id: 5,
        type: "received" as const,
        text: "What's your LinkedIn profile URL? I'll start the setup 🔧",
        time: "11:43 PM",
    },
];

function TypingIndicator() {
    return (
        <div className="flex items-center space-x-1 px-4 py-3 bg-white rounded-2xl rounded-tl-md w-fit shadow-sm border border-slate-100">
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-slate-400"
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
            ))}
        </div>
    );
}

export default function FinalCTA() {
    const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
    const [showTyping, setShowTyping] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);

    const startAnimation = () => {
        if (hasStarted) return;
        setHasStarted(true);

        // Show first message (sent) immediately
        setVisibleMessages([1]);

        // Then show typing + received messages with delays
        let delay = 800;
        for (let i = 1; i < messages.length; i++) {
            const msgId = messages[i].id;
            // Show typing before each received message
            setTimeout(() => setShowTyping(true), delay);
            delay += 1000;
            setTimeout(() => {
                setShowTyping(false);
                setVisibleMessages((prev) => [...prev, msgId]);
            }, delay);
            delay += 400;
        }
    };

    return (
        <section className="py-24 px-6 relative bg-white">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-14">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-slate-900">
                        One Message Away From{" "}
                        <span className="text-indigo-600">Changing Everything.</span>
                    </h2>
                    <p className="text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">
                        This is exactly what happens when you message us. No forms, no waiting — just a real conversation that starts your journey.
                    </p>
                </div>

                <div className="max-w-md mx-auto">
                    {/* WhatsApp Phone Frame */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        onViewportEnter={startAnimation}
                        className="rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200/60 border border-slate-200/80"
                    >
                        {/* WhatsApp Header */}
                        <div className="bg-[#075E54] px-4 pt-3 pb-3">
                            {/* Status bar */}
                            <div className="flex items-center justify-between text-white/70 text-[10px] mb-3 px-1">
                                <span className="font-medium">11:42 PM</span>
                                <div className="flex items-center space-x-1">
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18L12 21z" /></svg>
                                    <span>●●●●</span>
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" /></svg>
                                </div>
                            </div>
                            {/* Contact header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                                        PS
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold text-sm">Purvik Sharma</h4>
                                        <p className="text-green-300 text-[11px]">online</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4 text-white/80">
                                    <Video size={18} />
                                    <Phone size={16} />
                                    <MoreVertical size={18} />
                                </div>
                            </div>
                        </div>

                        {/* Chat Area */}
                        <div
                            className="min-h-[380px] p-4 space-y-2 relative"
                            style={{
                                backgroundColor: "#ECE5DD",
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c8c0b5' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                            }}
                        >
                            {/* Date chip */}
                            <div className="flex justify-center mb-3">
                                <span className="px-3 py-1 bg-white/80 rounded-lg text-[10px] text-slate-500 font-medium shadow-sm">
                                    TODAY
                                </span>
                            </div>

                            <AnimatePresence>
                                {messages.map((msg) =>
                                    visibleMessages.includes(msg.id) ? (
                                        <motion.div
                                            key={msg.id}
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            transition={{ duration: 0.3, ease: "easeOut" }}
                                            className={`flex ${msg.type === "sent" ? "justify-end" : "justify-start"}`}
                                        >
                                            <div
                                                className={`max-w-[80%] px-3 py-2 shadow-sm relative ${msg.type === "sent"
                                                        ? "bg-[#DCF8C6] rounded-2xl rounded-tr-md"
                                                        : "bg-white rounded-2xl rounded-tl-md"
                                                    }`}
                                            >
                                                <p className="text-[13px] text-slate-800 leading-relaxed whitespace-pre-line">
                                                    {msg.text}
                                                </p>
                                                <div className={`flex items-center justify-end space-x-1 mt-1 ${msg.type === "sent" ? "" : ""}`}>
                                                    <span className="text-[10px] text-slate-400">{msg.time}</span>
                                                    {msg.type === "sent" && (
                                                        <CheckCheck size={14} className={msg.status === "read" ? "text-blue-500" : "text-slate-400"} />
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ) : null
                                )}
                            </AnimatePresence>

                            {showTyping && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex justify-start"
                                >
                                    <TypingIndicator />
                                </motion.div>
                            )}
                        </div>

                        {/* WhatsApp Input Bar — This IS the CTA */}
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block"
                        >
                            <div className="bg-[#F0F0F0] px-3 py-2.5 flex items-center space-x-2 cursor-pointer group transition-all hover:bg-[#E8E8E8]">
                                <div className="flex-1 bg-white rounded-full px-4 py-2.5 flex items-center justify-between border border-slate-200/60 group-hover:border-indigo-300 transition-colors">
                                    <span className="text-sm text-slate-400 group-hover:text-slate-600 transition-colors">
                                        Type &quot;I want to be an Expert&quot;...
                                    </span>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-[#075E54] flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                                    <Send size={18} className="text-white ml-0.5" />
                                </div>
                            </div>
                        </a>
                    </motion.div>

                    {/* Below the phone */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        viewport={{ once: true }}
                        className="text-center mt-8 space-y-3"
                    >
                        <p className="text-xs text-slate-400">
                            Tap the message bar to open WhatsApp — it takes 5 seconds.
                        </p>
                        <div className="flex items-center justify-center space-x-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                            <span className="flex items-center space-x-1.5"><span className="text-indigo-600">✓</span> <span>No Fees</span></span>
                            <span className="text-slate-200">·</span>
                            <span className="flex items-center space-x-1.5"><span className="text-indigo-600">✓</span> <span>Instant Reply</span></span>
                            <span className="text-slate-200">·</span>
                            <span className="flex items-center space-x-1.5"><span className="text-indigo-600">✓</span> <span>Real Human</span></span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
