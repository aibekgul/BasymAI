import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";

const locales = ["en", "ru", "kk", "tr", "uz"] as const;

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BasymAI — AI-Powered Migraine Intelligence",
  description:
    "Track, understand, and predict your migraines with BasymAI. Smart logging, AI trigger detection, and predictive attack modeling — all in one place.",
  keywords: [
    "migraine tracker",
    "AI health",
    "headache diary",
    "migraine prediction",
    "trigger detection",
  ],
  openGraph: {
    title: "BasymAI — AI-Powered Migraine Intelligence",
    description:
      "Stop guessing. Start understanding your migraines with AI-powered pattern recognition.",
    type: "website",
  },
};

export function generateStaticParams() {
  return [
    { locale: "en" },
    { locale: "ru" },
    { locale: "kk" },
    { locale: "tr" },
    { locale: "uz" },
  ];
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable}>
      <body className="font-sans bg-white">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
