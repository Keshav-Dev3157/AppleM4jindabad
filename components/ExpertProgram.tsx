"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Award, BookOpen, Users, Rocket, Cherry, ArrowRight } from "lucide-react";

const benefits = [
    {
        title: "Elite Global Network",
        description: "We curate and add CEO, CXO, and Founder-level connections to your profile. By the time you graduate, you'll be a DM away from the people who do the hiring.",
        icon: <Globe className="text-indigo-600" size={22} />,
    },
    {
        title: "LinkedIn Premium & All Its Perks",
        description: "Get the \"Gold Badge\" of credibility, 15+ InMail credits per month, and the ability to see exactly who is viewing your profile—tools that cost thousands, free for Experts.",
        icon: <Award className="text-amber-500" size={22} />,
    },
    {
        title: "Unlimited LinkedIn Learning",
        description: "Full access to 20,000+ professional courses. Python, Digital Marketing, Financial Modeling—the world's best instructors at your fingertips for zero cost.",
        icon: <BookOpen className="text-indigo-500" size={22} />,
    },
    {
        title: "The SBL Insider Community",
        description: "Join a vibrant, high-energy community of ambitious students and professionals. Share ideas, find mentors, and collaborate on projects that matter.",
        icon: <Users className="text-indigo-600" size={22} />,
    },
    {
        title: "A Clear Path to Leadership",
        description: "Top-performing Experts move up the SBL ladder to become Ambassadors or even join Core Project Teams, gaining real-world startup experience.",
        icon: <Rocket className="text-rose-500" size={22} />,
    },
];

const progressionSteps = [
    { level: "01", title: "Expert", description: "Onboard your profile, get LinkedIn Premium, and start building your elite network." },
    { level: "02", title: "Senior Expert", description: "Successfully maintain a high-authority profile for 3+ months." },
    { level: "03", title: "Ambassador", description: "Start bringing in new Experts and manage a growing team of professionals." },
    { level: "04", title: "SBL Core Team", description: "Join us for high-level operations and project management roles." },
];

export default function ExpertProgram() {
    return (
        <section id="benefits" className="py-24 px-6 relative bg-white">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-slate-900">
                        Why Become an{" "}
                        <span className="text-indigo-600">Expert?</span>
                    </h2>
                    <p className="text-slate-500 text-base max-w-2xl mx-auto">
                        When you join SBL as an Expert, you enter a high-growth ecosystem designed to put you years ahead of your peers.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.08, duration: 0.4 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-7 border border-slate-200/60 hover:border-slate-300/60 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                {benefit.icon}
                            </div>
                            <h3 className="text-sm font-bold mb-2 text-slate-900">{benefit.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm font-medium">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.4 }}
                        viewport={{ once: true }}
                        className="bg-indigo-50/50 rounded-2xl p-7 border border-indigo-200/60 group"
                    >
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                            <Cherry className="text-indigo-600" size={22} />
                        </div>
                        <h3 className="text-sm font-bold mb-1 text-slate-900">The Cherry on Top</h3>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-2">Monthly Stipend</p>
                        <p className="text-slate-600 leading-relaxed text-sm font-medium">
                            You get the prestige, the elite network, the Premium tools, and the career headstart—and we pay you <span className="font-bold text-slate-900">$5–10/month</span> to have them.
                        </p>
                    </motion.div>
                </div>

                <div>
                    <div className="text-center mb-12">
                        <h3 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">
                            Your Growth <span className="text-indigo-600">Ladder</span>
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {progressionSteps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.4 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl p-6 border border-slate-200/60 hover:border-slate-300/60 transition-all relative group"
                            >
                                <span className="text-4xl font-black text-slate-100 absolute top-4 right-4">{step.level}</span>
                                <div className="relative z-10">
                                    <h4 className="text-sm font-bold mb-2 text-slate-900">{step.title}</h4>
                                    <p className="text-xs leading-relaxed text-slate-500">{step.description}</p>
                                </div>
                                {index < progressionSteps.length - 1 && (
                                    <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                                        <ArrowRight className="text-slate-300" size={16} />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
