import { PlayCircle, Utensils, Home, Dumbbell, CheckCircle } from "lucide-react";
import Image from "next/image";

const features = [
    {
        icon: PlayCircle,
        title: "Oyun Saati",
        description: "Günlük interaktif oyun aktiviteleri.",
    },
    {
        icon: Utensils,
        title: "Özel Diyet Programı",
        description: "Size göre özel beslenme programı.",
    },
    {
        icon: Home,
        title: "Geniş Odalar",
        description: "Konforlu ve geniş yaşam alanları.",
    },
    {
        icon: Dumbbell,
        title: "Düzenli Egzersiz",
        description: "Her gün planlı egzersiz aktiviteleri.",
    },
];

export function DogHotelSection() {
    return (
        <section id="kopek-oteli" className="bg-gray-50 py-20">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    {/* Text Content - Left Side */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                                Köpek Oteli
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Dostlarınız için güvenli, konforlu ve hijyenik bir yuva. Onun tatil
                                yapabilmesi için güvenilir bir adres bulmasına.
                            </p>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {features.map((feature, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#076166]/10">
                                        <feature.icon className="h-5 w-5 text-[#076166]" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground">
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Additional Benefits */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-[#076166]" />
                                <span>7/24 veteriner desteği</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-[#076166]" />
                                <span>Canlı kamera izleme</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-[#076166]" />
                                <span>Günlük fotoğraf ve video paylaşımı</span>
                            </div>
                        </div>
                    </div>

                    {/* Dog Hotel Image - Right Side */}
                    <div className="relative">
                        {/* Ana Görsel Konteyneri */}
                        <div className="relative aspect-square w-full overflow-hidden rounded-[2.5rem] shadow-xl">
                            <Image
                                src="/dog-second.png"
                                alt="Köpek Oteli - KEOPS Pet Kuaför"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Dekoratif Arka Plan (Görselin arkasındaki gölge/blok) */}
                        <div className="absolute -bottom-6 -left-6 -z-10 h-full w-full rounded-[3rem] bg-[#076166]/10" />
                    </div>
                </div>
            </div>
        </section>
    );
}
