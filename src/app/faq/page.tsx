
import FaqAccordion from '@/components/faq/faq-accordion';
import FaqSearch from '@/components/faq/faq-search';
import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ - Pertanyaan Umum FutureSkillsCamp',
  description: 'Temukan jawaban atas pertanyaan umum tentang program kami, pendaftaran, pembayaran, dan dukungan teknis di FutureSkillsCamp.',
};

const faqData = [
    {
        question: "Apa itu Future Skills Camp?",
        answer: "Future Skills Camp adalah laboratorium inovasi yang dirancang untuk membekali siswa dengan keterampilan penting untuk masa depan. Kami menawarkan berbagai program yang berfokus pada teknologi, kreativitas, dan berpikir kritis untuk mempersiapkan mereka menghadapi tantangan dunia masa depan."
    },
    {
        question: "Program apa saja yang Anda tawarkan?",
        answer: "Kami menawarkan beragam program termasuk bootcamp coding, lokakarya robotika, kursus desain digital, dan lab kewirausahaan. Setiap program disesuaikan untuk kelompok usia dan tingkat keahlian yang berbeda, memastikan pengalaman belajar yang dipersonalisasi."
    },
    {
        question: "Bagaimana cara mendaftar program?",
        answer: "Proses pendaftarannya sederhana. Pertama, jelajahi program kami untuk menemukan yang paling cocok untuk Anda. Selanjutnya, isi formulir aplikasi online. Setelah dikirim, tim penerimaan kami akan meninjau aplikasi Anda dan menghubungi Anda dengan langkah-langkah selanjutnya dalam 3-5 hari kerja."
    },
    {
        question: "Apa saja pilihan pembayarannya?",
        answer: "Kami menerima berbagai metode pembayaran, termasuk kartu kredit utama, transfer bank, dan beberapa platform pembayaran online. Kami juga menawarkan paket cicilan fleksibel untuk program-program tertentu. Silakan kunjungi halaman pembayaran kami untuk detail lebih lanjut."
    }
]

export default function FAQPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-12">
              <h1 className="font-display text-4xl font-black tracking-tight text-primary dark:text-white sm:text-5xl lg:text-6xl">Pertanyaan yang Sering Diajukan</h1>
              <p className="mt-4 font-body text-lg text-neutral-subtle dark:text-gray-400">Temukan jawaban atas pertanyaan umum tentang program, pendaftaran, dan lainnya.</p>
            </div>
            <FaqSearch />
            <FaqAccordion items={faqData} />
          </div>
        </div>
        <div className="bg-white dark:bg-background-dark py-16 sm:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl rounded-xl bg-accent-2/10 dark:bg-accent-2/20 p-8 text-center">
              <h2 className="font-display text-3xl font-bold text-primary dark:text-white">Tidak menemukan jawaban Anda?</h2>
              <p className="mt-3 font-body text-neutral-subtle dark:text-gray-400">Tim kami siap membantu. Hubungi kami untuk pertanyaan spesifik yang Anda miliki.</p>
              <Button asChild className="mt-6 inline-flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-accent-2 text-white text-base font-bold shadow-md hover:bg-opacity-90">
                <Link href="/#contact">
                    <span className="truncate">Hubungi Kami</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    
