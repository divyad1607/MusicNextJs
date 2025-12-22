import HeroSection from "@/components/HeroSection";
import { Main } from "next/document"
import { Mozilla_Headline } from "next/font/google"


export default function Home() {
  return (
    <main className="min-h-screen bg-black antialiased bg-grid-white/[0.02]">
    <HeroSection />
    </main>
  );
}
