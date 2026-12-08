"use client";

import React from "react";
import { Briefcase, Users, Lightbulb, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

interface AboutCard {
  code: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const aboutData: AboutCard[] = [
  {
    code: "01",
    title: "25 Anos de Experiência",
    description:
      "Há 25 anos oferecendo soluções corporativas personalizadas que impulsionam a inovação em produtos, sistemas e processos, garantindo continuidade e solidez aos negócios.",
    icon: Briefcase,
  },
  {
    code: "02",
    title: "Inovação e Agilidade",
    description:
      "Atendimento ágil e estruturado para transformar gargalos operacionais em vantagens competitivas mensuráveis.",
    icon: Lightbulb,
  },
  {
    code: "03",
    title: "Equipe Especializada",
    description:
      "Executivos e especialistas certificados com sólida vivência em gestão empresarial, controladoria e estudos técnicos.",
    icon: Users,
  },
  {
    code: "04",
    title: "Soluções Personalizadas",
    description:
      "Projetos desenhados de forma modular conforme o estágio de maturidade, estrutura societária e metas de cada organização.",
    icon: CheckCircle,
  },
];

const About = () => {
  return (
    <section id="about" className="border-y border-background-warm-dark bg-background-warm py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-bronze">
            Sobre a L&amp;G Directa
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-brand-dark sm:text-4xl">
            Estrutura executiva para negócios que exigem continuidade.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-medium">
            Atuamos na transformação organizacional e tecnológica das empresas, conectando
            governança, planejamento e dados gerenciais em resultados práticos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {aboutData.map((card, index) => (
            <motion.article
              key={card.code}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex flex-col justify-between rounded-lg border border-background-warm-dark bg-white p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tracking-wider text-brand-bronze">
                    {card.code}
                  </span>
                  <card.icon className="h-5 w-5 text-brand-medium" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-brand-dark">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-medium">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
