import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import About from '@/components/landing/about';
import SkillsShowcase from '@/components/landing/skills-showcase';
import Personalizer from '@/components/landing/personalizer';
import Curriculum from '@/components/landing/curriculum';
import Instructors from '@/components/landing/instructors';
import Cta from '@/components/landing/cta';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <SkillsShowcase />
        <Curriculum />
        <Instructors />
        <Personalizer />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
