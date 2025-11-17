
import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import SkillsHighlight from '@/components/landing/skills-highlight';
import HowItWorks from '@/components/landing/how-it-works';
import Testimonial from '@/components/landing/testimonial';
import Partners from '@/components/landing/partners';
import Cta from '@/components/landing/cta';
import Footer from '@/components/landing/footer';
import type { Metadata } from 'next';
import CampCalendar from '@/components/landing/camp-calendar';
import { getFirebaseAdmin } from '@/firebase/server-init';
import AboutUs from '@/components/landing/about-us';

export const metadata: Metadata = {
  title: 'FutureSkillsCamp - Laboratorium Inovasi untuk Keterampilan Masa Depan',
  description: 'FutureSkillsCamp adalah innovation camp yang dirancang untuk membekali siswa SMP & SMA dengan keterampilan esensial melalui petualangan belajar yang seru dan inovatif.',
};

async function getWebsiteSettings() {
    try {
        const { firestore } = getFirebaseAdmin();
        const settingsDoc = await firestore.collection('settings').doc('website').get();
        if (settingsDoc.exists) {
            return settingsDoc.data();
        }
    } catch (error) {
        console.error("Gagal mengambil pengaturan website:", error);
    }
    return null;
}


export default async function Home() {
  const settings = await getWebsiteSettings();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <main className="flex-1 pt-20">
          <Hero heroImageUrl={settings?.heroImageUrl} />
          <Partners partnersTitle={settings?.partnersTitle} />
          <SkillsHighlight />
          <AboutUs 
            aboutTitle={settings?.aboutTitle}
            aboutDescription={settings?.aboutDescription}
            aboutImageUrl={settings?.aboutImageUrl}
          />
          <HowItWorks />
          <CampCalendar />
          <Testimonial />
          <Cta ctaTitle={settings?.ctaTitle} ctaDescription={settings?.ctaDescription} />
        </main>
        <Footer settings={settings} />
      </div>
    </div>
  );
}
