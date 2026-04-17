"use client";

import { motion } from "framer-motion";
import { PenLine, Cpu, BellRing, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Badge from "@/components/ui/Badge";

type Color = "blue" | "purple";

const stepMeta: Array<{
  icon: React.ElementType;
  color: Color;
  key: string;
  number: string;
}> = [
  { icon: PenLine, color: "blue", key: "s1", number: "01" },
  { icon: Cpu, color: "purple", key: "s2", number: "02" },
  { icon: BellRing, color: "blue", key: "s3", number: "03" },
];

const colorMap = {
  blue: {
    number: "text-basym-blue",
    icon: "bg-basym-sky text-basym-blue",
    callout: "bg-basym-sky text-basym-blue",
  },
  purple: {
    number: "text-basym-purple",
    icon: "bg-basym-lavender text-basym-purple",
    callout: "bg-basym-lavender text-basym-purple",
  },
};

const metricKeys = ["m1", "m2", "m3", "m4"] as const;

export default function HowItWorks() {
  const t = useTranslations("howItWorks");

  const steps = stepMeta.map((s) => ({
    ...s,
    title: t(`${s.key}Title`),
    desc: t(`${s.key}Desc`),
    callout: t(`${s.key}Callout`),
  }));

  const metrics = metricKeys.map((key) => ({
    value: t(`${key}Value`),
    label: t(`${key}Label`),
  }));

  return (
    <section className="bg-white section-padding" id="how-it-works">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <Badge variant="blue" className="mb-4">
            {t("badge")}
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-5 text-balance">
            {t("title").split(" ").slice(0, -1).join(" ")}{" "}
            <span className="gradient-text">
              {t("title").split(" ").slice(-1)[0]}
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          <div
            aria-hidden
            className="hidden lg:block absolute top-14 left-0 right-0 h-px bg-gradient-to-r from-transparent via-basym-blue/20 to-transparent"
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const c = colorMap[step.color];
              return (
                <motion.div
                  key={step.key}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex flex-col"
                >
                  {/* Step icon + number */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-4xl font-black ${c.number} opacity-30`}
                    >
                      {step.number}
                    </span>
                    {i < steps.length - 1 && (
                      <ArrowRight
                        className="hidden lg:block ml-auto w-4 h-4 text-slate-300"
                        aria-hidden
                      />
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-slate-800 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-sm mb-5 flex-1">
                    {step.desc}
                  </p>

                  <div
                    className={`inline-flex self-start items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${c.callout}`}
                  >
                    {step.callout}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {metrics.map((item) => (
            <div
              key={item.label}
              className="text-center p-5 rounded-2xl bg-basym-sky/40 border border-basym-blue/10"
            >
              <p className="text-2xl font-bold gradient-text mb-1">
                {item.value}
              </p>
              <p className="text-xs text-slate-500 leading-tight">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
