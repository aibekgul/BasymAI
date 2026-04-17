"use client";

import { motion } from "framer-motion";
import { Star, Users, Brain, Globe } from "lucide-react";
import { useTranslations } from "next-intl";
import Badge from "@/components/ui/Badge";

const iconConfig = [
  { icon: Star, color: "blue" as const },
  { icon: Users, color: "purple" as const },
  { icon: Brain, color: "blue" as const },
  { icon: Globe, color: "purple" as const },
];

const colorMap = {
  blue: {
    wrap: "bg-basym-sky/40 border-basym-blue/10 hover:bg-basym-sky/60",
    icon: "bg-basym-sky text-basym-blue",
    value: "text-basym-blue",
  },
  purple: {
    wrap: "bg-basym-lavender/40 border-basym-purple/10 hover:bg-basym-lavender/60",
    icon: "bg-basym-lavender text-basym-purple",
    value: "text-basym-purple",
  },
};

export default function StatsSection() {
  const t = useTranslations("stats");

  const items = [
    {
      value: t("ratingValue"),
      label: t("ratingLabel"),
      note: t("ratingNote"),
      ...iconConfig[0],
    },
    {
      value: t("testersValue"),
      label: t("testersLabel"),
      note: t("testersNote"),
      ...iconConfig[1],
    },
    {
      value: t("attacksValue"),
      label: t("attacksLabel"),
      note: t("attacksNote"),
      ...iconConfig[2],
    },
    {
      value: t("countriesValue"),
      label: t("countriesLabel"),
      note: t("countriesNote"),
      ...iconConfig[3],
    },
  ];

  return (
    <section className="bg-white py-14 px-6 md:px-12 border-y border-slate-100/80">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <Badge variant="blue" className="mb-3">
            {t("badge")}
          </Badge>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-2 tracking-tight">
            {t("title")}
          </h2>
          <p className="text-slate-500 text-sm max-w-lg mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-3xl mx-auto">
          {items.map((item, i) => {
            const Icon = item.icon;
            const c = colorMap[item.color];
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.48, delay: i * 0.07 }}
                className={`
                  flex flex-col items-center text-center p-5 rounded-2xl border
                  transition-colors duration-200 cursor-default
                  ${c.wrap}
                `}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${c.icon}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <p
                  className={`text-2xl font-bold tracking-tight leading-none ${c.value}`}
                >
                  {item.value}
                </p>
                <p className="text-xs font-semibold text-slate-700 mt-1.5 leading-tight">
                  {item.label}
                </p>
                <p className="text-xs text-slate-400 mt-0.5 leading-tight">
                  {item.note}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
