import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Steps from "@/components/Steps";
import Summary from "@/components/Summary";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Summary />
      <Steps />
      <Footer />
    </>
  );
}
