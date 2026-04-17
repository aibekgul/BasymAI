"use client";

import { Brain, Twitter, Github, Linkedin } from "lucide-react";
import { useTranslations } from "next-intl";

const socials = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  const t = useTranslations("footer");

  const footerLinks = {
    [t("product")]: [
      { label: t("featuresLink"), href: "#features" },
      { label: t("howItWorksLink"), href: "#how-it-works" },
      { label: t("aiLink"), href: "#ai" },
      { label: t("joinBetaLink"), href: "#cta" },
    ],
    [t("company")]: [
      { label: t("aboutLink"), href: "#" },
      { label: t("blogLink"), href: "#" },
      { label: t("careersLink"), href: "#" },
      { label: t("pressLink"), href: "#" },
    ],
    [t("legal")]: [
      { label: t("privacyLink"), href: "#" },
      { label: t("termsLink"), href: "#" },
      { label: t("hipaaLink"), href: "#" },
      { label: t("cookieLink"), href: "#" },
    ],
  };

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="container-max px-6 md:px-12 py-16">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-12 border-b border-slate-800">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-basym-blue to-basym-purple flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Basym<span className="gradient-text">AI</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              {t("description")}
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-basym-purple/30 hover:text-basym-purple transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm hover:text-basym-blue transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} BasymAI. {t("copyright")}
          </p>
          <p className="text-xs text-slate-500">{t("madeWith")}</p>
        </div>
      </div>
    </footer>
  );
}
