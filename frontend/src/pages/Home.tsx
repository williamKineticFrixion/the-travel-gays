import Hero from "../components/Hero";
import Pillars from "../components/Pillars";
import About from "../components/About";
import Proof from "../components/Proof";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Pillars />
      <About />
      <Proof />
      <Newsletter />
    </main>
  );
}
