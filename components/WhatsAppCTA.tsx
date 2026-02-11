"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";

function WhatsAppCTAContent() {
    const searchParams = useSearchParams();
    const ambassadorName = searchParams.get("ambassador") || "Keshav";

    // Hypothetical ambassador data mapping
    const ambassadorWhatsAppMap: Record<string, string> = {
        "Keshav": "917058444400", // Example number
        "Sunil": "910000000000",
    };

    const phoneNumber = ambassadorWhatsAppMap[ambassadorName] || "917058444400";
    const message = encodeURIComponent(`Hi ${ambassadorName}, I'm interested in joining SBL as an Expert!`);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-[#25D366]/30 group"
        >
            <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
            <span>Chat with {ambassadorName}</span>
        </a>
    );
}

export default function WhatsAppCTA() {
    return (
        <Suspense fallback={<div className="h-16 w-48 bg-white/5 animate-pulse rounded-full" />}>
            <WhatsAppCTAContent />
        </Suspense>
    );
}
