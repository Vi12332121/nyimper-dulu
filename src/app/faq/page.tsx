
import FaqAccordion from '@/components/faq/faq-accordion';
import FaqSearch from '@/components/faq/faq-search';
import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const faqData = [
    {
        question: "What is Future Skills Camp?",
        answer: "Future Skills Camp is an innovation laboratory designed to equip students with the essential skills for the future. We offer a range of programs focusing on technology, creativity, and critical thinking to prepare them for the challenges of tomorrow's world."
    },
    {
        question: "What programs do you offer?",
        answer: "We offer a diverse range of programs including coding bootcamps, robotics workshops, digital design courses, and entrepreneurship labs. Each program is tailored to different age groups and skill levels, ensuring a personalized learning experience."
    },
    {
        question: "How do I enroll in a program?",
        answer: "The enrollment process is simple. First, browse our programs to find the right fit for you. Next, complete the online application form. Once submitted, our admissions team will review your application and contact you with the next steps within 3-5 business days."
    },
    {
        question: "What are the payment options?",
        answer: "We accept various payment methods, including major credit cards, bank transfers, and several online payment platforms. We also offer flexible installment plans for certain programs. Please visit our payments page for more details."
    }
]

export default function FAQPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-12">
              <h1 className="font-display text-4xl font-black tracking-tight text-primary dark:text-white sm:text-5xl lg:text-6xl">Frequently Asked Questions</h1>
              <p className="mt-4 font-body text-lg text-neutral-subtle dark:text-gray-400">Find answers to common questions about our programs, admissions, and more.</p>
            </div>
            <FaqSearch />
            <FaqAccordion items={faqData} />
          </div>
        </div>
        <div className="bg-white dark:bg-background-dark py-16 sm:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl rounded-xl bg-accent-2/10 dark:bg-accent-2/20 p-8 text-center">
              <h2 className="font-display text-3xl font-bold text-primary dark:text-white">Can't find your answer?</h2>
              <p className="mt-3 font-body text-neutral-subtle dark:text-gray-400">Our team is here to help. Get in touch with us for any specific questions you have.</p>
              <Button asChild className="mt-6 inline-flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-accent-2 text-white text-base font-bold shadow-md hover:bg-opacity-90">
                <Link href="/#contact">
                    <span className="truncate">Contact Us</span>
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
