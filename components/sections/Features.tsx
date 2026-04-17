"use client";

import { motion } from "framer-motion";
import { PenLine, Zap, TrendingUp, FileText, Lightbulb } from "lucide-react";
import { useTranslations } from "next-intl";
import Badge from "@/components/ui/Badge";

type Color = "blue" | "purple";

const featureMeta: Array<{
  icon: React.ElementType;
  color: Color;
  key: string;
}> = [
  { icon: PenLine, color: "blue", key: "f1" },
  { icon: Zap, color: "purple", key: "f2" },
  { icon: TrendingUp, color: "blue", key: "f3" },
  { icon: FileText, color: "purple", key: "f4" },
  { icon: Lightbulb, color: "blue", key: "f5" },
];

const iconBg: Record<Color, string> = {
  blue: "bg-basym-sky text-basym-blue",
  purple: "bg-basym-lavender text-basym-purple",
};

const pillBg: Record<Color, string> = {
  blue: "bg-basym-sky text-basym-blue",
  purple: "bg-basym-lavender text-basym-purple",
};

const dotBg: Record<Color, string> = {
  blue: "bg-basym-blue",
  purple: "bg-basym-purple",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Features() {
  const t = useTranslations("features");

  const features = featureMeta.map((f) => ({
    ...f,
    title: t(`${f.key}Title`),
    description: t(`${f.key}Desc`),
    highlights: [t(`${f.key}H1`), t(`${f.key}H2`), t(`${f.key}H3`)],
  }));

  return (
    <section className="bg-basym-sky/30 section-padding" id="features">
      <div className="container-max">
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

        {/* Top 2 cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
        >
          {features.slice(0, 2).map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.key}
                variants={cardVariants}
                className="card-base p-8 bg-white"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${iconBg[feature.color]}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed mb-6">
                  {feature.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {feature.highlights.map((h) => (
                    <li
                      key={h}
                      className={`text-xs font-medium px-3 py-1.5 rounded-full ${pillBg[feature.color]}`}
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom 3 cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {features.slice(2).map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.key}
                variants={cardVariants}
                className="card-base p-7 bg-white"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${iconBg[feature.color]}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-5">
                  {feature.description}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {feature.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs text-slate-500"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotBg[feature.color]}`}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
