import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "ALEC K. — Fullstack · Data/ML · Électronique · IoT",
    template: "%s | ALEC K.",
  },
  description:
    "Portfolio multidisciplinaire — Développement fullstack web/mobile/logiciel, Data Science / ML, IoT, Électronique et systèmes embarqués.",
  openGraph: {
    title: "ALEC K. — Portfolio Multidisciplinaire",
    description:
      "Développeur fullstack, Data/ML Engineer, Electronicien, IoT Architect",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
