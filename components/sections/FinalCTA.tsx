"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";

const perkKeys = ["perk1", "perk2", "perk3", "perk4"] as const;

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const t = useTranslations("cta");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || !email.includes(".")) {
      setError(t("emailError"));
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section
      className="bg-cta-gradient section-padding overflow-hidden relative"
      id="cta"
    >
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-[-20%] left-[-8%] w-[400px] h-[400px] rounded-full bg-black/10 pointer-events-none"
      />

      <div className="container-max relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center mb-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-5 text-balance"
          >
            {t("title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="text-lg text-white/75 mb-10 leading-relaxed"
          >
            {t("description")}
          </motion.p>

          {/* Email form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-6">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-white" />
                </div>
                <p className="text-xl font-semibold text-white">
                  {t("successTitle")}
                </p>
                <p className="text-white/70 text-sm max-w-xs">
                  {t("successDescription")}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder={t("emailPlaceholder")}
                    aria-label={t("emailPlaceholder")}
                    className={`
                      w-full px-5 py-3.5 rounded-xl bg-white/15 backdrop-blur-sm
                      text-white placeholder-white/50 border
                      focus:outline-none focus:ring-2 focus:ring-white/40
                      transition-all duration-200 text-sm
                      ${
                        error
                          ? "border-red-400/60"
                          : "border-white/25 hover:border-white/40"
                      }
                    `}
                  />
                  {error && (
                    <p className="text-red-200 text-xs mt-1.5 text-left">
                      {error}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  variant="secondary"
                  size="md"
                  className="bg-white text-basym-purple hover:bg-basym-lavender whitespace-nowrap"
                >
                  {t("ctaButton")}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            )}
          </motion.div>

          {/* Perks */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-x-6 gap-y-2.5 mt-8"
          >
            {perkKeys.map((key) => (
              <li
                key={key}
                className="flex items-center gap-1.5 text-sm text-white/70"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-white/50 flex-shrink-0" />
                {t(key)}
              </li>
            ))}
          </motion.ul>

          {/* Privacy note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="flex items-center justify-center gap-1.5 mt-8 text-xs text-white/40"
          >
            <Lock className="w-3 h-3" />
            {t("privacyNote")}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
