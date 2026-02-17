import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "KEOPS Pet Kuaför | İzmir'de Profesyonel Pet Bakım Hizmetleri",
  description:
    "İzmir'de evcil dostlarınız için hijyenik, güvenli ve profesyonel bakımın adresi. Köpek ve kedi traşı, banyo, köpek oteli ve daha fazlası.",
  keywords: [
    "pet kuaför",
    "köpek kuaförü",
    "kedi bakımı",
    "İzmir pet",
    "köpek oteli",
    "evcil hayvan bakımı",
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "KEOPS Pet Kuaför | İzmir",
    description: "Profesyonel pet bakım hizmetleri",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
