import {useCallback, useEffect, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {AmbientBackdrop} from './components/AmbientBackdrop';
import {SidebarNav} from './components/SidebarNav';
import {TopHeader} from './components/TopHeader';
import {BottomBar} from './components/BottomBar';
import {HeroSection} from './components/HeroSection';
import {ProjectShowcase} from './components/ProjectShowcase';
import {AboutSection} from './components/AboutSection';
import {ExperienceEducationSection} from './components/ExperienceEducationSection';
import {ContactSection} from './components/ContactSection';
import {NAV_SECTIONS, type NavSectionId} from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  useEffect(() => {
    const triggers = NAV_SECTIONS.map(({id}) => {
      const element = document.getElementById(id);
      if (!element) return null;

      return ScrollTrigger.create({
        trigger: element,
        start: 'top 42%',
        end: 'bottom 42%',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      });
    }).filter((t): t is ScrollTrigger => t !== null);

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  const handleNavigate = useCallback((id: NavSectionId) => {
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerOffset = 56;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top: id === 'home' ? 0 : top,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    setActiveSection(id);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0b0b0b] text-[#f4f4f2]">
      <AmbientBackdrop />
      <SidebarNav activeSection={activeSection} onNavigate={handleNavigate} />
      <TopHeader activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-10 lg:pl-16">
        <HeroSection onNavigate={handleNavigate} />
        <ProjectShowcase />
        <AboutSection />
        <ExperienceEducationSection />
        <ContactSection />
      </main>

      <BottomBar />
    </div>
  );
}
