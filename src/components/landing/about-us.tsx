
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

const AboutUs = ({ aboutTitle, aboutDescription, aboutImageUrl }: { aboutTitle?: string, aboutDescription?: string, aboutImageUrl?: string }) => {
    const defaultImage = "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return (
        <section className="py-20 md:py-24 bg-white dark:bg-primary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight">
                            {aboutTitle || "Membentuk Inovator Masa Depan, Satu Skill pada Satu Waktu"}
                        </h2>
                        <p className="font-body text-neutral dark:text-gray-300 mt-6 text-lg">
                            {aboutDescription || "FutureSkillsCamp lebih dari sekadar camp; ini adalah sebuah peluncuran bagi para pemimpin, pencipta, dan pemecah masalah masa depan. Misi kami adalah untuk menjembatani kesenjangan antara pendidikan tradisional dan tuntutan dunia digital yang serba cepat."}
                        </p>
                        <div className="mt-8">
                             <Button asChild className="cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-transparent text-primary dark:text-white text-base font-bold border-2 border-primary hover:bg-primary hover:text-white transition-all">
                                <Link href="/about">
                                    <span>Pelajari Lebih Lanjut</span>
                                </Link>
                            </Button>
                        </div>
                    </div>
                     <div className="flex items-center justify-center">
                        <Image
                            alt="About Us Image"
                            className="rounded-xl shadow-2xl w-full h-auto object-cover"
                            src={aboutImageUrl || defaultImage}
                            width={600}
                            height={450}
                            data-ai-hint="students learning"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
