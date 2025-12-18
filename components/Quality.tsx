"use client";

import { motion } from "framer-motion";
import { CheckCircle, Award, Zap, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/data/locales";

export default function Quality() {
  const { language } = useLanguage();
  const t = dictionary[language];

  const principles = [
    {
      icon: <CheckCircle className="w-6 h-6 text-primary" />,
      title: t.quality.items.tests.title,
      description: t.quality.items.tests.desc,
    },
    {
      icon: <Zap className="w-6 h-6 text-accent" />,
      title: t.quality.items.performance.title,
      description: t.quality.items.performance.desc,
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: t.quality.items.cleanCode.title,
      description: t.quality.items.cleanCode.desc,
    },
    {
      icon: <Award className="w-6 h-6 text-accent" />,
      title: t.quality.items.accessibility.title,
      description: t.quality.items.accessibility.desc,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t.quality.title}{" "}
            <span className="text-primary">{t.quality.bestPractices}</span>
          </h2>
          <p className="text-text-secondary max-w-3xl mx-auto">
            {t.quality.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {principles.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4 p-6 rounded-xl bg-background border border-white/5 hover:border-accent/30 transition-colors"
            >
              <div className="p-2 bg-secondary rounded-lg shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading mb-2">
                  {item.title}
                </h3>
                <p className="text-text-secondary">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
