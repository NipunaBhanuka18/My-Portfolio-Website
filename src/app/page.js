import AbstractWallpaper from '@/components/AbstractWallpaper';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import AboutContactSection from '@/components/AboutContactSection';
import Footer from '@/components/Footer';
import FloatingNav from '@/components/FloatingNav';
import CommandMenu from '@/components/CommandMenu';
import SpotlightTracker from '@/components/SpotlightTracker';
import Toaster from '@/components/Toaster';
import MotionProvider from '@/components/MotionProvider';

// Server component. The wallpaper is pure server-rendered CSS. Client JS ships only for
// the small interactive islands (Navbar, FloatingNav, CommandMenu, ProjectsSection/Modal,
// HoverCard, SpotlightTracker, Toaster, CopyEmailButton, DownloadCvButton, ColomboClock).
export default function Home() {
  return (
    <MotionProvider>
      <AbstractWallpaper />
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <AboutContactSection />
      </main>
      <Footer />
      <FloatingNav />
      <CommandMenu />
      <SpotlightTracker />
      <Toaster />
    </MotionProvider>
  );
}
