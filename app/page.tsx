import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialSection from "@/components/TestimonialSection";
import ClientsSection from "@/components/ClientsSection";
import NewsletterSection from "@/components/NewsletterSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-gray-900">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <SkillsSection />
      <ServicesSection />
      <TestimonialSection />
      <ClientsSection />
      <NewsletterSection />
      <ContactSection />
      <Footer />
    </main>
  );
}