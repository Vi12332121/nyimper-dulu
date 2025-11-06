
import { Button } from '@/components/ui/button';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center text-center py-20 pt-36">
        <div className="max-w-md mx-auto px-4">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD2mu_3i2zdkqP1S9X69YXmH_S52pAGSdsfX_vF9Yv1Q2C5G0kGf6pT9qE38n3j_o9oZ3iA6f9jH4wQ_cKzB4tY1oA2wD9gH5hT8fR"
            alt="Ilustrasi halaman tidak ditemukan"
            width={300}
            height={300}
            className="mx-auto mb-8"
            data-ai-hint="page not found illustration"
          />
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-primary dark:text-white">
            Oops! Halaman Tidak Ditemukan
          </h1>
          <p className="mt-4 text-neutral-subtle dark:text-gray-400">
            Sepertinya halaman yang Anda cari telah berkelana terlalu jauh dari camp. Mari kita kembali ke jalan yang benar.
          </p>
          <Button asChild className="mt-8 h-12 px-8 bg-accent-1 text-primary text-base font-bold">
            <Link href="/">Kembali ke Beranda</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
