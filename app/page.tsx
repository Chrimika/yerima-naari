import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About, Community, Ebooks, Faq, Mission, ThemesBand, Trainings } from "@/components/sections";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ThemesBand />
        <Mission />
        <About />
        <Ebooks />
        <Trainings />
        <Community />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
