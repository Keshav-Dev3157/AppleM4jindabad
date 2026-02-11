# Ambassador Landing Page: Product Specification & Design Prompt

This document provides a comprehensive blueprint for creating a premium, conversion-optimized landing page for SBL Ambassadors. The goal is to allow Ambassadors to present a personalized invitation to potential Experts.

---

## 🎨 Design Language (The "SBL" Aesthetic)

To ensure consistency with the SBL ecosystem, the design must follow these principles:

1.  **Glassmorphism**: Use semi-transparent backgrounds (`backdrop-blur-md`) for cards and navigation.
2.  **Typography**: Modern sans-serif (Inter, Outfit, or Roboto). Heavy font weights for headings, light and tracking-spaced for labels.
3.  **Color Palette**:
    *   **Primary**: Deep Indigo/Navy (#0F172A)
    *   **Accent**: Electric Blue/Vibrant Indigo (#4F46E5) or specialized accent for Ambassadors (e.g., Emerald/Gold for "Prestige").
    *   **Background**: Soft gray gradients or dark-mode "Glass" surfaces.
4.  **Animations**: 
    *   GSAP for smooth scroll-triggered entry.
    *   Framer Motion for hover states and layout transitions.
    *   Subtle micro-interactions (magnetic buttons, glow effects).

---

## 🏗️ Structure & Sections

### 1. Hero: Personalized Presentation
*   **Visual**: A high-impact split section or centered glass card.
*   **Content**: "A Personal Invitation from [Ambassador Name]".
*   **Headline**: "Unlock Your LinkedIn Worth: Join SBL as a Certified Expert."
*   **Subtext**: "Leverage your professional authority to build a global CEO network and earn monthly stipends while you sleep."

### 2. The Relationship (Ambassador Trust)
*   **Context**: Why this Ambassador is inviting the user.
*   **Proof**: "I've helped [X] experts scale their reach and income."
*   **Philosophy**: Short, punchy statement on the power of the SBL Network.

### 3. The Expert Program Teaser (3-State System)
Use the established 3-state card logic:
*   **Warmup Path**: For profiles needing authority building.
*   **Passive Expert**: Immediate $20/month + CEO connection growth.
*   **Active Expert**: Advanced path for high-authority leaders ($50/month+).

### 4. Earnings Calculator (Interactive)
*   Integrate a simplified version of the GSAP-powered calculator.
*   Let potential experts see their projected income based on their current connection count and profile strength.

### 5. Seamless Onboarding Flow (The Loop)
*   Visualize the step-by-step process: 
    *   `Step 1`: One-click LinkedIn Login.
    *   `Step 2`: AI Profile Audit (ERS Score).
    *   `Step 3`: Journey Selection.
    *   `Step 4`: Activation.

### 6. Social Proof & Global Network
*   "Join 5,000+ Experts in 40+ Countries."
*   Dynamic "recent activation" toast notifications.

---

## 🚀 Technical Requirements for the New Project

*   **Framework**: Next.js 15+ (App Router).
*   **Styling**: Vanilla CSS or Tailwind (user preference), but specifically using the SBL Design System tokens.
*   **Animation**: `framer-motion` for UI components, `gsap` for landing scroll logic.
*   **Icons**: `lucide-react`.

---

## 📝 Personalized Brainstorming Notes

*   **The "Secret Sauce"**: The page shouldn't just feel like a corporate site; it should feel like a *gift* or a *recommendation* from the Ambassador. 
*   **Dynamic Customization**: The page should ideally accept a URL parameter `?ambassador=name` to dynamically populate the profile photo, name, and personal quote section.
*   **Visual Hook**: A "Matrix" style glass background that symbolizes the CEO network building in the background.

---

> [!TIP]
> **To start this project with Antigravity**:
> Feed this entire [.md](file:///Users/keshavsunilpawar/SBLecoPhaseOne/sbl-prototype/README.md) file into a new chat and say: *"Build this Ambassador Landing Page exactly following this spec and the SBL premium design style."*
