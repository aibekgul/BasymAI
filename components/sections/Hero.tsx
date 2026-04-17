"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const t = useTranslations("hero");

  const stats = [
    { value: t("stat1Value"), label: t("stat1Label") },
    { value: t("stat2Value"), label: t("stat2Label") },
    { value: t("stat3Value"), label: t("stat3Label") },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="absolute top-[-10%] right-[-5%] w-[560px] h-[560px] rounded-full bg-gradient-radial from-basym-purple/20 to-transparent animate-float pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-[-15%] left-[-8%] w-[480px] h-[480px] rounded-full bg-gradient-radial from-basym-blue/15 to-transparent animate-float-delay pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute top-[40%] left-[35%] w-[320px] h-[320px] rounded-full bg-gradient-radial from-basym-lavender/40 to-transparent animate-float pointer-events-none"
      />

      <div className="container-max section-padding relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex justify-center mb-6"
          >
            <Badge variant="purple">
              <Sparkles className="w-3 h-3" />
              {t("badge")}
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-7xl font-bold leading-[1.08] tracking-tight text-balance mb-6"
          >
            {t("headline1")}{" "}
            <span className="gradient-text block">{t("headline2")}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-xl md:text-2xl font-medium text-slate-500 mb-4 tracking-wide"
          >
            {t("subheadline")}
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            {t("description")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <Button variant="primary" size="lg">
              {t("ctaPrimary")}
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="lg">
              {t("ctaSecondary")}
            </Button>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-center gap-2 text-sm text-slate-400 mb-16"
          >
            <ShieldCheck className="w-4 h-4 text-basym-blue flex-shrink-0" />
            {t("trust")}
          </motion.div>

          {/* Stats strip */}
          <motion.div
            custom={6}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 gap-4 max-w-lg mx-auto"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/70 backdrop-blur-sm rounded-2xl px-4 py-5 border border-white/80 shadow-card"
              >
                <p className="text-2xl md:text-3xl font-bold gradient-text">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500 mt-1 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"
      />
    </section>
  );
}
