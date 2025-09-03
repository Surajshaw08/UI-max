import { div } from "motion/react-client";
import Image from "next/image";
import Herosection from "@/components/Herosection";
import Glob from "@/components/Glob";
import { ThreeDMarqueeDemo } from "@/components/ThreeDMarqueeDemo";
import { FocusCardsDemo } from "@/components/FocusCardsDemo";
import { HeroParallaxDemo } from "@/components/HeroParallaxDemo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <Herosection />
      <Glob />
      <ThreeDMarqueeDemo />
      <HeroParallaxDemo/>
      <FocusCardsDemo/>
      <Footer/>
    </main>
  );
}
