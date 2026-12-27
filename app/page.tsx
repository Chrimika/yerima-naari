import type { Metadata } from "next";
import { About } from "@/components/about";
import { Community } from "@/components/community";
import { Courage } from "@/components/courage";
import { Ebooks } from "@/components/ebooks";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Manifesto } from "@/components/manifesto";
import { Pillars } from "@/components/pillars";
import { Quotes } from "@/components/quotes";
import { Ribbons } from "@/components/ribbons";
import { StickyCta } from "@/components/sticky-cta";
import { Trainings } from "@/components/trainings";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// The e-book price changes at the end of the promotion.
export const revalidate = 300;

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Ribbons />
        <Manifesto />
        <Pillars />
        <Courage />
        <About />
        <Quotes />
        <Ebooks />
        <Trainings />
        <Community />
        <Faq />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
