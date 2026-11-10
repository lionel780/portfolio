import type { Metadata } from "next";
import { JetBrains_Mono, Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bolemen Bissouken Vinny — Développeur Mobile Dart & Flutter",
  description:
    "Portfolio de Bolemen Bissouken Vinny, développeur mobile de niveau intermédiaire spécialisé en Dart et Flutter, avec des compétences web en React et Laravel. Licence en Génie Logiciel, certifications en cybersécurité et en intelligence artificielle, expérience remote.",
  keywords: [
    "Bolemen Bissouken Vinny",
    "développeur mobile",
    "Dart",
    "Flutter",
    "iOS",
    "Android",
    "React",
    "Laravel",
    "Next.js",
    "TypeScript",
    "Firebase",
    "cybersécurité",
    "intelligence artificielle",
    "génie logiciel",
    "Cameroun",
    "portfolio",
  ],
  authors: [{ name: "Bolemen Bissouken Vinny" }],
  openGraph: {
    title: "Bolemen Bissouken Vinny — Développeur Mobile Dart & Flutter",
    description:
      "Développeur mobile intermédiaire, Dart & Flutter. Licence en Génie Logiciel, certifications en cybersécurité et IA, expérience en remote.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bolemen Bissouken Vinny — Développeur Mobile Dart & Flutter",
    description:
      "Développeur mobile intermédiaire, Dart & Flutter. Licence en Génie Logiciel, certifications en Développement web cybersécurité et IA.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${oswald.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
