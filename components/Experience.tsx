"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Briefcase } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/data/locales";

import { Dictionary } from "@/types";

export default function Experience() {
  const { language } = useLanguage();
  const t = dictionary[language];
  const experiences = t.experience.items;

  return (
    <section
      id="experience"
      className="py-20 md:py-32 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t.experience.title}{" "}
            <span className="text-accent">{t.experience.professional}</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} exp={exp} index={index} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({
  exp,
  index,
  t,
}: {
  exp: Dictionary["experience"]["items"][0];
  index: number;
  t: Dictionary;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="relative pl-8 md:pl-0"
    >
      {/* Timeline Line */}
      <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 last:bottom-auto last:h-full pb-16" />

      <div
        className={`flex flex-col md:flex-row gap-8 mb-16 relative ${
          index % 2 === 0 ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Timeline Dot */}
        <div className="absolute left-[-5px] md:left-[50%] top-0 w-3 h-3 rounded-full bg-primary md:-translate-x-1.5 shadow-[0_0_10px_rgba(34,211,238,0.5)] z-10 box-content border-4 border-background" />

        <div className="flex-1 md:w-1/2" />

        <div
          className={`flex-1 md:w-1/2 ${
            index % 2 === 0 ? "md:text-right" : "md:text-left"
          }`}
        >
          <div
            className={`bg-secondary/50 border border-white/5 p-6 rounded-2xl hover:border-primary/30 transition-colors ${
              index % 2 === 0 ? "md:mr-8" : "md:ml-8"
            }`}
          >
            <div
              className={`flex flex-col gap-2 mb-4 ${
                index % 2 === 0 ? "md:items-end" : "md:items-start"
              }`}
            >
              <span className="text-primary font-mono text-sm">
                {exp.period}
              </span>
              <h3 className="text-2xl font-bold text-text">{exp.role}</h3>
              <div className="flex items-center gap-2 text-text-secondary">
                <Briefcase size={16} />
                <span className="font-medium">{exp.company}</span>
              </div>
            </div>

            <div
              className={`relative overflow-hidden transition-all duration-300 ${
                isExpanded
                  ? "max-h-96 opacity-100 mb-4"
                  : "max-h-0 opacity-0 mb-0"
              }`}
            >
              <p className="text-text-secondary leading-relaxed">
                {exp.description}
              </p>
            </div>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-primary text-sm font-medium hover:underline mb-4 inline-block"
            >
              {isExpanded ? t.experience.readLess : t.experience.readMore}
            </button>

            <div
              className={`flex flex-wrap gap-2 ${
                index % 2 === 0 ? "md:justify-end" : "md:justify-start"
              }`}
            >
              {exp.skills.map((skill: string) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-primary border border-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
