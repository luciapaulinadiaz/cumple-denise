import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://araceli.lamesachica.com"),
  title: "Mis 25 Años - Denu",
  description: "18 de Abril 2026 - Celebra conmigo mis 25 años",
  icons: {
    icon: {
      url: "/icon.svg",
      type: "image/svg+xml",
    },
  },
  openGraph: {
    title: "Mis 25 Años - Denu",
    description: "18 de Abril 2026 - Celebra conmigo mis 25 años",
    images: ["/og_image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mis 25 Años - Denu",
    description: "18 de Abril 2026 - Celebra conmigo mis 25 años",
    images: ["/og_image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
