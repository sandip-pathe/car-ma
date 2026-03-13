import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Technology from "@/components/Technology";
import Applications from "@/components/Applications";
import Impact from "@/components/Impact";
import Team from "@/components/Team";
import Partnerships from "@/components/Partnerships";
import Insights from "@/components/Insights";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-furnace-black">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Technology />
      <Applications />
      <Impact />
      <Team />
      <Partnerships />
      <Insights />
      <Contact />
      <Footer />
    </main>
  );
}
