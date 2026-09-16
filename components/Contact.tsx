"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/data/locales";

export default function Contact() {
  const { language } = useLanguage();
  const t = dictionary[language];

  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-secondary/50 border border-white/5 rounded-3xl p-8 md:p-16 backdrop-blur-sm"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {t.contact.title}
          </h2>
          <p className="text-xl text-text-secondary mb-10">
            {t.contact.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://www.linkedin.com/in/elton-souza-br/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-secondary font-bold rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 group"
            >
              <Linkedin size={20} />
              {t.contact.linkedin}
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

            <a
              href="mailto:elton.souza1515@gmail.com"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 text-text border border-white/10 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              {t.contact.email}
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-text-secondary text-sm">
            <p>
              © {new Date().getFullYear()} Elton Souza. {t.contact.rights}
            </p>
            <div className="flex gap-6">
              <a
                href="https://github.com/notlesz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
