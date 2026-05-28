import Footer from "@/components/footer";
import HeroSectionClient from "@/components/hero-section-client";
import IndustriesSection from "@/components/industries";
import Navbar from "@/components/navbar";
import ProjectRequestForm from "@/components/project-request-form";
import Services from "@/components/services";
import Testimonials from "@/components/testimonials";
import Values from "@/components/values";
import AuraRing from '@/components/glow';

export default function Home() {
  return (
    <main>
      <div className="min-h-screen flex flex-col w-full relative">
        <Navbar />
        <AuraRing
          speed={1}
          frequency={10}
          intensity={360}
          theme={'ocean'}
          shape={'circle'}
          scale={0.9}
          offsetX={0}
          offsetY={0}
          transparent={false}
          backgroundColor={'#000000'}
        />
        <HeroSectionClient />
      </div>
      <Services />
      <Values />
      <IndustriesSection />
      <Testimonials />
      <ProjectRequestForm />
      <Footer />
    </main>
  );
}
