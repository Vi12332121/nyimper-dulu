
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import type { Metadata } from 'next';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Tentang Kami - FutureSkillsCamp',
  description: 'Temukan kisah kami, misi kami, dan nilai-nilai yang mendorong FutureSkillsCamp dalam membentuk inovator masa depan.',
};

const values = [
  {
    icon: 'lightbulb',
    title: 'Inovasi',
    description: 'Mendorong kreativitas dan solusi berwawasan ke depan untuk tantangan yang kompleks.',
  },
  {
    icon: 'groups',
    title: 'Kolaborasi',
    description: 'Membangun komunitas di mana ide-ide bersama dan kerja tim membawa kesuksesan yang lebih besar.',
  },
  {
    icon: 'rocket_launch',
    title: 'Pemberdayaan',
    description: 'Memberikan siswa alat dan kepercayaan diri untuk mengendalikan masa depan mereka.',
  },
];

const timelineEvents = [
  {
    year: '2021',
    title: 'Didirikan dengan Visi',
    description: 'Future Skills Camp lahir dari keinginan untuk menjembatani kesenjangan antara pendidikan tradisional dan tuntutan tempat kerja di masa depan.',
    align: 'right',
  },
  {
    year: '2022',
    title: 'Program Pertama Diluncurkan',
    description: 'Program perdana kami "AI untuk Inovator" menyambut 50 siswa, menandai peluncuran resmi kami.',
    align: 'left',
  },
  {
    year: '2023',
    title: 'Kemitraan Kunci',
    description: 'Berkolaborasi dengan perusahaan teknologi terkemuka untuk memberikan pengalaman proyek dunia nyata bagi siswa kami.',
    align: 'right',
  },
  {
    year: '2024',
    title: 'Kurikulum yang Diperluas',
    description: 'Memperkenalkan kamp baru dalam teknologi berkelanjutan, robotika, dan ilmu data, menjangkau lebih dari 500 siswa secara global.',
    align: 'left',
  },
];

const teamMembers = [
    {
        name: 'Dr. Alisha Vance',
        role: 'Pendiri & CEO',
        bio: 'Seorang ahli dalam teknologi pendidikan dengan hasrat untuk pembelajaran yang berfokus pada masa depan.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW_NoExKrJOqhoT8h3WtQAyjAlndfb3u06PbZdljlIUBFMzZTYCLL1_anhlHPOVuUurT79rV0w-l6A3jxosVNSfYE6EmYxy6tGEGXXdsuOQ68us0UE_zMlEFUerC4IiEB4uSbvfCAdAV4D9eCa3G73W7mYE5qqPVZqnFDZRgNhY1QziBvloQVoUq4sMBNKq0_OV-ulh8PdfmNc0-hc7F2dp1z4Mn0GekII__UTydB314drwIF-kLbbPsmqgNrElWcCAGohUEBCkNDy',
        imageHint: 'professional headshot',
    },
    {
        name: 'Marcus Reid',
        role: 'Kepala Kurikulum',
        bio: 'Seorang insinyur perangkat lunak berpengalaman yang beralih menjadi pendidik, merancang kurikulum langsung kami.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw5o1zEANAh-dofb7vjVD_9sFsJvcqVJ58xgw5pc7BGJh8WBQNIkzmXWMd8h4qJ7WxBt_5SVXFnHpkjLLa0-bYjuAfDYdp4V_k6yhHmXZS67KDkl5WUYX0KejTp2sJtzI_lct3HnPBfcCwlf7SWII0SOMk8it7WrujD5bcd2QQisOCbxpDLgNKe2futlejMrkdppK8yH9zG-LB9sbO1beIlIA3_m2B8I7B3q3EVVeBNhY8diMXUeWgvzn5KpMV0HsyGT71CgAgpH6d',
        imageHint: 'professional headshot',
    },
    {
        name: 'Elena Rodriguez',
        role: 'Pimpinan Keberhasilan Siswa',
        bio: 'Berdedikasi untuk membimbing siswa dan membantu mereka mencapai potensi mereka.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUObq_HjWiDZPCoFc2rBBpRVpXa_HpT12Ss3kTFMx26_DuSVj8HORRvpgZZ3Nb9o_HJGNtS0EbwhBStGmJxU7onjR4cSht3GtK3zsrr9GcSQoV1e9_6GS2G-YyewJTz4nKQRZF738qZFN6SAoADqSCGW2k1nvmdysnCJsNpUTm6tPKQ5yeHZOp8ZuDvGc8HZ4SwZwxFOMTRmm1WBnQVkvRnufZURWR-QFzyiOfybGaEtFhxfrWuN8X_poNZ5oRHi96y8ZvuolNRMP9',
        imageHint: 'professional headshot',
    },
];

export default function AboutUsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex flex-col items-center w-full pt-20">
        <div className="layout-content-container flex flex-col max-w-5xl flex-1 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          
          <section className="w-full @container">
              <div className="flex flex-col md:flex-row gap-8 items-center px-4 py-10">
                  <div className="flex flex-col gap-6 md:w-1/2">
                      <div className="flex flex-col gap-2 text-left">
                          <h1 className="font-display text-primary dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">Membentuk Inovator Masa Depan</h1>
                          <p className="text-base font-normal leading-relaxed text-neutral-subtle">Kami adalah laboratorium inovasi yang didedikasikan untuk membekali generasi berikutnya dengan keterampilan penting untuk masa depan. Temukan kisah kami, misi kami, dan nilai-nilai yang mendorong kami.</p>
                      </div>
                      <Button asChild className={cn("btn-fill-bottom-animation self-start h-12 px-5 text-base bg-accent-1 text-primary border border-primary")}>
                          <a href="#programs">
                            <span className="btn-text">Jelajahi Program</span>
                          </a>
                      </Button>
                  </div>
                  <div className="md:w-1/2">
                      <Image
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTjT9ujT76khIuOifGlyH6jqWTDelL9DyfBtyFe9ppQsS64yQ85BrDAUsSjORDunRX_17BJvJawxRVtv3RoI62XNr0-PUD2Tyn2kvh0CEE0VurbeVoF44NUXLilH4kEPKlsV6l_474ktQpHdW52YqnPYWIsFozL6QAblxCTb7hNFwaJ8Al2CBoEAuJlPwe4XzjJc0Dz93AWoyi-KSAcgWS9T8YnI-YBS-djbIcAfH86JyuT-Y8djy5GL1hPKO3n4ivnZwVFeyULcoG"
                          alt="Sekelompok siswa yang beragam berkolaborasi dalam proyek futuristik di laboratorium modern."
                          width={600}
                          height={450}
                          className="rounded-xl aspect-video object-cover"
                          data-ai-hint="students collaborating"
                      />
                  </div>
              </div>
          </section>
          
          <section id="values" className="w-full">
            <h2 className="font-display text-primary dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-16 text-center">Nilai-Nilai Inti Kami</h2>
            <p className="text-center max-w-2xl mx-auto px-4 pb-8 text-neutral-subtle">Prinsip-prinsip yang memandu kurikulum, komunitas, dan visi kami untuk masa depan pembelajaran.</p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-4">
              {values.map((value) => (
                <div key={value.title} className="flex flex-1 gap-4 rounded-xl border border-gray-200 dark:border-primary/20 bg-white dark:bg-background-dark p-6 flex-col">
                  <div className="text-accent-2">
                    <span className="material-symbols-outlined text-4xl">{value.icon}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-primary dark:text-white text-lg font-bold leading-tight">{value.title}</h3>
                    <p className="text-sm font-normal leading-normal text-neutral-subtle">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          
          <section id="journey" className="w-full">
            <h2 className="font-display text-primary dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-20 text-center">Perjalanan Kami</h2>
            <p className="text-center max-w-2xl mx-auto px-4 pb-12 text-neutral-subtle">Garis waktu tonggak dan pencapaian utama kami sejak awal.</p>
            <div className="relative w-full p-4">
              <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gray-200 dark:bg-primary/30 transform -translate-x-1/2"></div>
              <div className="space-y-12">
                {timelineEvents.map((event, index) => (
                  <div key={index} className={`relative flex items-center ${event.align === 'right' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`w-1/2 ${event.align === 'right' ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <p className="font-display text-lg font-bold text-primary dark:text-white">{event.year}</p>
                      <h3 className="font-body font-bold text-md mt-1">{event.title}</h3>
                      <p className="text-sm mt-1 text-neutral-subtle">{event.description}</p>
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 z-10 size-4 rounded-full bg-accent-1 ring-8 ring-background-light dark:ring-background-dark"></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="team" className="w-full">
            <h2 className="font-display text-primary dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-20 text-center">Temui Tim Kami</h2>
            <p className="text-center max-w-2xl mx-auto px-4 pb-12 text-neutral-subtle">Para pendidik, inovator, dan mentor yang bersemangat yang berdedikasi untuk kesuksesan Anda.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
              {teamMembers.map((member) => (
                <div key={member.name} className="flex flex-col items-center text-center">
                  <Image 
                    className="w-32 h-32 object-cover rounded-full mb-4" 
                    alt={`Potret profesional ${member.name}`} 
                    src={member.image}
                    width={128}
                    height={128}
                    data-ai-hint={member.imageHint}
                  />
                  <h3 className="font-display text-primary dark:text-white text-xl font-bold">{member.name}</h3>
                  <p className="text-accent-2 text-sm font-semibold">{member.role}</p>
                  <p className="mt-2 text-sm text-neutral-subtle">{member.bio}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}
