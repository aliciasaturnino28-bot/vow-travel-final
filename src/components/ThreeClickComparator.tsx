import { Check, ArrowRight } from 'lucide-react';
import {
  DESTINATIONS,
  EXPERIENCE_TIERS,
  GUEST_TIERS,
  DestinationOption,
  ExperienceTier,
  GuestTier,
} from '../data/vowData';

export interface ComparatorSelection {
  destination: DestinationOption;
  guestTier: GuestTier;
  experienceTier: ExperienceTier;
  vowTotal: number;
  traditionalTotal: number;
  savings: number;
}

interface ThreeClickComparatorProps {
  selectedDestinationId: string;
  selectedGuestId: string;
  selectedExperienceId: ExperienceTier['id'];
  onSelectDestination: (id: string) => void;
  onSelectGuest: (id: string) => void;
  onSelectExperience: (id: ExperienceTier['id']) => void;
  onReserveClick: (summary: ComparatorSelection) => void;
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);

export function ThreeClickComparator({
  selectedDestinationId,
  selectedGuestId,
  selectedExperienceId,
  onSelectDestination,
  onSelectGuest,
  onSelectExperience,
  onReserveClick,
}: ThreeClickComparatorProps) {
  const destination =
    DESTINATIONS.find((d) => d.id === selectedDestinationId) ?? DESTINATIONS[0];
  const guestTier =
    GUEST_TIERS.find((g) => g.id === selectedGuestId) ?? GUEST_TIERS[1];
  const experienceTier =
    EXPERIENCE_TIERS.find((e) => e.id === selectedExperienceId) ??
    EXPERIENCE_TIERS[1];

  const nightsFactor = experienceTier.days === 2 ? 1 : 2;
  const celebrationCost = Math.round(
    destination.baseCelebrationCost *
      (0.75 + guestTier.count * 0.015) *
      experienceTier.multiplier
  );
  const lodgingCost = Math.round(
    destination.perGuestLodgingCost *
      guestTier.count *
      (nightsFactor * 0.72) *
      (experienceTier.id === 'signature' ? 1.18 : 1)
  );
  const experienceCost = Math.round(
    destination.perGuestExperienceCost *
      guestTier.count *
      experienceTier.multiplier
  );

  const vowTotal = celebrationCost + lodgingCost + experienceCost;
  const traditionalTotal = Math.round(
    vowTotal * destination.traditionalMarkupFactor
  );
  const savings = traditionalTotal - vowTotal;

  const selectionSummary: ComparatorSelection = {
    destination,
    guestTier,
    experienceTier,
    vowTotal,
    traditionalTotal,
    savings,
  };

  return (
    <section
      id="comparador"
      className="bg-[#FAF8F5] py-20 sm:py-24 px-5 sm:px-8 border-b border-[#1C2B27]/10"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Heading */}
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs sm:text-sm font-medium text-[#B85D43]">
            UX sem fricção · Comparador em 3 cliques
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1C2B27] leading-[1.12] [text-wrap:balance]">
            Compare cenários, hospedagem e roteiro sem planilhas dispersas.
          </h2>
          <p className="text-base text-[#1C2B27]/75 leading-relaxed">
            Selecione destino, lista de convidados e estilo de fim de semana para visualizar o investimento integrado frente à contratação avulsa tradicional.
          </p>
        </div>

        {/* 3-Click Controls + Live Result Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 cols: 3 Click Steps */}
          <div className="lg:col-span-7 space-y-8">
            {/* Click 1: Destination */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h3 className="text-base font-semibold text-[#1C2B27]">
                  <span className="text-[#B85D43] tabular-nums mr-2">01.</span>
                  Escolha o destino turístico
                </h3>
                <span className="text-xs text-[#1C2B27]/60">
                  {destination.region}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DESTINATIONS.map((dest) => {
                  const active = dest.id === destination.id;
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => onSelectDestination(dest.id)}
                      className={`text-left p-4 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B85D43] ${
                        active
                          ? 'bg-[#1C2B27] border-[#1C2B27] text-[#FAF8F5]'
                          : 'bg-[#F2EDE6]/70 border-[#1C2B27]/12 text-[#1C2B27] hover:border-[#1C2B27]/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-editorial text-xl font-semibold">
                          {dest.name}
                        </span>
                        {active && (
                          <Check
                            className="w-4 h-4 text-[#C9A96E] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p
                        className={`text-xs ${
                          active ? 'text-[#FAF8F5]/75' : 'text-[#1C2B27]/65'
                        }`}
                      >
                        {dest.venueSample}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Click 2: Guest Count */}
            <div className="space-y-3 pt-2 border-t border-[#1C2B27]/10">
              <div className="flex items-baseline justify-between">
                <h3 className="text-base font-semibold text-[#1C2B27]">
                  <span className="text-[#B85D43] tabular-nums mr-2">02.</span>
                  Número de convidados
                </h3>
                <span className="text-xs text-[#1C2B27]/60">
                  Foco em celebrações intimistas
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {GUEST_TIERS.map((tier) => {
                  const active = tier.id === guestTier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => onSelectGuest(tier.id)}
                      className={`text-left p-3.5 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B85D43] ${
                        active
                          ? 'bg-[#B85D43] border-[#B85D43] text-[#FAF8F5]'
                          : 'bg-[#F2EDE6]/70 border-[#1C2B27]/12 text-[#1C2B27] hover:border-[#1C2B27]/35'
                      }`}
                    >
                      <span className="block text-base font-semibold tabular-nums whitespace-nowrap">
                        {tier.label}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          active ? 'text-[#FAF8F5]/85' : 'text-[#1C2B27]/65'
                        }`}
                      >
                        {tier.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Click 3: Experience Style */}
            <div className="space-y-3 pt-2 border-t border-[#1C2B27]/10">
              <div className="flex items-baseline justify-between">
                <h3 className="text-base font-semibold text-[#1C2B27]">
                  <span className="text-[#B85D43] tabular-nums mr-2">03.</span>
                  Formato da experiência
                </h3>
                <span className="text-xs text-[#1C2B27]/60">
                  {experienceTier.days} dias de programação
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {EXPERIENCE_TIERS.map((exp) => {
                  const active = exp.id === experienceTier.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => onSelectExperience(exp.id)}
                      className={`text-left p-4 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B85D43] ${
                        active
                          ? 'bg-[#1C2B27] border-[#1C2B27] text-[#FAF8F5]'
                          : 'bg-[#F2EDE6]/70 border-[#1C2B27]/12 text-[#1C2B27] hover:border-[#1C2B27]/35'
                      }`}
                    >
                      <span className="block font-editorial text-xl font-semibold mb-1">
                        {exp.name}
                      </span>
                      <span
                        className={`block text-xs leading-relaxed ${
                          active ? 'text-[#FAF8F5]/80' : 'text-[#1C2B27]/65'
                        }`}
                      >
                        {exp.summary}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Live Comparison Ledger */}
          <div className="lg:col-span-5 bg-[#F2EDE6] border border-[#1C2B27]/12 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="pb-5 border-b border-[#1C2B27]/12">
              <p className="text-xs font-medium text-[#B85D43] mb-1">
                Comparativo em tempo real · {destination.name}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C2B27]">
                {guestTier.label} · Plano {experienceTier.name}
              </h3>
              <p className="text-xs text-[#1C2B27]/70 mt-1">
                {destination.venueSample} · {destination.lodgingSample}
              </p>
            </div>

            {/* Itemized Breakdown */}
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#1C2B27]/80">
                  Celebração, espaço e fornecedores locais
                </dt>
                <dd className="font-semibold text-[#1C2B27] tabular-nums whitespace-nowrap">
                  {formatBRL(celebrationCost)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#1C2B27]/80">
                  Hospedagem bloqueada ({guestTier.count} conv.)
                </dt>
                <dd className="font-semibold text-[#1C2B27] tabular-nums whitespace-nowrap">
                  {formatBRL(lodgingCost)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#1C2B27]/80">
                  Passeios e roteiro Wedding Trip ({experienceTier.days}d)
                </dt>
                <dd className="font-semibold text-[#1C2B27] tabular-nums whitespace-nowrap">
                  {formatBRL(experienceCost)}
                </dd>
              </div>
            </dl>

            {/* Side-by-side comparison */}
            <div className="pt-5 border-t border-[#1C2B27]/12 space-y-3">
              <div className="flex items-center justify-between text-sm text-[#1C2B27]/65">
                <span>Contratação tradicional fragmentada</span>
                <span className="line-through tabular-nums">
                  {formatBRL(traditionalTotal)}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="block text-sm font-semibold text-[#1C2B27]">
                    Ecossistema Vow Travel
                  </span>
                  <span className="block text-xs text-[#1C2B27]/70">
                    Economia estimada de{' '}
                    <strong className="text-[#1C2B27] tabular-nums">
                      {formatBRL(savings)}
                    </strong>{' '}
                    com curadoria local
                  </span>
                </div>
                <span className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C2B27] tabular-nums whitespace-nowrap">
                  {formatBRL(vowTotal)}
                </span>
              </div>
            </div>

            {/* Included highlights */}
            <ul className="space-y-2 pt-3 border-t border-[#1C2B27]/10">
              {experienceTier.includedItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1C2B27]/80"
                >
                  <Check
                    className="w-4 h-4 text-[#B85D43] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onReserveClick(selectionSummary)}
              className="w-full py-3.5 px-5 bg-[#B85D43] hover:bg-[#A24E36] text-[#FAF8F5] text-sm font-medium rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2B27]"
            >
              <span>Solicitar curadoria para este roteiro</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
