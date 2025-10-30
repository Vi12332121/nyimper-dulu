import { Button } from "@/components/ui/button";
import Link from "next/link";

const Cta = () => {
    return (
        <section className="py-20 md:py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight">Siap Untuk Petualangan Skill Berikutnya?</h2>
                <p className="font-body text-neutral dark:text-gray-300 mt-4 text-lg max-w-2xl mx-auto">Bergabunglah dengan komunitas inovator kami dan berikan anak Anda keunggulan kompetitif di dunia yang terus berubah. Tempat terbatas!</p>
                <div className="mt-8">
                    <Button
                        asChild
                        className="flex mx-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-accent-1 text-primary text-lg font-bold leading-normal tracking-wide hover:opacity-90 transition-opacity"
                    >
                        <Link href="/register">
                            <span className="truncate">Daftar Camp Sekarang</span>
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Cta;
