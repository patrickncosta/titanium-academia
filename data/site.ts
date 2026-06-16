import {
  Activity,
  AirVent,
  BadgeCheck,
  Bike,
  ClipboardCheck,
  Dumbbell,
  Flame,
  Gauge,
  Medal,
  Smartphone,
  Sparkles,
  StretchHorizontal,
  Trophy,
  Users
} from "lucide-react";
import type { Feature, NavItem, Plan } from "@/types/site";

export const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Planos", href: "#planos" },
  { label: "Estrutura", href: "#estrutura" },
  { label: "Modalidades", href: "#modalidades" },
  { label: "Contato", href: "#contato" }
];

export const heroStats = [
  { value: 1500, prefix: "+", label: "alunos" },
  { value: 12, prefix: "+", label: "anos de historia" },
  { value: 98, suffix: "%", label: "satisfacao" }
];

export const features: Feature[] = [
  {
    title: "Equipamentos importados",
    description: "Linhas premium para treinos de forca, hipertrofia e performance.",
    icon: Dumbbell
  },
  {
    title: "Professores especializados",
    description: "Equipe com acompanhamento tecnico do primeiro ao ultimo set.",
    icon: Medal
  },
  {
    title: "Ambiente climatizado",
    description: "Conforto, ventilacao e iluminacao pensados para treinos intensos.",
    icon: AirVent
  },
  {
    title: "Aplicativo exclusivo",
    description: "Treinos, check-ins e evolucao fisica sempre no seu bolso.",
    icon: Smartphone
  },
  {
    title: "Acompanhamento personalizado",
    description: "Rotinas ajustadas ao seu objetivo, ritmo e historico.",
    icon: BadgeCheck
  },
  {
    title: "Avaliacao fisica",
    description: "Metricas claras para transformar progresso em resultado.",
    icon: ClipboardCheck
  }
];

export const spaces = [
  {
    title: "Musculacao",
    description: "Maquinas biomecanicas, pesos livres e area de performance com circulacao ampla.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85"
  },
  {
    title: "Cardio",
    description: "Esteiras, bikes e elipticos de alta precisao para treinos metrificados.",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=85"
  },
  {
    title: "Funcional",
    description: "Piso tecnico, rigs e acessorios para potencia, resistencia e mobilidade.",
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1400&q=85"
  },
  {
    title: "Area de alongamento",
    description: "Um respiro silencioso para mobilidade, recuperacao e preparacao corporal.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=85"
  }
];

export const modalities = [
  { title: "Musculacao", icon: Dumbbell },
  { title: "Funcional", icon: Activity },
  { title: "Cross Training", icon: Flame },
  { title: "Spinning", icon: Bike },
  { title: "HIIT", icon: Gauge },
  { title: "Personal Trainer", icon: Trophy }
];

export const testimonials = [
  {
    name: "Carlos Henrique",
    quote: "A Titanium mudou minha relacao com treino. Estrutura impecavel e professores presentes de verdade."
  },
  {
    name: "Mariana Souza",
    quote: "O acompanhamento e muito acima do comum. Em tres meses eu ja via resultado no espelho e nas medidas."
  },
  {
    name: "Fernanda Oliveira",
    quote: "Ambiente forte, bonito e organizado. Da vontade de treinar todos os dias."
  },
  {
    name: "Lucas Martins",
    quote: "Plano personalizado, aplicativo pratico e uma equipe que corrige sem atrapalhar o ritmo."
  }
];

export const plans: Plan[] = [
  {
    name: "Start",
    price: "R$ 129",
    description: "Para comecar com estrutura premium e liberdade de horario.",
    benefits: ["Musculacao completa", "Avaliacao inicial", "App Titanium", "Acesso em horario comercial"]
  },
  {
    name: "Evolution",
    price: "R$ 189",
    tag: "Mais vendido",
    description: "A combinacao ideal de acompanhamento, aulas e evolucao constante.",
    benefits: ["Acesso ilimitado", "Modalidades inclusas", "Treino revisado mensalmente", "Avaliacao trimestral"],
    featured: true
  },
  {
    name: "Titanium",
    price: "R$ 289",
    description: "Experiencia completa para quem quer performance com suporte individual.",
    benefits: ["Personal 2x por mes", "Acesso VIP", "Bioimpedancia mensal", "Consultoria de metas"]
  }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85"
];

export const resultMetrics = [
  { value: 1500, prefix: "+", label: "alunos ativos" },
  { value: 5000, prefix: "+", label: "avaliacoes realizadas" },
  { value: 12000, prefix: "+", label: "treinos personalizados" },
  { value: 98, suffix: "%", label: "satisfacao" }
];

export const sectionIds = ["inicio", "planos", "estrutura", "modalidades", "contato"];
