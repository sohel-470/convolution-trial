import Navbar from '@/components/convolution/Navbar';
import HeroSection from '@/components/convolution/HeroSection';
import AboutSection from '@/components/convolution/AboutSection';
import EventsSection from '@/components/convolution/EventsSection';
import TimelineSection from '@/components/convolution/TimelineSection';
import SponsorsSection from '@/components/convolution/SponsorsSection';
import TeamSection from '@/components/convolution/TeamSection';
import ContactSection from '@/components/convolution/ContactSection';
import Footer from '@/components/convolution/Footer';
import MatrixRain from '@/components/convolution/MatrixRain';
import ParticleField from '@/components/convolution/ParticleField';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Background effects */}
      <MatrixRain />
      <ParticleField />
      
      {/* Scanline overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 scanlines opacity-30" />
      
      {/* Content */}
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <EventsSection />
        <TimelineSection />
        <SponsorsSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
