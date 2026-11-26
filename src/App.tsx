import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { EcosystemSection } from './components/EcosystemSection';
import {
  ComparatorSelection,
  ThreeClickComparator,
} from './components/ThreeClickComparator';
import { WeddingTripSection } from './components/WeddingTripSection';
import { StrategicPillarsSection } from './components/StrategicPillarsSection';
import { ConsultationSection } from './components/ConsultationSection';
import {
  DESTINATIONS,
  EXPERIENCE_TIERS,
  ExperienceTier,
  GUEST_TIERS,
  IMAGES,
} from './data/vowData';

const JOURNEY_HIGHLIGHTS = [
  {
    num: '01',
    title: 'Destino & Espaço',
    detail: 'Cerimônias intimistas fora da sua cidade de residência',
  },
  {
    num: '02',
    title: 'Curadoria Local',
    detail: 'Fotógrafos, decoradores, cerimonial e buffet da região',
  },
  {
    num: '03',
    title: 'Hospedagem & Translado',
    detail: 'Pousadas bloqueadas e logística para todos os convidados',
  },
  {
    num: '04',
    title: 'Wedding Trip no Celular',
    detail: 'Roteiro turístico de 3 dias acessível para cada convidado',
  },
];

export default function App() {
  const [selectedDestinationId, setSelectedDestinationId] = useState('campos');
  const [selectedGuestId, setSelectedGuestId] = useState('20');
  const [selectedExperienceId, setSelectedExperienceId] =
    useState<ExperienceTier['id']>('imersivo');

  const currentDestination =
    DESTINATIONS.find((d) => d.id === selectedDestinationId) ?? DESTINATIONS[0];
  const currentGuest =
    GUEST_TIERS.find((g) => g.id === selectedGuestId) ?? GUEST_TIERS[1];
  const currentExperience =
    EXPERIENCE_TIERS.find((e) => e.id === selectedExperienceId) ??
    EXPERIENCE_TIERS[1];

  const nightsFactor = currentExperience.days === 2 ? 1 : 2;
  const celebrationCost = Math.round(
    currentDestination.baseCelebrationCost *
      (0.75 + currentGuest.count * 0.015) *
      currentExperience.multiplier
  );
  const lodgingCost = Math.round(
    currentDestination.perGuestLodgingCost *
      currentGuest.count *
      (nightsFactor * 0.72) *
      (currentExperience.id === 'signature' ? 1.18 : 1)
  );
  const experienceCost = Math.round(
    currentDestination.perGuestExperienceCost *
      currentGuest.count *
      currentExperience.multiplier
  );
  const vowTotal = celebrationCost + lodgingCost + experienceCost;
  const traditionalTotal = Math.round(
    vowTotal * currentDestination.traditionalMarkupFactor
  );

  const selectedSummary: ComparatorSelection = {
    destination: currentDestination,
    guestTier: currentGuest,
    experienceTier: currentExperience,
    vowTotal,
    traditionalTotal,
    savings: traditionalTotal - vowTotal,
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="topo" className="min-h-screen bg-[#FAF8F5] text-[#1C2B27]">
      <Header onStartComparator={() => scrollToSection('comparador')} />

      <main>
        {/* Editorial Hero Section */}
        <section className="pt-10 pb-14 sm:pt-14 sm:pb-20 px-5 sm:px-8 border-b border-[#1C2B27]/10">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column: Editorial Proposition */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2 sm:py-4 space-y-8">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#1C2B27]/70 font-medium">
                    <span>Turismo</span>
                    <span aria-hidden="true">·</span>
                    <span>Experiências</span>
                    <span aria-hidden="true">·</span>
                    <span>Celebrações intimistas</span>
                  </div>

                  <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#1C2B27] leading-[1.06] tracking-[-0.015em] [text-wrap:balance]">
                    Destinos turísticos transformados em cenários para histórias de amor.
                  </h1>

                  <p className="text-base sm:text-lg text-[#1C2B27]/78 leading-relaxed max-w-xl">
                    Conectamos casais que desejam celebrar de forma intimista fora de sua cidade de residência — reunindo espaço da cerimônia, fornecedores locais, hospedagem dos convidados e roteiro turístico em uma única plataforma.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToSection('comparador')}
                      className="min-h-[44px] px-6 py-3.5 bg-[#B85D43] hover:bg-[#A24E36] text-[#FAF8F5] text-sm font-medium rounded-md inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2B27]"
                    >
                      <span>Comparar em 3 cliques</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href="#wedding-trip"
                      className="min-h-[44px] px-3 py-3 text-sm font-medium text-[#1C2B27] hover:text-[#B85D43] underline underline-offset-8 decoration-[#1C2B27]/25 hover:decoration-[#B85D43] inline-flex items-center transition-colors whitespace-nowrap"
                    >
                      Explorar Roteiro Wedding Trip
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-[#1C2B27]/65">
                    Exemplo real: casal de São Paulo celebrando para 20 convidados em Campos do Jordão durante 3 dias.
                  </p>
                </div>
              </div>

              {/* Right Column: Stretched Editorial Photography */}
              <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] rounded-xl overflow-hidden bg-[#1C2B27]">
                <ResilientImage
                  src={IMAGES.heroCeremony}
                  alt="Cerimônia intimista ao entardecer em terraço de pedra diante de montanhas e vale arborizado"
                  fallbackLabel="Vow Travel · Cerimônia na Serra"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C2B27]/90 via-[#1C2B27]/45 to-transparent p-6 sm:p-8 text-[#FAF8F5]">
                  <p className="text-xs text-[#C9A96E] font-medium mb-1">
                    Curadoria Vow Travel · Serra &amp; Litoral
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl font-medium">
                    Campos do Jordão · Ilhabela · Vale dos Vinhedos · Tiradentes
                  </p>
                </div>
              </div>
            </div>

            {/* Full-width 4-column Strip below Hero Split */}
            <div className="mt-12 pt-8 border-t border-[#1C2B27]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {JOURNEY_HIGHLIGHTS.map((item) => (
                <div key={item.num} className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-medium text-[#B85D43] tabular-nums">
                      {item.num}.
                    </span>
                    <h2 className="font-editorial text-xl font-semibold text-[#1C2B27]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-sm text-[#1C2B27]/72 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Integrated Ecosystem & 6-Step Journey */}
        <EcosystemSection />

        {/* Section 2: 3-Click Interactive Comparator */}
        <ThreeClickComparator
          selectedDestinationId={selectedDestinationId}
          selectedGuestId={selectedGuestId}
          selectedExperienceId={selectedExperienceId}
          onSelectDestination={setSelectedDestinationId}
          onSelectGuest={setSelectedGuestId}
          onSelectExperience={setSelectedExperienceId}
          onReserveClick={() => scrollToSection('curadoria')}
        />

        {/* Section 3: Mobile-First Wedding Trip Itinerary */}
        <WeddingTripSection
          selectedDestinationId={selectedDestinationId}
          onSelectDestination={setSelectedDestinationId}
          guestCount={currentGuest.count}
        />

        {/* Section 4: 9 Strategic Criteria Architecture */}
        <StrategicPillarsSection />

        {/* Section 5: Consultation / Lead Capture */}
        <ConsultationSection selectedSummary={selectedSummary} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#1C2B27] text-[#FAF8F5] py-12 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-editorial text-2xl font-semibold tracking-[0.06em]">
              VOW TRAVEL
            </p>
            <p className="text-sm text-[#FAF8F5]/70">
              Turismo regional, hospitalidade boutique e celebrações intimistas.
            </p>
          </div>

          <nav
            aria-label="Rodapé"
            className="flex flex-wrap items-center gap-6 text-sm text-[#FAF8F5]/75"
          >
            <a href="#ecossistema" className="hover:text-[#FAF8F5] transition-colors">
              Ecossistema
            </a>
            <a href="#comparador" className="hover:text-[#FAF8F5] transition-colors">
              Comparador
            </a>
            <a href="#wedding-trip" className="hover:text-[#FAF8F5] transition-colors">
              Wedding Trip
            </a>
            <a href="#arquitetura" className="hover:text-[#FAF8F5] transition-colors">
              Arquitetura
            </a>
          </nav>

          <p className="text-xs text-[#FAF8F5]/55">
            © {new Date().getFullYear()} Vow Travel. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
