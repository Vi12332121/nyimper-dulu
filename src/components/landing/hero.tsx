import { Button } from "@/components/ui/button";
import Image from "next/image";

const Hero = () => {
    return (
        <section className="relative py-20 md:py-32">
            <div className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-5" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAdM9ZtQseECbVcqft6IvVeBE6n8TqZc37nqU6amLVI0QbVlLtE23-rsbhgLPoVh2r01tLA24th9aYRQiBxS2VXO20YSHWe6vUic8qjsPWhKVoo0k2rzSQT_FG2_8Jp8wE3KuEJCs8cUi9arGSLUCmJ2lQU8WAAB6vrBTbW9JkeLC8jTKX1f2EXy6HSGYNpO4yRHJ7BTZjss44XPaZ4M3AtPsDKU5ZTS1rKor4fkBXdfDHVlGUyPgk1JJPYFTlVOpc8hA0pebM3bA_V")'}}></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-6 text-center md:text-left">
                        <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter">Petualangan Belajar, Membentuk Inovator Masa Depan</h1>
                        <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-xl mx-auto md:mx-0">
                            Sebuah innovation camp yang dirancang untuk membekali siswa SMP &amp; SMA dengan keterampilan esensial melalui petualangan belajar yang seru.
                        </p>
                        <div className="flex justify-center md:justify-start mt-4">
                            <Button
                                className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-accent-1 text-primary text-base font-bold leading-normal tracking-wide hover:opacity-90 transition-opacity gap-2"
                            >
                                <span className="material-symbols-outlined">explore</span>
                                <span className="truncate">Jelajahi Program</span>
                            </Button>
                        </div>
                    </div>
                    <div className="flex items-center justify-center">
                        <div className="relative w-full max-w-md">
                            <svg className="absolute -top-8 -left-8 w-24 h-24 text-accent-1/20" fill="currentColor" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"></path></svg>
                            <Image
                                alt="Students collaborating around a laptop outdoors"
                                className="rounded-xl shadow-2xl w-full h-auto aspect-[4/3] object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1EMx5hzPvUQwBPi538CzNzct1gt4nGeBl7MPg_mI_gSG5HLOSBMcrsHuMRYXm9ZImvaRLOwOB2zZJ7iupgTmM7PNZPHs84ouSHAzqJb2jPivipU9quyUGHWNyPQpvQ-U4IvAU4efGFglhqWxt3TD7uq7QMtXmQVTOhMnYp36OeUkgMDHqzqbWD3OD2sJwnDQKqkvY37c-s005Tx9WErlwL-tBsAx9v0UtJvLGGN22MNvHPR0pijEvRUcE4r4NUhlUuLHGji4Zrp1"
                                width={600}
                                height={450}
                                data-ai-hint="students outdoors laptop"
                            />
                            <svg className="absolute -bottom-8 -right-8 w-24 h-24 text-accent-2/20" fill="currentColor" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"></path></svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
