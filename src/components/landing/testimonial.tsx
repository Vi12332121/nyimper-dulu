import Image from "next/image";

const Testimonial = () => {
    return (
        <section className="py-20 md:py-24 bg-white dark:bg-primary/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight mb-12">Apa Kata Mereka</h2>
                <div className="flex flex-col items-center">
                    <Image
                        className="h-24 w-24 rounded-full mx-auto mb-4"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKe627EMwc9S9r5O54KhWXgGs8LQaQccc4MtWlALFzTMVIez_fIV_ibUSj9qn6nAVc_2hxdz5CFOVnFXG50OSVGWU9lu5T-WHC5t526_1t4VbYnSEYilA98MAf9FGN5CESyl58CkEvjk42-289eiR-UOekWoz3a-Vvttn8mp00RH9CSsCG-e2jt6k27G7WXT6ZUZqf5_2jNR1zALZOhSonqqC9r25jlzcoLc22_lR1G9miJBzm-Whzl0jKqhAgqJplNoL5yEWKLlD3"
                        alt="Portrait of a satisfied parent"
                        width={96}
                        height={96}
                        data-ai-hint="satisfied parent portrait"
                    />
                    <blockquote className="max-w-2xl mx-auto">
                        <p className="font-body text-xl italic text-neutral dark:text-gray-300">{`"FutureSkillsCamp benar-benar membuka wawasan anak saya. Dia tidak hanya belajar coding, tetapi juga cara berpikir kritis dan berkolaborasi. Pengalaman yang luar biasa!"`}</p>
                        <footer className="mt-6">
                            <p className="font-body font-bold text-primary dark:text-white">Sarah W., Orang Tua Siswa</p>
                        </footer>
                    </blockquote>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;
