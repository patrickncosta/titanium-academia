"use client";

import { Calculator, Gauge } from "lucide-react";
import { useMemo, useState } from "react";

function classifyBmi(bmi: number) {
  if (!Number.isFinite(bmi) || bmi <= 0) return "Informe seus dados";
  if (bmi < 18.5) return "Abaixo do peso";
  if (bmi < 25) return "Peso adequado";
  if (bmi < 30) return "Sobrepeso";
  if (bmi < 35) return "Obesidade grau I";
  if (bmi < 40) return "Obesidade grau II";
  return "Obesidade grau III";
}

export function BmiCalculator() {
  const [weight, setWeight] = useState("78");
  const [height, setHeight] = useState("1.78");

  const bmi = useMemo(() => {
    const parsedWeight = Number(weight.replace(",", "."));
    const parsedHeight = Number(height.replace(",", "."));
    if (!parsedWeight || !parsedHeight) return 0;
    return parsedWeight / (parsedHeight * parsedHeight);
  }, [height, weight]);

  return (
    <section id="imc" className="relative overflow-hidden border-y border-white/10 bg-surface py-24 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-titanium/70 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-titanium/30 bg-titanium/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-titanium">
            <Gauge size={16} />
            Performance medida
          </div>
          <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] text-white sm:text-7xl">
            Calcule seu ponto de partida.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/64">
            Um detalhe simples, apresentado com clareza. Use o IMC como referencia inicial e evolua com avaliacao fisica completa.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-black/42 p-5 shadow-2xl shadow-black/50 sm:p-8">
          <div className="absolute -right-16 -top-16 size-48 rounded-full bg-titanium/20 blur-3xl" />
          <div className="relative grid gap-5 sm:grid-cols-2">
            <label className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/48">Peso</span>
              <div className="flex items-center gap-3 rounded-3xl border border-white/12 bg-white/[0.04] px-5 py-4">
                <input
                  value={weight}
                  onChange={(event) => setWeight(event.target.value)}
                  inputMode="decimal"
                  className="w-full bg-transparent text-3xl font-bold text-white outline-none"
                  aria-label="Peso em quilos"
                />
                <span className="text-sm font-bold text-white/42">kg</span>
              </div>
            </label>
            <label className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/48">Altura</span>
              <div className="flex items-center gap-3 rounded-3xl border border-white/12 bg-white/[0.04] px-5 py-4">
                <input
                  value={height}
                  onChange={(event) => setHeight(event.target.value)}
                  inputMode="decimal"
                  className="w-full bg-transparent text-3xl font-bold text-white outline-none"
                  aria-label="Altura em metros"
                />
                <span className="text-sm font-bold text-white/42">m</span>
              </div>
            </label>
          </div>
          <div className="relative mt-6 flex flex-col gap-5 rounded-[1.5rem] border border-titanium/25 bg-titanium/10 p-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-titanium">
                <Calculator size={16} />
                IMC
              </div>
              <strong className="font-display text-6xl text-white">{bmi ? bmi.toFixed(1).replace(".", ",") : "--"}</strong>
            </div>
            <div className="max-w-xs text-left sm:text-right">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-white/45">Classificacao</span>
              <p className="mt-2 text-2xl font-bold text-white">{classifyBmi(bmi)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
