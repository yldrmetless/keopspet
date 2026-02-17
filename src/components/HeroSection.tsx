import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex flex-col overflow-hidden bg-gradient-to-br from-white via-white to-[#076166]/5">
            {/* Content wrapper - centers content vertically, accounts for navbar */}
            <div className="flex-1 flex items-center pb-16 md:pt-0 md:pb-12">
                <div className="container mx-auto max-w-7xl px-4 md:px-6">
                    <div className="grid items-center gap-12 lg:grid-cols-5">
                        <div className="space-y-6 lg:col-span-3 order-2 lg:order-1">
                            <div className="inline-block rounded-full bg-[#076166]/10 px-4 py-1.5">
                                <span className="lg:text-sm text-xs font-medium text-[#076166]">
                                    İzmir&apos;in En İyi Pet Salonu
                                </span>
                            </div>

                            <h1 className="text-2xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                                Modern Pet{" "}
                                <span className="text-[#076166]">Bakımı</span> ve{" "}
                                <span className="text-[#076166]">Profesyonel Kuaför</span>{" "}
                                Hizmetleri
                            </h1>

                            <p className="max-w-xl text-sm md:text-lg text-muted-foreground">
                                İzmir&apos;de evcil dostlarınız için hijyenik, güvenli ve profesyonel
                                bakımın adresi. Uzman ekibimizle pet&apos;inize özel bakım deneyimi sunuyoruz.
                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Button
                                    asChild
                                    size="lg"
                                    className="bg-[#076166] cursor-pointer text-white hover:bg-[#076166]/90"
                                >
                                    <Link href="#hizmetler">
                                        Hizmetleri Keşfet
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="border-[#076166] text-[#076166] hover:bg-[#076166]/10"
                                >
                                    <MapPin className="mr-2 h-4 w-4" />
                                    Hızlı Ulaşım
                                </Button>
                            </div>
                        </div>

                        <div className="relative lg:col-span-2">
                            <div className="relative aspect-square w-full overflow-hidden rounded-[2.5rem] shadow-lg">
                                <Image
                                    src="/dog-first.png"
                                    alt="Mutlu köpek - KEOPS Pet Kuaför"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>

                            <div className="absolute -bottom-2 -right-2 -z-10 h-full w-full rounded-[3rem] bg-[#076166]/10" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
