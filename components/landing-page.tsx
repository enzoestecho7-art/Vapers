"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  BatteryCharging,
  Check,
  ChevronRight,
  Gauge,
  MessageCircle,
  PackageCheck,
  Plus,
  Sparkles,
  Wind,
  X,
  Zap
} from "lucide-react";
import {
  FlavorCategory,
  mainWhatsappMessage,
  product,
  selectedFlavorsWhatsappMessage,
  whatsappHref
} from "@/lib/product";

const flavorFilters: Array<"Todos" | FlavorCategory> = [
  "Todos",
  "Fresh",
  "Candy",
  "Frutales",
  "Shisha"
];

export function LandingPage() {
  const rootRef = useRef<HTMLElement>(null);
  const heroProductRef = useRef<HTMLDivElement>(null);
  const counters = useMemo(() => product.specs.map((spec) => spec.value), []);
  const [activeFlavorFilter, setActiveFlavorFilter] = useState<"Todos" | FlavorCategory>("Todos");
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([]);

  const visibleFlavors = useMemo(() => {
    if (activeFlavorFilter === "Todos") return product.flavors;
    return product.flavors.filter((flavor) => flavor.category === activeFlavorFilter);
  }, [activeFlavorFilter]);

  const selectedWhatsappHref = whatsappHref(selectedFlavorsWhatsappMessage(selectedFlavors));

  function toggleFlavor(flavorName: string) {
    setSelectedFlavors((current) =>
      current.includes(flavorName)
        ? current.filter((item) => item !== flavorName)
        : [...current, flavorName]
    );
  }

  useEffect(() => {
    if (!rootRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-item]", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08
      });

      gsap.fromTo(
        heroProductRef.current,
        { y: 34, rotate: -2, opacity: 0, scale: 0.96 },
        { y: 0, rotate: 0, opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" }
      );

      gsap.to("[data-float-product]", {
        y: -18,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 38,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%"
          }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((element) => {
        const final = Number(element.dataset.counter || "0");
        const suffix = element.dataset.suffix || "";
        const state = { value: 0 };
        gsap.to(state, {
          value: final,
          duration: 1.25,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true
          },
          onUpdate: () => {
            element.textContent = `${Math.round(state.value)}${suffix}`;
          }
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="shell min-h-screen">
      <div className="noise" />

      <section className="relative min-h-screen overflow-hidden px-5 pb-16 pt-5 sm:px-8 lg:px-10">
        <header className="mx-auto flex max-w-7xl items-center justify-between py-3">
          <a data-hero-item href="#" className="font-display text-lg font-semibold tracking-[0.18em]">
            JNR<span className="text-[var(--acid)]">30K</span>
          </a>
          <a
            data-hero-item
            href={whatsappHref(mainWhatsappMessage)}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-[var(--acid)] hover:text-white sm:flex"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </header>

        <div className="mx-auto grid max-w-7xl items-center gap-10 py-12 lg:min-h-[calc(100vh-96px)] lg:grid-cols-[1.02fr_0.98fr] lg:py-6">
          <div className="max-w-3xl lg:pb-8">
            <p
              data-hero-item
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--acid)]"
            >
              <Sparkles size={14} />
              Mayorista CABA / GBA
            </p>
            <h1
              data-hero-item
              className="font-display text-5xl font-black leading-[0.9] text-white sm:text-7xl lg:text-[6.4rem]"
            >
              JNR Shisha <span className="block text-[var(--acid)]">30K</span>
            </h1>
            <p data-hero-item className="mt-6 max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
              Hookah Box con Dual Mesh, display HD y modo boost. Venta mayorista directa,
              stock permanente y caja surtida por sabores de mayor rotacion.
            </p>

            <div data-hero-item className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref(mainWhatsappMessage)}
                target="_blank"
                rel="noreferrer"
                className="cta-glow inline-flex items-center justify-center gap-2 rounded-full bg-[var(--acid)] px-6 py-4 text-sm font-black uppercase tracking-[0.12em] text-black transition hover:scale-[1.02]"
              >
                Consultar precio
                <MessageCircle size={18} />
              </a>
              <a
                href="#sabores"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:border-white/40"
              >
                Ver sabores
                <ArrowDown size={18} />
              </a>
            </div>

            <div data-hero-item className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {product.specs.map((spec, index) => (
                <SpecPill key={spec.label} spec={spec} counterLabel={counters[index]} />
              ))}
            </div>
          </div>

          <div ref={heroProductRef} className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute inset-x-12 top-12 h-72 rounded-full bg-[var(--acid)]/20 blur-3xl" />
            <div data-float-product className="relative">
              <div className="glass overflow-hidden rounded-[8px] p-4">
                <Image
                  src="/product/jnr-frontal.jpg"
                  width={900}
                  height={900}
                  priority
                  alt="JNR Shisha 30K frontal"
                  className="aspect-square w-full rounded-[6px] object-cover"
                />
              </div>
              <div className="glass absolute -bottom-3 left-4 right-4 grid grid-cols-3 gap-3 rounded-[8px] p-3 text-center sm:left-10 sm:right-10">
                <MiniStat value="30K" label="Regular" />
                <MiniStat value="15K" label="Boost" />
                <MiniStat value="20ml" label="E-liquid" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="grid gap-4 lg:grid-cols-4">
            {product.features.map((feature, index) => (
              <article key={feature.title} className="glass rounded-[8px] p-6">
                <div className="mb-7 flex size-11 items-center justify-center rounded-[8px] bg-white/8 text-[var(--acid)]">
                  {index === 0 && <Zap size={22} />}
                  {index === 1 && <Gauge size={22} />}
                  {index === 2 && <Wind size={22} />}
                  {index === 3 && <BatteryCharging size={22} />}
                </div>
                <h2 className="font-display text-xl font-bold text-white">{feature.title}</h2>
                <p className="mt-3 text-sm leading-6 text-white/62">{feature.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div data-reveal className="relative">
            <Image
              src="/product/jnr-display.jpg"
              width={720}
              height={720}
              alt="Pantalla HD de JNR Shisha 30K"
              className="glass aspect-[4/3] w-full rounded-[8px] object-cover p-2"
            />
          </div>
          <div data-reveal>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[var(--mint)]">
              Tecnologia visible
            </p>
            <h2 className="font-display text-4xl font-black leading-tight text-white sm:text-5xl">
              Display HD, airflow y boost en una pieza pensada para rotacion.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/66">
              Una propuesta facil de explicar al comprador: autonomia, control y sabor intenso.
              Ideal para consultas rapidas por stock, precio del dia y armado de cajas surtidas.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Stock permanente", product.minimumOrder, product.zone, product.payment].map((item) => (
                <div key={item} className="flex items-center gap-3 border-b border-white/10 py-4 text-white/78">
                  <Check className="text-[var(--acid)]" size={18} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="sabores" className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[var(--acid)]">
                Arma tu caja
              </p>
              <h2 className="font-display max-w-3xl text-4xl font-black leading-tight text-white sm:text-6xl">
                Elegi sabores y mandalos juntos por WhatsApp.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/62">
                Selecciona los sabores que queres consultar. Si no elegis ninguno, el pedido
                sale como caja surtida con sabores de mayor rotacion.
              </p>
            </div>
            <a
              href={selectedWhatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white/82 transition hover:border-[var(--acid)] hover:text-white"
            >
              {selectedFlavors.length > 0 ? "Consultar seleccion" : "Consultar caja surtida"}
              <ChevronRight size={17} />
            </a>
          </div>

          <div data-reveal className="mb-8 flex gap-2 overflow-x-auto pb-2">
            {flavorFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFlavorFilter(filter)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.16em] transition ${
                  activeFlavorFilter === filter
                    ? "border-[var(--acid)] bg-[var(--acid)] text-black"
                    : "border-white/12 bg-white/[0.04] text-white/58 hover:border-white/28 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleFlavors.map((flavor) => {
              const isSelected = selectedFlavors.includes(flavor.name);

              return (
                <button
                  data-reveal
                  key={flavor.slug}
                  type="button"
                  onClick={() => toggleFlavor(flavor.name)}
                  className={`group relative overflow-hidden rounded-[8px] border bg-white/[0.045] text-left transition hover:-translate-y-1 hover:bg-white/[0.07] ${
                    isSelected
                      ? "border-[var(--acid)] shadow-[0_0_0_1px_rgba(185,255,47,0.25),0_24px_70px_rgba(185,255,47,0.10)]"
                      : "border-white/10 hover:border-white/25"
                  }`}
                >
                  <span
                    className="absolute -right-14 -top-14 size-44 rounded-full opacity-20 blur-3xl transition group-hover:opacity-35"
                    style={{ backgroundColor: flavor.accent }}
                  />
                  <span className="relative block">
                    <span className="relative block aspect-[4/3] overflow-hidden bg-white">
                      <Image
                        src={flavor.image}
                        width={900}
                        height={720}
                        alt={`JNR Shisha 30K ${flavor.name}`}
                        className="size-full object-contain p-4 transition duration-500 group-hover:scale-[1.04]"
                      />
                      <span
                        className="absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-black"
                        style={{ backgroundColor: flavor.accent }}
                      >
                        {flavor.category}
                      </span>
                      <span
                        className={`absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border transition ${
                          isSelected
                            ? "border-[var(--acid)] bg-[var(--acid)] text-black"
                            : "border-black/15 bg-white/80 text-black/70"
                        }`}
                      >
                        {isSelected ? <Check size={18} /> : <Plus size={18} />}
                      </span>
                    </span>

                    <span className="block p-5">
                      <span className="block font-display text-2xl font-black text-white">
                        {flavor.name}
                      </span>
                      <span className="mt-3 block min-h-12 text-sm leading-6 text-white/58">
                        {flavor.profile}
                      </span>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em] text-white/72">
                        {isSelected ? "Seleccionado" : "Agregar a consulta"}
                        {isSelected ? (
                          <Check size={16} className="text-[var(--acid)]" />
                        ) : (
                          <Plus size={16} className="text-[var(--acid)]" />
                        )}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div data-reveal className="sticky bottom-4 z-10 mt-8">
            <div className="glass flex flex-col gap-4 rounded-[8px] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-[var(--acid)]">
                  {selectedFlavors.length > 0
                    ? `${selectedFlavors.length} sabores seleccionados`
                    : "Sin sabores seleccionados"}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedFlavors.length > 0 ? (
                    selectedFlavors.map((flavor) => (
                      <span
                        key={flavor}
                        className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1 text-xs font-bold text-white/76"
                      >
                        {flavor}
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleFlavor(flavor);
                          }}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              event.stopPropagation();
                              toggleFlavor(flavor);
                            }
                          }}
                          aria-label={`Quitar ${flavor}`}
                          className="inline-flex size-5 items-center justify-center rounded-full bg-black/35 text-white/70"
                        >
                          <X size={12} />
                        </span>
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-white/48">
                      El WhatsApp va a pedir caja surtida con sabores de mayor rotacion.
                    </span>
                  )}
                </div>
              </div>
              <a
                href={selectedWhatsappHref}
                target="_blank"
                rel="noreferrer"
                className="cta-glow inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--acid)] px-5 py-4 text-sm font-black uppercase tracking-[0.12em] text-black transition hover:scale-[1.02]"
              >
                {selectedFlavors.length > 0 ? "Enviar seleccion" : "Consultar surtido"}
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div data-reveal className="glass mx-auto grid max-w-7xl gap-8 rounded-[8px] p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:p-10">
          <div>
            <div className="mb-8 flex size-12 items-center justify-center rounded-[8px] bg-[var(--acid)] text-black">
              <PackageCheck size={25} />
            </div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[var(--mint)]">
              Mayorista directo
            </p>
            <h2 className="font-display text-4xl font-black leading-tight text-white sm:text-5xl">
              Pedido minimo de 5 unidades. Precio del dia por WhatsApp.
            </h2>
          </div>
          <div className="grid content-between gap-8">
            <div className="grid gap-3 sm:grid-cols-3">
              <WholesaleMetric value="5" suffix="" label="unidades minimo" />
              <WholesaleMetric value="15" suffix="" label="sabores disponibles" />
              <WholesaleMetric value="24" suffix="/7" label="consulta por WhatsApp" />
            </div>
            <p className="max-w-2xl text-lg leading-8 text-white/68">
              Coordinamos entrega en CABA / GBA. Pago por transferencia o efectivo.
              Consultanos disponibilidad, precio actualizado y combinacion recomendada para rotacion.
            </p>
            <a
              href={whatsappHref(mainWhatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="cta-glow inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[var(--acid)] px-6 py-4 text-sm font-black uppercase tracking-[0.12em] text-black transition hover:scale-[1.02]"
            >
              Pedidos directos
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </section>

      <footer className="px-5 pb-28 pt-10 text-center text-xs leading-6 text-white/42 sm:px-8 lg:px-10">
        <p>Venta exclusiva para mayores de edad. La disponibilidad y el precio se confirman por WhatsApp.</p>
        <p className="mt-2">JNR Shisha 30K · Distribucion directa CABA / GBA · WA 11 7018-8171</p>
      </footer>
    </main>
  );
}

function SpecPill({
  spec,
  counterLabel
}: {
  spec: { value: string; label: string };
  counterLabel: string;
}) {
  const match = counterLabel.match(/^(\d+)(.*)$/);
  const number = match?.[1] || "";
  const suffix = match?.[2] || counterLabel;

  return (
    <div className="glass rounded-[8px] p-4">
      <div
        data-counter={number}
        data-suffix={suffix}
        className="font-display text-2xl font-black text-white"
      >
        {spec.value}
      </div>
      <div className="mt-2 text-[11px] font-bold uppercase leading-4 tracking-[0.14em] text-white/48">
        {spec.label}
      </div>
    </div>
  );
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[6px] bg-black/30 px-2 py-3">
      <div className="font-display text-lg font-black text-white">{value}</div>
      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">{label}</div>
    </div>
  );
}

function WholesaleMetric({
  value,
  suffix,
  label
}: {
  value: string;
  suffix: string;
  label: string;
}) {
  return (
    <div className="rounded-[8px] border border-white/10 bg-black/20 p-5">
      <div className="font-display text-4xl font-black text-white">
        <span data-counter={value} data-suffix={suffix}>
          {value}
          {suffix}
        </span>
      </div>
      <div className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-white/46">{label}</div>
    </div>
  );
}
