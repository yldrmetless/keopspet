import Image from "next/image";

export function AboutUsSection() {
    return (
        <section id="hakkimizda" className="bg-white py-20">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    {/* Image - Left Side */}
                    <div className="relative">
                        {/* Ana Görsel Konteyneri */}
                        <div className="relative aspect-square w-full overflow-hidden rounded-[2.5rem] shadow-xl">
                            <Image
                                src="/catdog.png"
                                alt="Kedi ve köpek dostlarımız"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Dekoratif Arka Plan (Görselin arkasındaki gölge/blok) */}
                        <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-[3rem] bg-[#076166]/10" />
                    </div>

                    {/* Text Content - Right Side */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tight text-[#076166] md:text-4xl">
                            Hakkımızda
                        </h2>

                        <div className="space-y-4 text-[#3B6184]">
                            <p className="text-lg leading-relaxed">
                                Profesyonel ekibimiz, modern ekipmanlarımız ve sevgi dolu yaklaşımımızla
                                can dostlarınızın sağlığı ve mutluluğu için çalışıyoruz. İzmir&apos;in en
                                güvenilir pet kuaförü olarak hijyen standartlarından asla ödün vermiyoruz.
                            </p>
                            <p className="text-lg leading-relaxed">
                                Felsefemiz, her evcil hayvanın bireysel ilgi gördüğü stressiz bir ortam
                                yaratmaya dayanmaktadır. Profesyonel bakım ekibimiz en kaliteli ekipman
                                ve ürünleri kullanarak, dostunuzun hem iyi görünmesini hem de kendini
                                iyi hissetmesini sağlıyor.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-4">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#076166]">10+</div>
                                <div className="text-sm text-muted-foreground uppercase tracking-wider">
                                    Yıllık Deneyim
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#076166]">5k+</div>
                                <div className="text-sm text-muted-foreground uppercase tracking-wider">
                                    Mutlu Pet
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#076166]">100%</div>
                                <div className="text-sm text-muted-foreground uppercase tracking-wider">
                                    Bakım Oranı
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
