"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { Globe, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const locales = [
  { code: "en", label: "English", short: "EN" },
  { code: "ru", label: "Русский", short: "RU" },
  { code: "kk", label: "Қазақша", short: "KK" },
  { code: "tr", label: "Türkçe", short: "TR" },
  { code: "uz", label: "O'zbek", short: "UZ" },
];

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLocaleChange = (locale: string) => {
    const segments = pathname.split("/");
    segments[1] = locale;
    router.push(segments.join("/"));
    setOpen(false);
  };

  const current = locales.find((l) => l.code === currentLocale) ?? locales[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/80 border border-slate-200/80 text-sm font-semibold text-slate-700 hover:bg-basym-sky hover:border-basym-blue/30 transition-all duration-200 shadow-sm backdrop-blur-sm select-none"
      >
        <Globe className="w-3.5 h-3.5 text-basym-blue flex-shrink-0" />
        <span className="tracking-wide">{current.short}</span>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="absolute right-0 top-full mt-2 w-40 rounded-xl bg-white border border-slate-100 shadow-lg shadow-slate-200/60 overflow-hidden z-50"
          >
            {locales.map((locale) => {
              const isActive = locale.code === currentLocale;
              return (
                <li
                  key={locale.code}
                  role="option"
                  aria-selected={isActive}
                >
                  <button
                    onClick={() => handleLocaleChange(locale.code)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left
                      transition-colors duration-150
                      ${
                        isActive
                          ? "bg-basym-sky text-basym-blue font-semibold"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                      }
                    `}
                  >
                    <span className="w-6 text-xs font-mono font-bold text-slate-400 flex-shrink-0">
                      {locale.short}
                    </span>
                    <span className="flex-1">{locale.label}</span>
                    {isActive && (
                      <Check className="w-3.5 h-3.5 text-basym-blue flex-shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
