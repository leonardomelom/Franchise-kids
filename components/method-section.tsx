"use client"

import {
  Building2,
  ChartLine,
  HeartHandshake,
  House,
  Plus,
  Search,
  Target,
  type LucideIcon,
} from "lucide-react"
import { motion, useInView, useScroll } from "motion/react"
import { useRef, useState } from "react"

import { ease, Reveal, Stagger, StaggerItem } from "@/components/motion"

/** Fluxo de pacientes em saúde mental, conforme a apresentação da clínica. */
const STEPS: { when: string; title: string; body: string; detail?: string; icon: LucideIcon }[] = [
  {
    when: "Início",
    title: "Acolhimento",
    body: "A família conta queixas, expectativas e histórico. A criança passa por avaliação global e é direcionada à equipe certa, com base na Escala CARS.",
    icon: HeartHandshake,
  },
  {
    when: "Em seguida",
    title: "Avaliação pelos terapeutas",
    body: "Cada especialidade indicada aplica o próprio protocolo e monta uma proposta preliminar individualizada.",
    detail: "Adaptação: 30 dias acima de 6 anos · 3 meses abaixo de 6 anos",
    icon: Search,
  },
  {
    when: "3 meses",
    title: "Proposta definitiva",
    body: "Com base na evolução observada, a equipe define metas para cada habilidade e prazos previsíveis para alcançá-las.",
    icon: Target,
  },
  {
    when: "+ 6 meses",
    title: "Reavaliação",
    body: "O mesmo protocolo é reaplicado e comparado com a avaliação inicial, gerando gráficos e relatórios.",
    icon: ChartLine,
  },
]

/** Dados fictícios, os mesmos do exemplo ilustrativo da apresentação. */
const CHART = [
  { area: "Comunicação", short: "Comunic.", before: 35, after: 55 },
  { area: "Comportamento", short: "Comport.", before: 40, after: 60 },
  { area: "Autonomia", short: "Autonom.", before: 30, after: 50 },
  { area: "Aprendizagem", short: "Aprend.", before: 45, after: 58 },
  { area: "Socialização", short: "Social.", before: 25, after: 45 },
]
const CHART_MAX = 70

function Timeline() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] })
  // No celular não existe hover: o toque abre e fecha os detalhes da etapa.
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <ol ref={ref} className="relative mt-14 grid gap-6 md:grid-cols-4 md:gap-6">
        {/* trilho: vertical no celular, horizontal no desktop; a parte azul acompanha a rolagem */}
        <div aria-hidden="true" className="absolute top-2 bottom-2 left-[1.35rem] w-0.5 bg-border md:top-[1.35rem] md:right-[12.5%] md:bottom-auto md:left-[12.5%] md:h-0.5 md:w-auto" />
        <motion.div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[1.35rem] w-0.5 origin-top bg-brand md:hidden"
          style={{ scaleY: scrollYProgress }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute top-[1.35rem] right-[12.5%] left-[12.5%] hidden h-0.5 origin-left bg-brand md:block"
          style={{ scaleX: scrollYProgress }}
        />
        {STEPS.map((step, index) => {
          const isOpen = open === index
          const panelId = `metodo-etapa-${index}`
          return (
            <motion.li
              key={step.title}
              data-open={isOpen}
              className="group relative"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease, delay: index * 0.15 }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="grid w-full cursor-pointer grid-cols-[2.75rem_1fr] items-center gap-4 rounded-2xl text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:cursor-default md:grid-cols-1 md:justify-items-center md:text-center"
              >
                <span className="relative z-10 flex size-11 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_12px_24px_-10px_rgb(2_119_189/0.7)] ring-8 ring-white transition-transform duration-300 group-hover:scale-110 group-focus-within:scale-110">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex items-center justify-between gap-3 md:block">
                  <span>
                    <span className="block text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                      {step.when}
                    </span>
                    <span className="mt-1.5 block font-serif text-2xl text-ink md:mt-2">{step.title}</span>
                  </span>
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-brand transition-transform duration-300 group-data-[open=true]:rotate-45 md:mx-auto md:mt-2 md:size-4 md:opacity-50 md:group-hover:rotate-45 md:group-hover:opacity-100"
                  />
                </span>
              </button>

              {/* Detalhes: card que aparece no hover/foco (desktop) ou no toque (celular) */}
              <div
                id={panelId}
                role="region"
                aria-label={step.title}
                className="grid grid-rows-[0fr] pl-[3.75rem] opacity-0 transition-all duration-300 group-data-[open=true]:grid-rows-[1fr] group-data-[open=true]:opacity-100 md:pointer-events-none md:absolute md:top-full md:right-0 md:left-0 md:z-20 md:block md:translate-y-1 md:pt-3 md:pl-0 md:group-focus-within:pointer-events-auto md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100"
              >
                <div className="overflow-hidden">
                  <div className="mt-3 rounded-2xl border border-brand/10 bg-white p-4 text-left shadow-[0_20px_40px_-18px_rgb(2_119_189/0.45)] md:mt-0">
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                    {step.detail ? (
                      <p className="mt-3 rounded-xl bg-sky px-3 py-1.5 text-xs font-semibold text-brand">
                        {step.detail}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.li>
          )
        })}
      </ol>
      <p className="mt-6 text-center text-xs text-muted-foreground md:mt-8">
        <span className="hidden md:inline">Passe o mouse em cada etapa para ver os detalhes.</span>
        <span className="md:hidden">Toque em cada etapa para ver os detalhes.</span>
      </p>
    </>
  )
}

function ReassessmentChart() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <figure ref={ref} className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-3">
        <span className="font-serif text-xl text-ink">Avaliação inicial × reavaliação</span>
        <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-brand">
          Exemplo ilustrativo · dados fictícios
        </span>
      </figcaption>

      <div className="mt-8 grid grid-cols-5 gap-3 sm:gap-6" role="img" aria-label="Gráfico ilustrativo com dados fictícios comparando a avaliação inicial e a reavaliação de 6 meses em cinco áreas.">
        {CHART.map((row, index) => (
          <div key={row.area} className="flex flex-col items-center gap-3">
            <div className="flex h-44 w-full items-end justify-center gap-1.5 sm:h-52 sm:gap-2">
              {[
                { value: row.before, tone: "bg-brand/25", delay: 0.1 + index * 0.08 },
                { value: row.after, tone: "bg-brand", delay: 0.5 + index * 0.08 },
              ].map((bar, i) => (
                <div key={i} className="relative flex h-full w-full max-w-7 items-end">
                  <motion.div
                    className={`w-full origin-bottom rounded-t-md ${bar.tone}`}
                    style={{ height: `${(bar.value / CHART_MAX) * 100}%` }}
                    initial={{ scaleY: 0 }}
                    animate={inView ? { scaleY: 1 } : undefined}
                    transition={{ duration: 0.9, ease, delay: bar.delay }}
                  />
                  <motion.span
                    className="absolute inset-x-0 -top-5 text-center text-[11px] font-semibold text-muted-foreground tabular-nums"
                    style={{ bottom: `${(bar.value / CHART_MAX) * 100}%`, top: "auto" }}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : undefined}
                    transition={{ duration: 0.4, delay: bar.delay + 0.6 }}
                  >
                    {bar.value}
                  </motion.span>
                </div>
              ))}
            </div>
            <span className="text-center text-[11px] leading-tight text-muted-foreground sm:text-xs">
              <span className="sm:hidden" aria-hidden="true">{row.short}</span>
              <span className="max-sm:sr-only">{row.area}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-5 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-brand/25" /> Avaliação inicial
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-brand" /> Reavaliação 6 meses
        </span>
      </div>
    </figure>
  )
}

/** Seção "O método": fluxo de pacientes do acolhimento à reavaliação. */
export function MethodSection() {
  return (
    <section aria-label="O método" className="relative overflow-hidden bg-sky/50">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-moss">O método</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-ink md:text-5xl">
            Do acolhimento à reavaliação: um protocolo que a unidade replica.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Cada criança entra com avaliação, ganha metas e prazos, e é reavaliada com o mesmo
            protocolo seis meses depois.
          </p>
        </Reveal>

        <Timeline />

        <div className="mt-20 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <Reveal>
            <ReassessmentChart />
          </Reveal>
          <div>
            <Stagger className="grid gap-4">
              <StaggerItem className="rounded-3xl border border-border bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <House className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl text-ink">Para a família</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Evolução da criança em linguagem clara, metas alcançadas e próximos passos.
                </p>
              </StaggerItem>
              <StaggerItem className="rounded-3xl border border-border bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <Building2 className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl text-ink">Para as operadoras</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Indicadores comparativos que demonstram resultados e justificam a continuidade.
                </p>
              </StaggerItem>
            </Stagger>
            <Reveal delay={0.2}>
              <p className="mt-6 border-l-2 border-brand pl-4 text-base leading-relaxed text-ink">
                Relatório com indicador é o que sustenta a continuidade junto ao convênio.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
