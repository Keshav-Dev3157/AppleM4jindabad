"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatIsSBL from "@/components/WhatIsSBL";
import ExpertProgram from "@/components/ExpertProgram";
import ProofSection from "@/components/ProofSection";
import AccountSafety from "@/components/AccountSafety";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const sections = document.querySelectorAll("section");

    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, []);

  return (
    <main className="relative min-h-screen bg-white text-slate-900 selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <WhatIsSBL />
      <ExpertProgram />
      <ProofSection />
      <AccountSafety />
      <FinalCTA />
      <Footer />
    </main>
  );
}
