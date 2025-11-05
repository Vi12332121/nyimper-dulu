
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cerita Camp - Kisah Sukses Alumni FutureSkillsCamp',
  description: 'Baca kisah inspiratif dan pengalaman tak terlupakan dari para alumni FutureSkillsCamp. Lihat bagaimana mereka mengubah masa depan.',
};

const testimonials = [
  {
    author: 'Anya Sharma',
    role: 'Alumni AI for Innovators',
    quote: '"Future Skills Camp benar-benar membuka mata saya. Saya tidak hanya belajar coding, tapi juga bagaimana berpikir kreatif dan berkolaborasi dalam tim. Proyek akhir kami bahkan mendapat perhatian dari perusahaan teknologi lokal!"',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeD6P7cDnWJ3cAfQZW9H6wzKx_8KxnAlCH6MQZUO3lSazBF75qIUltMR64euhAqbXH7otKDHsKUBuRzxtMwrSJbbksh9PcYfd6TFTYsApIGB0Beskdjes7Wv4saDP7NG_BGXc5feQdNQwDqrERqrYmgQrC5fjXVwyVAWvBEGGSMyPpchQYYHApr3ICr83-J6gdkU7SHkoopW_Mk6YGyHQaiJmydMitkCiikISbUZtG0DkhtngCNgben7NSemEIbrGT5aGijJmDE69P',
    imageHint: 'alumni portrait',
  },
  {
    author: 'Budi Santoso',
    role: 'Alumni Sustainable Tech',
    quote: '"Sebagai seseorang yang peduli lingkungan, camp ini sempurna. Saya belajar bagaimana teknologi bisa menjadi solusi untuk isu keberlanjutan. Kini saya lebih percaya diri untuk mengejar karir di bidang green tech."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9ImhZQK2_fVlYfLCmNB4GA15M2xaKLKMTQDmFior6II6xytKPVqmWJxW3E_g_e2hRWD2sI2FH0H1qy4IjnTyc1V6wBg5QnNvTA3TfHF9Awn7n53_aUSlQfRjZxDeUF6Uwa7qyGbdu06eJeyKeE0pqNvp5u8nEkP9XFBmOIs2UL4hk3Om60Va5g6Ieao8ovPDz3v6vl5u45rn7xF5g_7WGnEf78P6mzeARHnjsH8G6bt-nB8iC13vbM99T9e3amTGfczZwsQQIuWLc',
    imageHint: 'alumni portrait',
  },
  {
    author: 'Citra Lestari',
    role: 'Alumni Data Science',
    quote: '"Awalnya saya takut dengan data, tapi para mentor sangat sabar dan membuat proses belajar jadi menyenangkan. Pengalaman terbaik adalah saat saya berhasil memvisualisasikan data dan menemukan insight yang tidak terduga."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrE1szEhpmXI4V6LW9Y0omw3cRHgOUtSrkN7T2IECuVjQU5LUrbcWUHmu5cGDHUfQ95N0Z-9z_pFvZagVeCV7LsUMVAe2yAERX6wDMF7hSlXJij23A6Q4H2W-2Fy5uwtxMcg36CplnNQ_UXpMVaqi0T7coEISo_QJWtAoBXjDEq2U0OEGpmJZI9l2w3x-Kmfw2T8Mo8KmdsuoPqAAM3LmARxRzP7h-0p7eC4OHqy3AWx_sEPqZYfDZOtpqmYVYeDgaZ0mG9bpiYXef',
    imageHint: 'alumni portrait',
  },
];

const galleryImages = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTjT9ujT76khIuOifGlyH6jqWTDelL9DyfBtyFe9ppQsS64yQ85BrDAUsSjORDunRX_17BJvJawxRVtv3RoI62XNr0-PUD2Tyn2kvh0CEE0VurbeVoF44NUXLilH4kEPKlsV6l_474ktQpHdW52YqnPYWIsFozL6QAblxCTb7hNFwaJ8Al2CBoEAuJlPwe4XzjJc0Dz93AWoyi-KSAcgWS9T8YnI-YBS-djbIcAfH86JyuT-Y8djy5GL1hPKO3n4ivnZwVFeyULcoG',
    alt: 'Siswa berkolaborasi di sekitar meja dengan laptop dan prototipe.',
    hint: 'students collaborating',
    className: '',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDM-FLSJgdyCJgGlz5cnZM6FTVNsS0L7p-ZJu8Ef7aslibXBUrYML1TpSwIWmwctrT1WYwNjevNRuZ_vwMvxataSMvliH92CpuZcJmEnq78sMjlHK-uLISxl_JA_2J-yPxlR7aYmfHhJwmJTfYUZrIuiYWdU6Ba_s6FmUu9-n1Ql1tkaIscohXIB1defqZxFaFSPNLgax8DPvCSo5NMJNqmKwVSqCHYUoFi700O02dmPC9eQSzk5FdHNmszmvc8NKdpIFRZZ8aFilcG',
    alt: 'Seorang siswa mempresentasikan proyek mereka kepada panel juri.',
    hint: 'student presenting',
    className: '',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhxotp2JzccBLFUhVdju8K0x1BPL6G3xMF0ylnYV3ju_NSPWVb98f3EYwfN2ZRgU2AAQ0zGV8ZAWDGfYtwdix8g7GMkvqPYCCTzILx5V7zr28VXHQcpZpaZzpXx7LFn5_rBmfW8O2V_hrnBg6Rg7AyDRytRTuxeXr5bVzeLqJAFhkUhkRzvBLrGeSv07bQgz0acxagYeWcYx10_BE_CX6qjMdJ77_5NdFcGoNk-rCvbgJdsUDxRjFVpbvfzlu8yhUjWR6swmLWgs-A',
    alt: 'Close-up proyek robotika yang sedang beraksi.',
    hint: 'robotics project',
    className: '',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTx--kIxDu0iFHp1wszhU1RH7ZNAM8I4xkpFMguk_8H9OCCw99z3CUlUyHQyl9fWcpPOxHTP6YYD1gb4DUXCtJyYGNwtpZ53rAF_U5upnskeMQWoh8aAv2pl26pdYJCEA-4v30PhKeZBrtNYwyJ2Q2xhnPYAxCbSOXSuxWibo0f9BlEHcha8wHNv5fgQxHknX8h4osP2znVB6ep-yuEblqrFylT-1IZ6hQSdCkVsIYZvP2pAkSyf1sPi3pRp-sq_gXdSQWetOKTMPP',
    alt: 'Sekelompok siswa tersenyum berpose untuk foto dengan sertifikat mereka.',
    hint: 'students with certificates',
    className: '',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9M1wSmiJVAHreoT3ec9eg6PG5rgCpKcZCnHV0n-BIK4Mx5SVSVvwGl7xr5MzljxPosHlP76nL1KrdM60-yin9ExzD9EkvvywBNlcxtv8b-47Ut-m5A24UREyHPA0Zmvfnb9JJstt11pVREkZjLw37k8RhDTfc1Vu-cuf0kwMvm_V5Cl4nJ-2WI9BW4BvoujvHrZgItQuP7citAzr9lYR8K8n2Dr35rfMYbUOlNFmtuZ7H4OwTMXBgR3aGiRqtx6f7SxulhGyhg5Bg',
    alt: 'Tampilan lebar ruang kelas yang ramai selama lokakarya.',
    hint: 'classroom workshop',
    className: 'col-span-2',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDn8ARYDFfQJcoAh_fVkzxjvD-behHOjcZdUYvcevJsVhnyUI1D0Vxk170y2KCNIzMecvXQKKOdjcwkVMnh8UbCpNNPvGCgnkV0gTgfCcU2dSyLR9NBg8vpRfGGVYmqh54TCPndropY65Dv4uTZW9ECOZi8fie9kIUK3ThsjRDgXK2EeOrO9PTE_9oou5k9X7vAgxd6ASaTpZswGYq-CZ_xx3owU7oEO_t2V7lcgXm_3pz3abvdJ7HPzxml4ui3v-LY7yUlBRfSD6mz',
    alt: 'Seorang mentor membimbing seorang siswa secara langsung.',
    hint: 'mentor guiding student',
    className: '',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD98otKEMghCw5Z6m0bW3tkREIpwsrND7COOhPepoXtAOP9ZP7SFMGF9dx11EP6MEwpfNVpgKmy9_oUCjzy_qi68HfDeRZOuAt-m0gCIE_uQUaMh8xzv8krIE9yURu_NtetlMtdIR1uctyOi34G-JaOUP0BDcLjwUtLo8DD3_OmvKlDu3YfPRG9CndTSRZ-wZb4mwiRvLnHUDhanK0PzL1L84p2-gCWMmBGcns1SsZffflffEP1RSYgI3hHl6bHT_YxC4cKaHz0RAlh',
    alt: 'Siswa terlibat dalam pengalaman realitas virtual.',
    hint: 'virtual reality experience',
    className: '',
  },
];

export default function CampStoriesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex flex-col items-center w-full pt-20">
        <div className="layout-content-container flex flex-col max-w-5xl flex-1 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <div className="w-full @container">
            <div className="flex flex-col gap-6 px-4 py-10 @[864px]:items-center">
              <div className="flex flex-col gap-6 @[864px]:justify-center @[864px]:pr-8 text-center @[864px]:text-left w-full items-center @[864px]:items-start">
                <div className="flex flex-col gap-2">
                  <h1 className="font-display text-primary dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">Cerita Camp</h1>
                  <h2 className="text-base font-normal leading-relaxed max-w-2xl">Kisah inspiratif dan pengalaman tak terlupakan dari para alumni kami. Lihat bagaimana mereka mengubah masa depan.</h2>
                </div>
                <Button asChild className="flex self-center @[864px]:self-start min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-accent-1 text-primary text-base font-bold leading-normal tracking-[0.015em]">
                  <Link href="/register">
                    <span className="truncate">Ikut Program</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 w-full">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-primary/20 bg-white dark:bg-primary/5 p-6">
                <div className="flex items-center gap-4">
                  <Image 
                    className="w-12 h-12 object-cover rounded-full" 
                    alt={`Foto ${testimonial.author}`} 
                    src={testimonial.image}
                    width={48}
                    height={48}
                    data-ai-hint={testimonial.imageHint}
                  />
                  <div className="flex flex-col">
                    <h3 className="font-display text-primary dark:text-white font-bold">{testimonial.author}</h3>
                    <p className="text-sm text-neutral-subtle">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-base font-normal leading-relaxed">{testimonial.quote}</p>
              </div>
            ))}
          </div>
          <div className="w-full text-center px-4 py-20">
            <p className="font-display text-2xl md:text-3xl font-bold text-primary dark:text-white leading-tight">"Lebih dari 95% alumni kami merasa lebih siap menghadapi tantangan masa depan setelah mengikuti camp."</p>
            <p className="mt-4 text-sm text-neutral-subtle">- Survei Dampak Alumni 2023</p>
          </div>
          <h2 className="font-display text-primary dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-16 text-center">Galeri Momen Camp</h2>
          <p className="text-center max-w-2xl mx-auto px-4 pb-12 text-neutral-subtle">Melihat lebih dekat keseruan, kolaborasi, dan inovasi yang terjadi di setiap camp.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 w-full">
             {galleryImages.map((image, index) => (
                <div key={index} className={`aspect-square rounded-xl overflow-hidden ${image.className}`}>
                    <Image
                        src={image.src}
                        alt={image.alt}
                        width={400}
                        height={400}
                        className="w-full h-full object-cover"
                        data-ai-hint={image.hint}
                    />
                </div>
             ))}
          </div>
          <div className="w-full bg-primary text-white rounded-xl mt-20 p-8 md:p-12 text-center flex flex-col items-center">
            <h2 className="font-display text-3xl font-bold">Punya Cerita Sendiri?</h2>
            <p className="mt-2 max-w-xl">Kami ingin mendengar kisah sukses dan pengalaman Anda selama di Future Skills Camp. Bagikan cerita Anda dan inspirasi generasi berikutnya!</p>
            <Button className="flex mt-6 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-accent-1 text-primary text-base font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">Bagikan Cerita Anda</span>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    
