
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const values = [
  {
    icon: 'lightbulb',
    title: 'Innovation',
    description: 'Fostering creativity and forward-thinking solutions to complex challenges.',
  },
  {
    icon: 'groups',
    title: 'Collaboration',
    description: 'Building a community where shared ideas and teamwork lead to greater success.',
  },
  {
    icon: 'rocket_launch',
    title: 'Empowerment',
    description: 'Providing students with the tools and confidence to take control of their future.',
  },
];

const timelineEvents = [
  {
    year: '2021',
    title: 'Founded with a Vision',
    description: 'Future Skills Camp was born from a desire to bridge the gap between traditional education and the demands of the future workplace.',
    align: 'right',
  },
  {
    year: '2022',
    title: 'First Program Launched',
    description: 'Our inaugural "AI for Innovators" program welcomed 50 students, marking our official launch.',
    align: 'left',
  },
  {
    year: '2023',
    title: 'Key Partnerships',
    description: 'Collaborated with leading tech firms to provide real-world project experience for our students.',
    align: 'right',
  },
  {
    year: '2024',
    title: 'Expanded Curriculum',
    description: 'Introduced new camps in sustainable tech, robotics, and data science, reaching over 500 students globally.',
    align: 'left',
  },
];

const teamMembers = [
    {
        name: 'Dr. Alisha Vance',
        role: 'Founder & CEO',
        bio: 'An expert in educational technology with a passion for future-focused learning.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW_NoExKrJOqhoT8h3WtQAyjAlndfb3u06PbZdljlIUBFMzZTYCLL1_anhlHPOVuUurT79rV0w-l6A3jxosVNSfYE6EmYxy6tGEGXXdsuOQ68us0UE_zMlEFUerC4IiEB4uSbvfCAdAV4D9eCa3G73W7mYE5qqPVZqnFDZRgNhY1QziBvloQVoUq4sMBNKq0_OV-ulh8PdfmNc0-hc7F2dp1z4Mn0GekII__UTydB314drwIF-kLbbPsmqgNrElWcCAGohUEBCkNDy',
        imageHint: 'professional headshot',
    },
    {
        name: 'Marcus Reid',
        role: 'Head of Curriculum',
        bio: 'A seasoned software engineer turned educator, designing our hands-on curriculum.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw5o1zEANAh-dofb7vjVD_9sFsJvcqVJ58xgw5pc7BGJh8WBQNIkzmXWMd8h4qJ7WxBt_5SVXFnHpkjLLa0-bYjuAfDYdp4V_k6yhHmXZS67KDkl5WUYX0KejTp2sJtzI_lct3HnPBfcCwlf7SWII0SOMk8it7WrujD5bcd2QQisOCbxpDLgNKe2futlejMrkdppK8yH9zG-LB9sbO1beIlIA3_m2B8I7B3q3EVVeBNhY8diMXUeWgvzn5KpMV0HsyGT71CgAgpH6d',
        imageHint: 'professional headshot',
    },
    {
        name: 'Elena Rodriguez',
        role: 'Student Success Lead',
        bio: 'Dedicated to mentoring students and helping them achieve their potential.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUObq_HjWiDZPCoFc2rBBpRVpXa_HpT12Ss3kTFMx26_DuSVj8HORRvpgZZ3Nb9o_HJGNtS0EbwhBStGmJxU7onjR4cSht3GtK3zsrr9GcSQoV1e9_6GS2G-YyewJTz4nKQRZF738qZFN6SAoADqSCGW2k1nvmdysnCJsNpUTm6tPKQ5yeHZOp8ZuDvGc8HZ4SwZwxFOMTRmm1WBnQVkvRnufZURWR-QFzyiOfybGaEtFhxfrWuN8X_poNZ5oRHi96y8ZvuolNRMP9',
        imageHint: 'professional headshot',
    },
];

export default function AboutUsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex flex-col items-center w-full">
        <div className="layout-content-container flex flex-col max-w-5xl flex-1 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          
          <section className="w-full @container">
            <div className="flex flex-col gap-6 px-4 py-10 @[864px]:flex-row-reverse @[864px]:items-center">
                <div className="relative w-full @[864px]:w-full @[864px]:max-w-md">
                    <Image
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTjT9ujT76khIuOifGlyH6jqWTDelL9DyfBtyFe9ppQsS64yQ85BrDAUsSjORDunRX_17BJvJawxRVtv3RoI62XNr0-PUD2Tyn2kvh0CEE0VurbeVoF44NUXLilH4kEPKlsV6l_474ktQpHdW52YqnPYWIsFozL6QAblxCTb7hNFwaJ8Al2CBoEAuJlPwe4XzjJc0Dz93AWoyi-KSAcgWS9T8YnI-YBS-djbIcAfH86JyuT-Y8djy5GL1hPKO3n4ivnZwVFeyULcoG"
                        alt="A diverse group of students collaborating on a futuristic project in a modern lab."
                        width={600}
                        height={450}
                        className="rounded-xl aspect-video object-cover"
                        data-ai-hint="students collaborating"
                    />
                </div>
              <div className="flex flex-col gap-6 @[864px]:justify-center @[864px]:pr-8">
                <div className="flex flex-col gap-2 text-left">
                  <h1 className="font-display text-primary dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">Shaping the Innovators of Tomorrow</h1>
                  <h2 className="text-base font-normal leading-relaxed text-neutral-subtle">We are an innovation laboratory dedicated to equipping the next generation with the essential skills for the future. Discover our story, our mission, and the values that drive us.</h2>
                </div>
                <Button asChild className="self-start h-12 px-5 text-base">
                  <a href="#programs">Explore Programs</a>
                </Button>
              </div>
            </div>
          </section>
          
          <section id="values" className="w-full">
            <h2 className="font-display text-primary dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-16 text-center">Our Core Values</h2>
            <p className="text-center max-w-2xl mx-auto px-4 pb-8 text-neutral-subtle">The principles that guide our curriculum, our community, and our vision for the future of learning.</p>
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
            <h2 className="font-display text-primary dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-20 text-center">Our Journey</h2>
            <p className="text-center max-w-2xl mx-auto px-4 pb-12 text-neutral-subtle">A timeline of our key milestones and achievements since inception.</p>
            <div className="relative w-full p-4">
              <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gray-200 dark:bg-primary/30 transform -translate-x-1/2"></div>
              <div className="space-y-12">
                {timelineEvents.map((event, index) => (
                  <div key={index} className="relative flex items-center">
                    {event.align === 'right' && <div className="w-1/2"></div>}
                    <div className={`w-1/2 ${event.align === 'right' ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <p className="font-display text-lg font-bold text-primary dark:text-white">{event.year}</p>
                      <h3 className="font-body font-bold text-md mt-1">{event.title}</h3>
                      <p className="text-sm mt-1 text-neutral-subtle">{event.description}</p>
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 z-10 size-4 rounded-full bg-accent-1 ring-8 ring-background-light dark:ring-background-dark"></div>
                    {event.align === 'left' && <div className="w-1/2"></div>}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="team" className="w-full">
            <h2 className="font-display text-primary dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-20 text-center">Meet Our Team</h2>
            <p className="text-center max-w-2xl mx-auto px-4 pb-12 text-neutral-subtle">The passionate educators, innovators, and mentors dedicated to your success.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
              {teamMembers.map((member) => (
                <div key={member.name} className="flex flex-col items-center text-center">
                  <Image 
                    className="w-32 h-32 object-cover rounded-full mb-4" 
                    alt={`Professional headshot of ${member.name}`} 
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
