"use client";

import { motion } from "framer-motion";

import { Code2, Cpu, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/data/locales";

export default function About() {
  const { language } = useLanguage();
  const t = dictionary[language];

  const cards = [
    {
      icon: <Code2 className="w-8 h-8 text-primary" />,
      title: t.about.cards.development.title,
      description: t.about.cards.development.description,
    },
    {
      icon: <Cpu className="w-8 h-8 text-accent" />,
      title: t.about.cards.performance.title,
      description: t.about.cards.performance.description,
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: t.about.cards.scalability.title,
      description: t.about.cards.scalability.description,
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-primary">
              {t.about.title}
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              {t.about.description1}
            </p>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              {t.about.bio}
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              {t.about.description2}
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="mb-6 p-4 rounded-full bg-secondary w-fit border border-white/5 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading">
                {card.title}
              </h3>
              <p className="text-text-secondary">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
