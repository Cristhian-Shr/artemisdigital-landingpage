import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Panel from "@/components/Panel";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import MiaChat from "@/components/MiaChat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Process />
        <Panel />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MiaChat />
    </>
  );
}
