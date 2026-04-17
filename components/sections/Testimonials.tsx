"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useTranslations } from "next-intl";
import Badge from "@/components/ui/Badge";

const testimonialMeta = [
  {
    key: "t1",
    avatar: "AK",
    avatarColor: "from-basym-blue to-basym-purple",
    stars: 5,
  },
  {
    key: "t2",
    avatar: "PS",
    avatarColor: "from-basym-purple to-indigo-500",
    stars: 5,
  },
  {
    key: "t3",
    avatar: "TR",
    avatarColor: "from-teal-400 to-basym-blue",
    stars: 5,
  },
];

const socialProofKeys = ["sp1", "sp2", "sp3", "sp4"] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Testimonials() {
  const t = useTranslations("testimonials");

  const testimonials = testimonialMeta.map((m) => ({
    ...m,
    name: t(`${m.key}Name`),
    role: t(`${m.key}Role`),
    location: t(`${m.key}Location`),
    headline: t(`${m.key}Headline`),
    body: t(`${m.key}Body`),
    tag: t(`${m.key}Tag`),
  }));

  const socialProof = socialProofKeys.map((key) => ({
    metric: t(`${key}Value`),
    label: t(`${key}Label`),
  }));

  return (
    <section
      className="bg-basym-lavender/30 section-padding"
      id="testimonials"
    >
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
          <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.key}
              variants={cardVariants}
              className="card-base p-7 bg-white flex flex-col"
            >
              <Quote className="w-8 h-8 text-basym-purple/20 mb-4" />

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: testimonial.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <h3 className="text-base font-semibold text-slate-800 mb-3 leading-snug">
                &ldquo;{testimonial.headline}&rdquo;
              </h3>

              <p className="text-sm text-slate-500 leading-relaxed flex-1 mb-6">
                {testimonial.body}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                >
                  {testimonial.avatar}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {testimonial.role} · {testimonial.location}
                  </p>
                </div>
                <span className="ml-auto text-xs text-basym-blue bg-basym-sky px-2.5 py-1 rounded-full flex-shrink-0 hidden sm:block">
                  {testimonial.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-4"
        >
          {socialProof.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-2xl font-bold gradient-text">{item.metric}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
