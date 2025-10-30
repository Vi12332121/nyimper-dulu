"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKe627EMwc9S9r5O54KhWXgGs8LQaQccc4MtWlALFzTMVIez_fIV_ibUSj9qn6nAVc_2hxdz5CFOVnFXG50OSVGWU9lu5T-WHC5t526_1t4VbYnSEYilA98MAf9FGN5CESyl58CkEvjk42-289eiR-UOekWoz3a-Vvttn8mp00RH9CSsCG-e2jt6k27G7WXT6ZUZqf5_2jNR1zALZOhSonqqC9r25jlzcoLc22_lR1G9miJBzm-Whzl0jKqhAgqJplNoL5yEWKLlD3",
    hint: "satisfied parent portrait",
    quote: `"FutureSkillsCamp benar-benar membuka wawasan anak saya. Dia tidak hanya belajar coding, tetapi juga cara berpikir kritis dan berkolaborasi. Pengalaman yang luar biasa!"`,
    author: "Sarah W.",
    role: "Orang Tua Siswa",
  },
  {
    image: "https://picsum.photos/seed/101/96/96",
    hint: "happy student",
    quote: `"Awalnya saya kira coding itu sulit, tapi mentor di sini membuat semuanya jadi mudah dan menyenangkan. Sekarang saya bisa membuat website sendiri!"`,
    author: "Budi S.",
    role: "Siswa Kelas 10",
  },
  {
    image: "https://picsum.photos/seed/102/96/96",
    hint: "proud father",
    quote: `"Investasi terbaik untuk pendidikan anak saya. Keterampilan yang diajarkan sangat relevan untuk masa depan. Highly recommended!"`,
    author: "Ahmad R.",
    role: "Orang Tua Siswa",
  },
  {
    image: "https://picsum.photos/seed/103/96/96",
    hint: "smiling student",
    quote: `"Saya bertemu banyak teman baru yang punya minat sama. Kami belajar dan mengerjakan proyek bersama, rasanya seperti keluarga."`,
    author: "Citra L.",
    role: "Siswa Kelas 11",
  },
  {
    image: "https://picsum.photos/seed/104/96/96",
    hint: "tech professional",
    quote: `"Sebagai praktisi IT, saya terkesan dengan kurikulumnya. Mereka mengajarkan teknologi terkini yang benar-benar dibutuhkan industri."`,
    author: "David H.",
    role: "Mentor Tamu",
  },
];

const Testimonial = () => {
    return (
        <section className="py-20 md:py-24 bg-white dark:bg-primary/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight mb-12">Apa Kata Mereka</h2>
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                        {testimonials.map((testimonial, index) => (
                            <CarouselItem key={index}>
                                <div className="flex flex-col items-center p-4">
                                    <Image
                                        className="h-24 w-24 rounded-full mx-auto mb-4"
                                        src={testimonial.image}
                                        alt={`Portrait of ${testimonial.author}`}
                                        width={96}
                                        height={96}
                                        data-ai-hint={testimonial.hint}
                                    />
                                    <blockquote className="max-w-2xl mx-auto">
                                        <p className="font-body text-xl italic text-neutral dark:text-gray-300">{testimonial.quote}</p>
                                        <footer className="mt-6">
                                            <p className="font-body font-bold text-primary dark:text-white">{testimonial.author}, {testimonial.role}</p>
                                        </footer>
                                    </blockquote>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
                </Carousel>
            </div>
        </section>
    );
};

export default Testimonial;
