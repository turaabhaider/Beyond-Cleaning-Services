import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustHighlights from "./components/TrustHighlights";
import ServicesSection from "./components/ServicesSection";
import SignatureExperience from "./components/SignatureExperience";
import GallerySection from "./components/GallerySection";
import HowItWorks from "./components/HowItWorks";
import ReviewsSection from "./components/ReviewsSection";
import QuoteSection from "./components/QuoteSection";
import FaqSection from "./components/FaqSection";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F1] text-[#252B28]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustHighlights />
        <ServicesSection />
        <SignatureExperience />
        <GallerySection />
        <HowItWorks />
        <ReviewsSection />
        <QuoteSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

export default App;