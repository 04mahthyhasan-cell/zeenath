'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import MarqueeTicker from '@/components/MarqueeTicker';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import WorkProcess from '@/components/WorkProcess';
import EmergencyBanner from '@/components/EmergencyBanner';
import ProjectsGallery from '@/components/ProjectsGallery';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import TeamSection from '@/components/TeamSection';
import QuoteFormModal from '@/components/QuoteFormModal';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import ScrollCurrentEffect from '@/components/ScrollCurrentEffect';

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const openQuoteModal = () => setIsQuoteModalOpen(true);
  const closeQuoteModal = () => setIsQuoteModalOpen(false);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans overflow-x-hidden relative">
      <CustomCursor />
      <ScrollCurrentEffect />
      <Header onOpenQuoteModal={openQuoteModal} />
      <Hero onOpenQuoteModal={openQuoteModal} />
      <MarqueeTicker />
      <AboutSection />
      <ServicesSection onOpenQuoteModal={openQuoteModal} />
      <WorkProcess />
      <EmergencyBanner onOpenQuoteModal={openQuoteModal} />
      <ProjectsGallery />
      <WhyChooseUs />
      <Testimonials />
      <TeamSection />
      <Footer />
      
      <QuoteFormModal isOpen={isQuoteModalOpen} onClose={closeQuoteModal} />
    </main>
  );
}
