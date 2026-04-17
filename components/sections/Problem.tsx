"use client";

import { motion } from "framer-motion";
import {
  ClipboardX,
  CloudRain,
  Clock3,
  Layers,
  HelpCircle,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Badge from "@/components/ui/Badge";

const problemIcons = [ClipboardX, CloudRain, Clock3, Layers, HelpCircle];
const problemKeys = ["p1", "p2", "p3", "p4", "p5"] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Problem() {
  const t = useTranslations("problem");

  return (
    <section className="bg-white section-padding" id="problem">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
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

        {/* Problem cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {problemKeys.map((key, idx) => {
            const Icon = problemIcons[idx];
            const isLast = idx === problemKeys.length - 1;
            return (
              <motion.div
                key={key}
                variants={cardVariants}
                className={`
                  card-base p-7 bg-gradient-to-br from-white to-basym-sky/30
                  ${isLast ? "md:col-span-2 lg:col-span-1" : ""}
                `}
              >
                <div className="w-11 h-11 rounded-xl bg-basym-sky flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-basym-blue" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2.5">
                  {t(`${key}Title`)}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {t(`${key}Body`)}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Accent callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 mx-auto max-w-3xl rounded-2xl bg-gradient-to-r from-basym-sky to-basym-lavender p-8 text-center border border-basym-blue/10"
        >
          <p className="text-lg md:text-xl font-semibold text-slate-700 leading-relaxed">
            {t("callout")
              .split("BasymAI")
              .map((part, i, arr) =>
                i < arr.length - 1 ? (
                  <span key={i}>
                    {part}
                    <span className="gradient-text">BasymAI</span>
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
