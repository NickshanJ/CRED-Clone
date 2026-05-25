import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ExclusiveSection from "./components/ExclusiveSection";
import FeaturesSection from "./components/FeaturesSection";
import StatsSection from "./components/StatsSection";
import AppShowcase from "./components/AppShowcase";
import MarqueeSection from "./components/MarqueeSection";
import TestimonialsSection from "./components/TestimonialsSection";
import SecuritySection from "./components/SecuritySection";
import DownloadCTA from "./components/DownloadCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <ExclusiveSection />
        <FeaturesSection />
        <StatsSection />
        <AppShowcase />
        <MarqueeSection />
        <TestimonialsSection />
        <SecuritySection />
        <DownloadCTA />
      </main>
      <Footer />
    </div>
  );
}