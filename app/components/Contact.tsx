"use client";

import React, { useState } from "react";
import { Phone, Mail, User, Send, CheckCircle2, MapPin } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";

interface ContactInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
}

const contactData: ContactInfo[] = [
  {
    name: "Haroldo Peon",
    title: "Diretor",
    phone: "+55 71 99904-0095",
    email: "hpeon@lgdirecta.com.br",
  },
  {
    name: "Cristina Argiles",
    title: "Consultora",
    phone: "+55 71 99116-8267",
    email: "cristina@lgdirecta.com.br",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="border-t border-background-warm-dark bg-background-warm py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-bronze">
            Contato direto
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-brand-dark sm:text-4xl">
            Entre em Contato
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-medium">
            Converse diretamente com nossa liderança técnica sobre governança, planejamento ou
            projetos de inteligência de negócios.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {contactData.map((contact) => (
              <div
                key={contact.email}
                className="rounded-lg border border-background-warm-dark bg-white p-6"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-brand-dark">{contact.name}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-brand-bronze">
                    {contact.title}
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 text-brand-medium transition-colors hover:text-brand-dark"
                  >
                    <Phone className="h-4 w-4 text-brand-light" />
                    <span className="font-mono text-[13px] tabular-nums">{contact.phone}</span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2.5 text-brand-medium transition-colors hover:text-brand-dark"
                  >
                    <Mail className="h-4 w-4 text-brand-light" />
                    <span>{contact.email}</span>
                  </a>
                </div>
              </div>
            ))}

            <div className="flex items-center gap-3 rounded-lg border border-background-warm-dark bg-background-cream px-5 py-4 text-sm text-brand-medium">
              <MapPin className="h-4 w-4 shrink-0 text-brand-bronze" />
              <span>Salvador, Bahia — atendimento presencial e remoto em todo o Brasil.</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-background-warm-dark bg-white p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-brand-dark">Envie uma Mensagem</h3>
              <p className="mt-1 text-sm text-brand-medium">
                Descreva o contexto da sua empresa para direcionarmos o atendimento.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2.5 rounded-md border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 text-sm text-[#166534]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Mensagem registrada. Para retorno imediato, utilize também os telefones ou
                    e-mails ao lado.
                  </span>
                </div>
              )}

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-brand-dark">
                    Nome
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-light" />
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Seu nome ou empresa"
                      value={formData.name}
                      onChange={handleChange}
                      className="border-[#d6cfc2] bg-white pl-9 text-brand-dark placeholder:text-[#8b9398] focus-visible:border-brand-bronze focus-visible:ring-brand-bronze/30"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-brand-dark"
                  >
                    E-mail
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-light" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="nome@empresa.com.br"
                      value={formData.email}
                      onChange={handleChange}
                      className="border-[#d6cfc2] bg-white pl-9 text-brand-dark placeholder:text-[#8b9398] focus-visible:border-brand-bronze focus-visible:ring-brand-bronze/30"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-brand-dark"
                  >
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Conte brevemente sobre a demanda ou projeto..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="border-[#d6cfc2] bg-white text-brand-dark placeholder:text-[#8b9398] focus-visible:border-brand-bronze focus-visible:ring-brand-bronze/30"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-dark px-5 py-3 text-sm font-medium text-background-cream transition-colors hover:bg-[#27343d] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bronze focus-visible:ring-offset-2"
                >
                  <Send className="h-4 w-4" />
                  Enviar Mensagem
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
