"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/data/locales";

const stack = [
  {
    category: "Front-end",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Redux",
      "Zustand",
    ],
  },
  {
    category: "Testing",
    items: ["Jest", "React Testing Library", "Cypress", "Playwright", "Vitest"],
  },
  {
    category: "Back-end",
    items: ["Node.js", "NestJS", "Express", "GraphQL", "PostgreSQL", "Prisma"],
  },
  {
    category: "DevOps & Tools",
    items: ["Docker", "AWS", "CI/CD", "Git", "Vercel", "Figma"],
  },
];

export default function Stack() {
  const { language } = useLanguage();
  const t = dictionary[language];

  return (
    <section id="stack" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t.stack.title} <span className="text-accent">{t.stack.tools}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t.stack.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stack.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-secondary/50 border border-white/5 hover:border-primary/20 transition-colors"
            >
              <h3 className="text-lg font-bold font-heading mb-4 text-primary bg-primary/10 w-fit px-3 py-1 rounded-full">
                {category.category}
              </h3>
              <ul className="space-y-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-text-secondary hover:text-text transition-colors"
                  >
                    <Check size={14} className="text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
