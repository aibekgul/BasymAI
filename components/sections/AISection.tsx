"use client";

import { motion } from "framer-motion";
import { Brain, GitBranch, Activity, BarChart3, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Badge from "@/components/ui/Badge";

const capabilityIcons = [GitBranch, Activity, BarChart3];
const capabilityKeys = ["c1", "c2", "c3"] as const;
const pillarKeys = ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"] as const;
const dayKeys = ["d1", "d2", "d3", "d4", "d5", "d6", "d7"] as const;
const barHeights = [30, 45, 38, 62, 55, 72, 65];

export default function AISection() {
  const t = useTranslations("ai");

  return (
    <section
      className="bg-slate-900 section-padding overflow-hidden relative"
      id="ai"
    >
      {/* Decorative glow */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-radial from-basym-purple/20 to-transparent pointer-events-none"
      />

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="purple" className="mb-4">
            {t("badge")}
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 text-balance">
            {t("title").split(" ").slice(0, -1).join(" ")}{" "}
            <span className="gradient-text">
              {t("title").split(" ").slice(-1)[0]}
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — capabilities */}
          <div className="flex flex-col gap-6">
            {capabilityKeys.map((key, i) => {
              const Icon = capabilityIcons[i];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex gap-5 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/8 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-basym-purple/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-basym-purple" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1.5">
                      {t(`${key}Title`)}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {t(`${key}Body`)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right — model visual */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-basym-purple/10 p-8"
          >
            {/* Model header */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-basym-blue to-basym-purple flex items-center justify-center shadow-lg shadow-basym-purple/30">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">{t("modelTitle")}</p>
                <p className="text-xs text-slate-400">{t("modelVersion")}</p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                {t("modelStatus")}
              </span>
            </div>

            {/* Signals list */}
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-4 font-semibold">
              {t("signalsLabel")}
            </p>
            <div className="grid grid-cols-2 gap-2 mb-8">
              {pillarKeys.map((key) => (
                <div
                  key={key}
                  className="flex items-center gap-2 text-sm text-slate-300"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-basym-blue flex-shrink-0" />
                  {t(key)}
                </div>
              ))}
            </div>

            {/* Risk score mock */}
            <div className="rounded-xl bg-black/20 border border-white/10 p-5">
              <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-widest">
                {t("riskLabel")}
              </p>
              <div className="flex items-end gap-3 mb-4">
                <span className="text-5xl font-bold text-white">
                  {t("riskScore")}
                </span>
                <span className="text-basym-purple text-lg font-medium mb-1">
                  {t("riskMax")}
                </span>
                <span className="ml-auto text-sm text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1.5 rounded-full">
                  {t("riskStatus")}
                </span>
              </div>

              {/* Bar chart */}
              <div className="flex items-end gap-1.5 h-12">
                {barHeights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.6 + i * 0.05,
                      ease: "easeOut",
                    }}
                    style={{ height: `${h}%`, originY: 1 }}
                    className={`flex-1 rounded-t-sm ${
                      i === 5 ? "bg-basym-purple" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-slate-600">
                {dayKeys.map((key, i) => (
                  <span
                    key={key}
                    className={i === 5 ? "text-basym-purple" : ""}
                  >
                    {t(key)}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
