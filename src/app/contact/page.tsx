
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hubungi Kami - FutureSkillsCamp',
  description: 'Punya pertanyaan atau butuh informasi lebih lanjut? Tim FutureSkillsCamp siap membantu Anda.',
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-16 md:py-24 pt-36 md:pt-44">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter">
              Hubungi Kami
            </h1>
            <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-4">
              Punya pertanyaan atau butuh informasi lebih lanjut? Kami siap membantu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <div className="p-8 bg-white dark:bg-primary/5 rounded-xl shadow-sm">
                <h2 className="font-display text-2xl font-bold text-primary dark:text-white mb-6">
                  Kirim Pesan
                </h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="block text-sm font-bold text-primary dark:text-gray-300 mb-2">Nama Lengkap</Label>
                      <Input type="text" id="name" name="name" placeholder="Nama Anda" />
                    </div>
                    <div>
                      <Label htmlFor="email" className="block text-sm font-bold text-primary dark:text-gray-300 mb-2">Alamat Email</Label>
                      <Input type="email" id="email" name="email" placeholder="email@contoh.com" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="subject" className="block text-sm font-bold text-primary dark:text-gray-300 mb-2">Subjek</Label>
                    <Input type="text" id="subject" name="subject" placeholder="Subjek pesan Anda" />
                  </div>
                  <div>
                    <Label htmlFor="message" className="block text-sm font-bold text-primary dark:text-gray-300 mb-2">Pesan</Label>
                    <Textarea id="message" name="message" placeholder="Tulis pesan Anda di sini..." rows={5} />
                  </div>
                  <Button type="submit" className="w-full h-12 px-6 bg-accent-1 text-primary text-base font-bold hover:opacity-90">
                    Kirim Pesan
                  </Button>
                </form>
              </div>
            </div>

            <div className="md:col-span-1 space-y-6 text-sm">
                <div className="bg-white dark:bg-primary/5 p-6 rounded-xl shadow-sm h-fit">
                    <h3 className="font-display text-lg font-bold text-primary dark:text-white mb-3">Informasi Kontak</h3>
                    <div className="space-y-3">
                         <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-lg text-accent-2 mt-0.5">location_on</span>
                            <p className="text-neutral dark:text-gray-300">123 Innovation Drive, Techville, 90210</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-lg text-accent-2 mt-0.5">mail</span>
                            <p className="text-neutral dark:text-gray-300">contact@futureskillscamp.com</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-lg text-accent-2 mt-0.5">call</span>
                            <p className="text-neutral dark:text-gray-300">(123) 456-7890</p>
                        </div>
                    </div>
                </div>
                 <div className="bg-white dark:bg-primary/5 p-6 rounded-xl shadow-sm">
                    <h3 className="font-display text-lg font-bold text-primary dark:text-white mb-3">Jam Operasional</h3>
                     <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-neutral dark:text-gray-400">Senin - Jumat:</span>
                            <span className="font-medium text-neutral dark:text-white">09:00 - 17:00</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-neutral dark:text-gray-400">Sabtu - Minggu:</span>
                            <span className="font-medium text-neutral dark:text-white">Tutup</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    
