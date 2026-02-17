import {
    Scissors,
    Sparkles,
    Bath,
    Cat,
    Dog,
    Droplets,
    Home,
    Heart
} from "lucide-react";

const services = [
    {
        icon: Scissors,
        title: "Irka Özel Makina Traşı",
        description: "Cins köpeklerine uygun makine kesim hizmeti.",
    },
    {
        icon: Sparkles,
        title: "Irka Özel Makas Traşı",
        description: "Köpek ve kedi dostlarınız için özel makas kesimi.",
    },
    {
        icon: Bath,
        title: "Hijyen Bakımı",
        description: "Genel temizlik ve hijyen işlemleri.",
    },
    {
        icon: Cat,
        title: "Kedi Traşı",
        description: "Kedileriniz için profesyonel tüy bakım hizmeti.",
    },
    {
        icon: Droplets,
        title: "Banyo",
        description: "Premium kalite şampuanlarla banyo hizmeti.",
    },
    {
        icon: Dog,
        title: "İlaçlı Banyo",
        description: "Deri hastalıkları için ilaçlı bakım.",
    },
    {
        icon: Home,
        title: "Köpek Oteli",
        description: "Lüks ortamda güvenli ve konforlu konaklama.",
    },
    {
        icon: Heart,
        title: "Tırnak & Pati Bakımı",
        description: "Tırnak kesimi ve düzenli patik bakımı.",
    },
];

export function ServicesGrid() {
    return (
        <section id="hizmetler" className="bg-white py-20">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                {/* Section Header */}
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                        Hizmetlerimiz
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Evcil dostlarınız için kapsamlı bakım hizmetleri sunuyoruz.
                    </p>
                </div>

                {/* Services Grid - 8 items balanced */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-xl border border-border/50 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#076166]/30 hover:shadow-lg"
                        >
                            {/* Icon Container */}
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#FBBD2E]/10 transition-colors group-hover:bg-[#FBBD2E]/20">
                                <service.icon className="h-6 w-6 text-[#FBBD2E]" />
                            </div>

                            {/* Content */}
                            <h3 className="mb-2 text-lg font-semibold text-foreground">
                                {service.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
