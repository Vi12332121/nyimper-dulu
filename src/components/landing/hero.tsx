import { Button } from "@/components/ui/button";
import Image from "next/image";

const Hero = () => {
    return (
        <section className="py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-6 text-center md:text-left">
                        <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter">Membentuk Inovator Masa Depan</h1>
                        <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-xl mx-auto md:mx-0">
                            Sebuah laboratorium inovasi yang dirancang untuk membekali siswa SMP &amp; SMA dengan keterampilan esensial untuk dunia masa depan.
                        </p>
                        <div className="flex justify-center md:justify-start mt-4">
                            <Button
                                className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-accent-1 text-primary text-base font-bold leading-normal tracking-wide hover:opacity-90 transition-opacity"
                            >
                                <span className="truncate">Lihat Program</span>
                            </Button>
                        </div>
                    </div>
                    <div className="relative w-full aspect-square rounded-xl overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1599666520394-50d845fe09c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxraWRzJTIwbGVhcm4lMjBjb2RlfGVufDB8fHx8MTc2MTgxNzg2NXww&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Kids learning to code"
                            fill
                            className="object-cover"
                            data-ai-hint="kids learning code"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
