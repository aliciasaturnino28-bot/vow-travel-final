import { useState } from 'react';
import { IMAGES, PLATFORM_STEPS } from '../data/vowData';
import { ResilientImage } from './ResilientImage';

const SEGMENTS = [
  {
    id: 'celebracao',
    index: '01',
    title: 'Celebração',
    subtitle: 'Espaços e serviços para cerimônias',
    description:
      'Capelas, jardins, decks e casarões curados com fotógrafos, decoradores, cerimonialistas e buffets da própria região.',
    image: IMAGES.celebracao,
    alt: 'Altar ao ar livre com flores terracota e lanternas iluminando o caminho ao entardecer',
  },
  {
    id: 'hospedagem',
    index: '02',
    title: 'Hospedagem',
    subtitle: 'Hotéis, pousadas e acomodações',
    description:
      'Bloqueio coordenado de suítes em pousadas boutique e logística de traslado para que todos os convidados cheguem com tranquilidade.',
    image: IMAGES.hospedagem,
    alt: 'Suíte de pousada boutique na serra com cabeceira verde-oliva e vista para árvores',
  },
  {
    id: 'experiencia',
    index: '03',
    title: 'Experiência',
    subtitle: 'Passeios e atividades turísticas',
    description:
      'Programação turística integrada que transforma uma celebração de poucas horas em uma viagem memorável de fim de semana.',
    image: IMAGES.experiencia,
    alt: 'Casal recém-casado abraçado em mirante de pedra contemplando o mar ao pôr do sol',
  },
];

const INNOVATION_AXES = [
  {
    title: 'Serviço e Modelo de Negócio',
    detail: 'Supera o formato convencional de agência ou lista isolada de fornecedores.',
  },
  {
    title: 'Tecnológica via Plataforma',
    detail: 'Curadoria digital única para comparar destinos, pacotes e reservas em um só fluxo.',
  },
  {
    title: 'Incremental e Integrada',
    detail: 'Conecta serviços turísticos e eventos locais já existentes em uma jornada contínua.',
  },
  {
    title: 'Cross-Industry',
    detail: 'Une turismo regional, hotelaria boutique e mercado de casamentos intimistas.',
  },
];

export function EcosystemSection() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = PLATFORM_STEPS[activeStep];

  return (
    <section
      id="ecossistema"
      className="bg-[#1C2B27] text-[#FAF8F5] py-20 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#FAF8F5]/15">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs sm:text-sm tracking-[0.04em] text-[#C9A96E] font-medium">
              A Inovação · Uma única plataforma
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#FAF8F5] [text-wrap:balance]">
              Não apenas um casamento, mas uma experiência turística completa.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#FAF8F5]/80 tracking-[0.01em]">
              Quando um casal de São Paulo decide celebrar para 20 convidados em Campos do Jordão, o maior obstáculo é articular fornecedores, espaços e hotéis desconhecidos. A Vow Travel integra os três segmentos em uma única jornada.
            </p>
          </div>
        </div>

        {/* 3 Integrated Segments Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
          {SEGMENTS.map((seg) => (
            <article key={seg.id} className="group flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#263833] mb-5">
                <ResilientImage
                  src={seg.image}
                  alt={seg.alt}
                  fallbackLabel={seg.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-xs font-medium text-[#C9A96E] tabular-nums">
                  {seg.index}.
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#FAF8F5]">
                  {seg.title}
                </h3>
              </div>
              <p className="text-sm font-medium text-[#FAF8F5]/70 mb-2">
                {seg.subtitle}
              </p>
              <p className="text-sm leading-relaxed text-[#FAF8F5]/80">
                {seg.description}
              </p>
            </article>
          ))}
        </div>

        {/* 4 Innovation Vectors Strip */}
        <div className="mt-14 pt-10 border-t border-[#FAF8F5]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INNOVATION_AXES.map((axis) => (
            <div key={axis.title} className="space-y-1.5">
              <h4 className="text-sm font-semibold text-[#C9A96E]">
                {axis.title}
              </h4>
              <p className="text-sm leading-relaxed text-[#FAF8F5]/75">
                {axis.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive 6-Step Platform Journey */}
        <div className="mt-16 pt-12 border-t border-[#FAF8F5]/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs sm:text-sm text-[#C9A96E] font-medium mb-2">
                Jornada pela plataforma
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FAF8F5]">
                Da escolha do destino ao roteiro dos convidados em 6 etapas
              </h3>
            </div>
            <p className="text-sm text-[#FAF8F5]/70">
              Selecione uma etapa para explorar os detalhes
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {PLATFORM_STEPS.map((item, idx) => {
              const isSelected = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-4 rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E] ${
                    isSelected
                      ? 'bg-[#B85D43] border-[#B85D43] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5]/[0.04] border-[#FAF8F5]/12 text-[#FAF8F5]/80 hover:bg-[#FAF8F5]/[0.08]'
                  }`}
                >
                  <span
                    className={`block text-xs tabular-nums mb-1.5 ${
                      isSelected ? 'text-[#FAF8F5]/90' : 'text-[#C9A96E]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="block text-sm font-medium leading-snug">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 p-6 rounded-md bg-[#FAF8F5]/[0.05] border border-[#FAF8F5]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs text-[#C9A96E] font-medium tabular-nums">
                Etapa {currentStep.step} de 06
              </p>
              <h4 className="font-editorial text-2xl font-semibold text-[#FAF8F5]">
                {currentStep.title}
              </h4>
              <p className="text-sm sm:text-base text-[#FAF8F5]/80 max-w-3xl leading-relaxed">
                {currentStep.detail}
              </p>
            </div>
            <a
              href="#comparador"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#1C2B27] bg-[#FAF8F5] hover:bg-[#F2EDE6] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Testar no comparador
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
