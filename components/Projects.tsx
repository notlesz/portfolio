"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/data/locales";

export default function Projects() {
  const { language } = useLanguage();
  const t = dictionary[language];
  const projects = t.projects.items;

  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t.projects.title}{" "}
            <span className="text-primary">{t.projects.recent}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t.projects.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background border border-white/5 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 group flex flex-col h-full"
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-white/5 flex items-center justify-center border-b border-white/5 group-hover:bg-white/10 transition-colors">
                <Folder
                  size={48}
                  className="text-white/20 group-hover:text-primary/50 transition-colors"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-secondary text-sm mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 bg-secondary rounded text-text-secondary border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.problem && (
                  <div className="mb-4">
                    <h4 className="text-sm font-bold text-accent mb-1">
                      {t.projects.problem}
                    </h4>
                    <p className="text-text-secondary text-sm">
                      {project.problem}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-primary mb-1">
                      {t.projects.solution}
                    </h4>
                    <p className="text-text-secondary text-sm">
                      {project.solution}
                    </p>
                  </div>
                )}

                <div className="flex items-center gap-4 mt-auto">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-text hover:text-primary transition-colors"
                    >
                      <Github size={16} />
                      {t.projects.code}
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-text hover:text-primary transition-colors"
                    >
                      <ExternalLink size={16} />
                      {t.projects.demo}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/notlesz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary border border-white/10 rounded-lg hover:bg-white/5 transition-colors text-text"
          >
            <Github size={20} />
            {t.projects.viewAll}
          </a>
        </div>
      </div>
    </section>
  );
}
