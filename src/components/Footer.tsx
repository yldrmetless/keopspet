"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

const footerLinks = {
    hizmetler: [
        { name: "Traş", href: "#hizmetler" },
        { name: "Banyo", href: "#hizmetler" },
        { name: "Köpek Oteli", href: "#kopek-oteli" },
        { name: "Diğer Bakımlar", href: "#hizmetler" },
    ],
    kurumsal: [
        { name: "Hakkımızda", href: "#" },
        { name: "Ekibimiz", href: "#" },
        { name: "Kariyer", href: "#" },
    ],
    iletisim: [
        { name: "Sosyal Medya", href: "#" },
        { name: "Alt Üstüğü Butiken", href: "#" },
        { name: "info@keops.com", href: "mailto:info@keops.com" },
    ],
};

function DynamicYear() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    // Return empty during SSR to avoid hydration mismatch
    if (year === null) {
        return <span>© KEOPS Pet Kuaför. Tüm hakları saklıdır.</span>;
    }

    return (
        <span>© {year} KEOPS Pet Kuaför. Tüm hakları saklıdır.</span>
    );
}

export function Footer() {
    return (
        <footer className="border-t border-border/40 bg-white">
            <div className="container mx-auto max-w-7xl px-4 py-12 md:px-6">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Column 1: Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <Image src="/logo.png" alt="KEOPS Logo" width={75} height={75} />
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Evcil dostlarınız için hijyenik ve en kaliteli bakım hizmetleri.
                            İzmir&apos;de ve çevresinde güvenle tercih edilen pet kuaför.
                        </p>
                    </div>

                    {/* Column 2: Hizmetlerimiz */}
                    <div>
                        <h4 className="mb-4 font-semibold text-foreground">Hizmetlerimiz</h4>
                        <ul className="space-y-2">
                            {footerLinks.hizmetler.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-[#076166]"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Kurumsal */}
                    <div>
                        <h4 className="mb-4 font-semibold text-foreground">Kurumsal</h4>
                        <ul className="space-y-2">
                            {footerLinks.kurumsal.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-[#076166]"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: İletişim */}
                    <div>
                        <h4 className="mb-4 font-semibold text-foreground">İletişim</h4>
                        <ul className="space-y-2">
                            {footerLinks.iletisim.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-[#076166]"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-8 md:flex-row">
                    {/* Dynamic Copyright */}
                    <p className="text-sm text-muted-foreground">
                        <DynamicYear />
                    </p>

                    {/* Social Media Icons */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="#"
                            className="text-muted-foreground transition-colors hover:text-[#076166]"
                            aria-label="Facebook"
                        >
                            <Facebook className="h-5 w-5" />
                        </Link>
                        <Link
                            href="#"
                            className="text-muted-foreground transition-colors hover:text-[#076166]"
                            aria-label="Instagram"
                        >
                            <Instagram className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
