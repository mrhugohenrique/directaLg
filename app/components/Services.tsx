"use client";

import React, { useState } from "react";
import { Building2, Cog, BarChart3, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ServiceDetail {
  code: string;
  title: string;
  description: string;
  icon: React.ElementType;
  details: string[];
}

const serviceData: ServiceDetail[] = [
  {
    code: "01",
    title: "Governança Corporativa",
    description:
      "Preparamos organização e pessoas para implantação consistente dos princípios da Governança Corporativa.",
    icon: Building2,
    details: [
      "Implantação da Estrutura Para a Governança",
      "Estruturação da Controladoria e Relatórios Gerenciais",
      "Auditoria de Processos Financeiros",
      "Gestão de Riscos Empresariais",
      "Treinamento e Preparação dos Interessados",
    ],
  },
  {
    code: "02",
    title: "Governança de TI",
    description:
      "Apoiamos todo o processo de implantação da Governança de TI baseado nos frameworks COBIT e ITIL.",
    icon: Cog,
    details: [
      "Desenvolvimento e implantação do Plano Estratégico e Diretor de TI",
      "Treinamento e Preparação Equipe",
      "Auditoria de Compliance com COBIT, ITIL e ISO 27.000",
      "Gestão de riscos em TI",
    ],
  },
  {
    code: "03",
    title: "Planejamento Estratégico",
    description:
      "Orientamos a elaboração do Plano Estratégico por meio de um processo participativo com liderança e áreas-chave.",
    icon: BarChart3,
    details: [
      "Análise Ambiental e Cenários",
      "Análise Interna e da Concorrência",
      "Estruturação e Elaboração do Plano Estratégico",
      "Gestão dos Riscos Empresariais",
      "Acompanhamento e Controle através do Balanced ScoreCard",
    ],
  },
  {
    code: "04",
    title: "Inteligência de Negócios",
    description:
      "Conjunto de soluções de software e serviços para disponibilizar indicadores confiáveis à gestão.",
    icon: BarChart3,
    details: [
      "Revisão de Processos de Trabalho visando automação",
      "Gestão da Inovação",
      "Desenvolvimento de Painéis de Controle",
      "Implantação de Ferramentas de Business Intelligence",
      "Desenvolvimento de Aplicativos para dispositivos móveis",
    ],
  },
  {
    code: "05",
    title: "Estudos Técnicos Específicos",
    description:
      "Confeccionamos de forma modular estudos técnicos, diagnósticos e estruturação de projetos.",
    icon: BookOpen,
    details: [
      "Modelagem de Negócio",
      "Plano de Negócio",
      "Diagnóstico Empresarial",
      "Estudos de Viabilidade Econômico-Financeira",
      "Pesquisas de Mercado",
      "Desenvolvimento e implantação de Sistemas de Custeio",
      "Capacitação profissional",
      "Elaboração de projetos",
      "Captação de recursos – BNDES, BNB, DESENBAHIA, FAPESB, FINEP, CNPQ",
    ],
  },
];

const Services = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="services" className="bg-background-cream py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-bronze">
            Áreas de atuação
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-brand-dark sm:text-4xl">
            Nossos Serviços
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-medium">
            Frentes especializadas para estruturar governança, acelerar processos e orientar
            decisões com base em dados.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceData.map((service, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <article
                key={service.code}
                className="flex flex-col rounded-lg border border-background-warm-dark bg-white p-6 transition-colors hover:border-[#cfc6b6]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tracking-wider text-brand-bronze">
                    {service.code}
                  </span>
                  <service.icon className="h-5 w-5 text-brand-dark" strokeWidth={1.75} />
                </div>

                <h3 className="text-lg font-semibold text-brand-dark">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-medium">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isExpanded}
                  className="mt-6 inline-flex w-full items-center justify-between rounded-md border border-background-warm-dark bg-background-cream px-4 py-2.5 text-sm font-medium text-brand-dark transition-colors hover:bg-background-warm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bronze"
                >
                  <span>{isExpanded ? "Ocultar escopo" : "Ver entregas"}</span>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-brand-medium" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-brand-medium" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-4 space-y-2 border-t border-background-warm-dark pt-4 text-sm text-brand-medium">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-bronze"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
