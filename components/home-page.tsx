"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronRight, Instagram, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import type { ReactNode } from "react";
import { AnimatedCounter } from "@/components/animated-counter";
import { BmiCalculator } from "@/components/bmi-calculator";
import { Button } from "@/components/ui/button";
import {
  features,
  galleryImages,
  heroStats,
  modalities,
  plans,
  resultMetrics,
  spaces,
  testimonials
} from "@/data/site";
import { cn } from "@/lib/utils";

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-titanium">
      <span className="size-1.5 rounded-full bg-titanium" />
      {children}
    </div>
  );
}

export function HomePage() {
  return (
    <main className="overflow-hidden bg-background text-white">
      <section id="inicio" className="relative min-h-screen overflow-hidden pt-28">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=2200&q=90"
            alt="Atleta treinando em academia premium"
            className="h-full w-full object-cover opacity-58"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_25%,rgba(249,115,22,0.28),transparent_32%),linear-gradient(90deg,#0A0A0A_0%,rgba(10,10,10,0.82)_42%,rgba(10,10,10,0.28)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div initial="hidden" animate="visible" variants={reveal} transition={{ duration: 0.8, ease: "easeOut" }}>
            <div className="mb-8 inline-flex rotate-[-2deg] items-center gap-3 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/82 backdrop-blur">
              <span className="size-2 rounded-full bg-titanium shadow-glow" />
              Alta performance em Sao Paulo
            </div>
            <h1 className="max-w-4xl font-display text-6xl font-black uppercase leading-[0.88] tracking-normal text-white sm:text-7xl lg:text-[6.25rem] xl:text-[7rem]">
              Seu proximo nivel comeca aqui.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
              Treinamento de alta performance, equipamentos premium e acompanhamento profissional para transformar seus resultados.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <a href="https://wa.me/5511999999999">
                  Aula Experimental <ArrowUpRight size={18} />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#planos">
                  Conheca os Planos <ChevronRight size={18} />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="ml-auto max-w-sm border-l border-titanium/50 bg-black/38 p-7 backdrop-blur-md">
              <p className="text-sm uppercase tracking-[0.22em] text-white/48">Metodo Titanium</p>
              <p className="mt-4 text-3xl font-bold leading-tight text-white">Treino inteligente, ambiente intenso, resultado visivel.</p>
            </div>
          </motion.div>

          <div className="relative col-span-full grid gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="border-t border-white/12 bg-white/[0.03] px-5 py-5 backdrop-blur-sm">
                <AnimatedCounter {...stat} className="font-display text-4xl font-bold text-white" />
                <p className="mt-1 text-sm uppercase tracking-[0.18em] text-white/48">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ duration: 0.65 }}>
              <SectionLabel>Diferenciais</SectionLabel>
              <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] sm:text-7xl">Tudo trabalha pelo seu resultado.</h2>
            </motion.div>
            <div className="grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className={cn("bg-surface p-7 transition hover:bg-[#151515]", index % 3 === 1 && "sm:-translate-y-2")}
                  >
                    <Icon className="mb-8 text-titanium" size={28} />
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                    <p className="mt-3 leading-7 text-white/58">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="estrutura" className="bg-surface py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionLabel>Estrutura</SectionLabel>
          <h2 className="max-w-4xl font-display text-5xl font-bold uppercase leading-[0.9] sm:text-7xl">Espacos desenhados para treinar sem distracao.</h2>
          <div className="mt-14 space-y-10">
            {spaces.map((space, index) => (
              <motion.article
                key={space.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={reveal}
                transition={{ duration: 0.65 }}
                className={cn("grid items-center gap-7 lg:grid-cols-2", index % 2 === 1 && "lg:[&>div:first-child]:order-2")}
              >
                <div className="group relative h-[22rem] overflow-hidden rounded-[2rem] sm:h-[30rem]">
                  <img src={space.image} alt={`Area de ${space.title}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
                <div className={cn("p-2 lg:p-10", index % 2 === 1 && "lg:text-right")}>
                  <span className="block font-display text-7xl font-black leading-none text-white/10 sm:text-8xl">0{index + 1}</span>
                  <h3 className="mt-5 font-display text-5xl font-bold uppercase leading-none text-white sm:text-6xl">{space.title}</h3>
                  <p className="mt-5 text-lg leading-8 text-white/62">{space.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="modalidades" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <SectionLabel>Modalidades</SectionLabel>
              <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] sm:text-7xl">Escolha intensidade. A gente ajusta o caminho.</h2>
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modalities.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -8, scale: 1.015 }}
                  className={cn(
                    "group relative min-h-48 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-7",
                    index % 2 === 0 && "lg:rotate-[-1deg]",
                    index % 3 === 2 && "lg:rotate-[1deg]"
                  )}
                >
                  <div className="absolute inset-0 translate-y-full bg-titanium transition duration-500 group-hover:translate-y-0" />
                  <Icon className="relative text-titanium transition group-hover:text-black" size={34} />
                  <h3 className="relative mt-16 text-3xl font-bold text-white transition group-hover:text-black">{item.title}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <BmiCalculator />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionLabel>Depoimentos</SectionLabel>
          <div className="grid gap-6 lg:grid-cols-4">
            {testimonials.map((testimonial, index) => (
              <motion.figure
                key={testimonial.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className={cn("rounded-[2rem] border border-white/10 bg-surface p-6", index === 1 && "lg:mt-10", index === 2 && "lg:-mt-6")}
              >
                <div className="mb-8 flex gap-1 text-titanium">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={17} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="leading-7 text-white/70">"{testimonial.quote}"</blockquote>
                <figcaption className="mt-7 font-bold text-white">{testimonial.name}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="bg-surface py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionLabel>Planos</SectionLabel>
          <h2 className="max-w-4xl font-display text-5xl font-bold uppercase leading-[0.9] sm:text-7xl">Planos diretos para objetivos reais.</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <motion.article
                key={plan.name}
                whileHover={{ y: -10 }}
                className={cn(
                  "relative overflow-hidden rounded-[2rem] border p-7 transition",
                  plan.featured ? "border-titanium bg-titanium text-black shadow-glow" : "border-white/10 bg-background text-white"
                )}
              >
                {plan.tag ? <span className="rounded-full bg-black px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">{plan.tag}</span> : null}
                <h3 className="mt-8 font-display text-5xl font-bold uppercase">{plan.name}</h3>
                <p className={cn("mt-3 leading-7", plan.featured ? "text-black/68" : "text-white/58")}>{plan.description}</p>
                <div className="mt-8">
                  <strong className="font-display text-6xl">{plan.price}</strong>
                  <span className={cn("ml-2 text-sm font-bold", plan.featured ? "text-black/55" : "text-white/42")}>/mes</span>
                </div>
                <ul className="mt-8 space-y-4">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <span className={cn("grid size-6 place-items-center rounded-full", plan.featured ? "bg-black text-titanium" : "bg-titanium text-black")}>
                        <Check size={15} />
                      </span>
                      <span className="font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-9 w-full" variant={plan.featured ? "ghost" : "default"}>
                  <a href="https://wa.me/5511999999999">Escolher Plano</a>
                </Button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionLabel>Galeria</SectionLabel>
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {galleryImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Galeria Titanium Fitness ${index + 1}`}
                className={cn("mb-5 w-full break-inside-avoid rounded-[2rem] object-cover", index % 3 === 0 ? "h-96" : "h-72")}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-surface py-20">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {resultMetrics.map((metric) => (
            <div key={metric.label} className="bg-background p-7">
              <AnimatedCounter {...metric} className="font-display text-5xl font-bold text-white" />
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/45">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="relative overflow-hidden py-28 sm:py-36">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=2200&q=90"
            alt="Atleta segurando halteres"
            className="h-full w-full object-cover opacity-42"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="max-w-4xl font-display text-6xl font-black uppercase leading-[0.86] sm:text-8xl">Esta pronto para sua melhor versao?</h2>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-white/72">Agende sua aula experimental e conheca a estrutura da Titanium Fitness.</p>
          <Button asChild size="lg" className="mt-9">
            <a href="https://wa.me/5511999999999">
              Quero Treinar <MessageCircle size={19} />
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-display text-3xl font-bold uppercase tracking-[0.14em]">Titanium<span className="text-titanium">.</span></p>
          <p className="mt-4 max-w-md leading-7 text-white/55">Academia premium ficticia criada para portfolio profissional de sites institucionais de alto impacto.</p>
        </div>
        <div className="space-y-3 text-sm text-white/62">
          <p className="flex items-center gap-3"><MapPin size={17} className="text-titanium" /> Av. Paulista, 2000 - Sao Paulo, SP</p>
          <p className="flex items-center gap-3"><Phone size={17} className="text-titanium" /> (11) 4002-8922</p>
          <p className="flex items-center gap-3"><Instagram size={17} className="text-titanium" /> @titaniumfitness</p>
          <p className="flex items-center gap-3"><MessageCircle size={17} className="text-titanium" /> (11) 99999-9999</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm font-semibold text-white/62">
          <a href="#inicio">Inicio</a>
          <a href="#estrutura">Estrutura</a>
          <a href="#modalidades">Modalidades</a>
          <a href="#planos">Planos</a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl px-5 text-sm text-white/35 sm:px-8">© 2026 Titanium Fitness. NCSistemas. Todos os direitos reservados.</div>
    </footer>
  );
}
