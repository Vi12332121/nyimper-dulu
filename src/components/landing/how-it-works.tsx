const HowItWorks = () => {
    return (
        <section className="py-20 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
                    <div className="flex flex-col gap-6 lg:w-1/2">
                        <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight">Cara Kerjanya: Jalan Anda Menuju Inovasi</h2>
                        <p className="font-body text-neutral dark:text-gray-300 text-lg">
                            Proses pembelajaran unik kami dirancang agar menarik, kolaboratif, dan berdampak, mengubah rasa ingin tahu menjadi kemampuan dunia nyata.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-6 lg:w-1/2">
                        <div className="flex items-start gap-4 p-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-1/20 text-accent-1">
                                <span className="font-display text-xl font-bold">1</span>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-bold text-primary dark:text-white">Pilih Program Anda</h3>
                                <p className="font-body text-neutral dark:text-gray-400 text-sm">Pilih camp yang sesuai dengan minat Anda, dari AI hingga coding kreatif.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-1/20 text-accent-1">
                                <span className="font-display text-xl font-bold">2</span>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-bold text-primary dark:text-white">Belajar &amp; Berkolaborasi</h3>
                                <p className="font-body text-neutral dark:text-gray-400 text-sm">Bergabunglah dengan tim dan belajar dari mentor ahli dalam sesi interaktif.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-1/20 text-accent-1">
                                <span className="font-display text-xl font-bold">3</span>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-bold text-primary dark:text-white">Bangun &amp; Pamerkan</h3>
                                <p className="font-body text-neutral dark:text-gray-400 text-sm">Terapkan skill baru Anda untuk membuat proyek akhir untuk portofolio Anda.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
