import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const SkillsHighlight = () => {
    return (
        <section className="py-20 md:py-24 bg-white dark:bg-primary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight">Jelajahi Program Keterampilan Masa Depan Kami</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="flex flex-col gap-3 p-6 bg-background-light dark:bg-background-dark rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                        <span className="material-symbols-outlined text-4xl text-accent-1">code</span>
                        <p className="font-display text-xl font-bold text-primary dark:text-white">AI &amp; Machine Learning</p>
                        <p className="font-body text-neutral dark:text-gray-400 text-sm">Selami dunia kecerdasan buatan dan bangun mesin cerdas Anda sendiri.</p>
                    </div>
                    <div className="flex flex-col gap-3 p-6 bg-background-light dark:bg-background-dark rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                        <span className="material-symbols-outlined text-4xl text-accent-1">brush</span>
                        <p className="font-display text-xl font-bold text-primary dark:text-white">Creative Coding</p>
                        <p className="font-body text-neutral dark:text-gray-400 text-sm">Kuasai bahasa masa depan, dari Python hingga pengembangan web, melalui proyek langsung.</p>
                    </div>
                    <div className="flex flex-col gap-3 p-6 bg-background-light dark:bg-background-dark rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                        <span className="material-symbols-outlined text-4xl text-accent-2">groups</span>
                        <p className="font-display text-xl font-bold text-primary dark:text-white">Digital Leadership</p>
                        <p className="font-body text-neutral dark:text-gray-400 text-sm">Pelajari soft skills dan pemikiran strategis yang dibutuhkan untuk memimpin di era digital.</p>
                    </div>
                </div>
                <div className="mt-12 flex justify-center">
                    <Select>
                        <SelectTrigger className="w-[280px]">
                            <SelectValue placeholder="Lihat event terdekat" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="jakarta">Jakarta - 15 Juli 2024</SelectItem>
                            <SelectItem value="bandung">Bandung - 22 Juli 2024</SelectItem>
                            <SelectItem value="surabaya">Surabaya - 29 Juli 2024</SelectItem>
                            <SelectItem value="online">Online - 5 Agustus 2024</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </section>
    );
};

export default SkillsHighlight;
