import TopBar from "@/components/TopBar";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Checker from "@/components/Checker";
import TaglinePill from "@/components/TaglinePill";
import Bouquets from "@/components/Bouquets";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Seasonal from "@/components/Seasonal";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <TopBar />
      <div className="bg-sage">
        <Nav />
        <Hero />
      </div>
      <Checker variants={["orange", "orange"]} />
      <TaglinePill />
      <Bouquets />
      <Marquee />
      <About />
      <Checker variants={["orange", "orange"]} />
      <Seasonal />
      <Reviews />
      <Visit />
      <Footer />
    </main>
  );
}
