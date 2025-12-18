"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/data/locales";

export default function Hero() {
  const { language } = useLanguage();
  const t = dictionary[language];

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-10 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="container mx-auto z-10 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium font-mono mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            {t.hero.available}
          </motion.div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading tracking-tight mb-6">
            {t.hero.greeting}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Elton Souza
            </span>
          </h1>

          <div className="mb-8">
            <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm font-bold inline-block">
              {t.hero.tagline}
            </span>
          </div>

          <p className="text-xl md:text-2xl text-text-secondary leading-relaxed mb-8 max-w-2xl mx-auto md:mx-0">
            {t.hero.role}.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <Link
              href="#projects"
              className="px-8 py-4 bg-primary text-secondary font-bold rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center group"
            >
              {t.hero.viewProjects}
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="#contact"
              className="px-8 py-4 bg-white/5 text-text border border-white/10 rounded-lg hover:bg-white/10 transition-colors w-full sm:w-auto justify-center flex items-center"
            >
              {t.hero.contactMe}
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center md:justify-start gap-6 text-text-secondary">
            <a
              href="https://github.com/notlesz"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors transform hover:scale-110 duration-200"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/elton-souza-br/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors transform hover:scale-110 duration-200"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:elton.souza1515@gmail.com"
              className="hover:text-primary transition-colors transform hover:scale-110 duration-200"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex-1 relative"
        >
          <div className="relative w-full aspect-square max-w-[500px] mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl opacity-50 animate-pulse" />
            <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-4 rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full bg-secondary/80 rounded-2xl flex items-center justify-center border border-white/5">
                <code className="text-left p-6 font-mono text-sm leading-relaxed text-text-secondary">
                  <span className="text-accent">const</span>{" "}
                  <span className="text-primary">developer</span> = {"{"} <br />
                  &nbsp;&nbsp;name:{" "}
                  <span className="text-green-400">
                    &quot;Elton Souza&quot;
                  </span>
                  ,<br />
                  &nbsp;&nbsp;role:{" "}
                  <span className="text-green-400">
                    &quot;Software Engineer&quot;
                  </span>
                  ,<br />
                  &nbsp;&nbsp;company:{" "}
                  <span className="text-green-400">
                    &quot;Mercado Livre&quot;
                  </span>
                  ,<br />
                  &nbsp;&nbsp;skills: [<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="text-green-400">&quot;React&quot;</span>,
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="text-green-400">&quot;Next.js&quot;</span>,
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="text-green-400">&quot;TypeScript&quot;</span>
                  <br />
                  &nbsp;&nbsp;]
                  <br />
                  {"}"};
                </code>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
