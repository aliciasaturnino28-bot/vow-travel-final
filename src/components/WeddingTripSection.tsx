import { useState } from 'react';
import { Calendar, Check, MapPin, Plus, Share2, Smartphone } from 'lucide-react';
import { DESTINATIONS, IMAGES, ItineraryBlock } from '../data/vowData';
import { ResilientImage } from './ResilientImage';

interface WeddingTripSectionProps {
  selectedDestinationId: string;
  onSelectDestination: (id: string) => void;
  guestCount: number;
}

type DayKey = 'friday' | 'saturday' | 'sunday';

const DAY_LABELS: { key: DayKey; label: string; short: string }[] = [
  { key: 'friday', label: 'Sexta-feira', short: 'Sexta' },
  { key: 'saturday', label: 'Sábado', short: 'Sábado' },
  { key: 'sunday', label: 'Domingo', short: 'Domingo' },
];

export function WeddingTripSection({
  selectedDestinationId,
  onSelectDestination,
  guestCount,
}: WeddingTripSectionProps) {
  const [activeDay, setActiveDay] = useState<DayKey>('saturday');
  const [addedActivities, setAddedActivities] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const destination =
    DESTINATIONS.find((d) => d.id === selectedDestinationId) ?? DESTINATIONS[0];

  const toggleActivity = (id: string) => {
    setAddedActivities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseBlocks = destination.itinerary[activeDay];
  const extraBlocks: ItineraryBlock[] = destination.optionalExperiences
    .filter((exp) => exp.day === activeDay && addedActivities.includes(exp.id))
    .map((exp) => ({
      time: exp.time,
      title: exp.title,
      location: exp.location,
      description: exp.description,
      category: 'Experiência',
    }));

  const combinedSchedule = [...extraBlocks, ...baseBlocks].sort((a, b) =>
    a.time.localeCompare(b.time)
  );

  const handleShareItinerary = async () => {
    const shareText = [
      `Roteiro Wedding Trip · ${destination.name} (${guestCount} convidados)`,
      `Sexta: ${destination.itinerary.friday.map((b) => `${b.time} ${b.title}`).join(' · ')}`,
      `Sábado: ${destination.itinerary.saturday.map((b) => `${b.time} ${b.title}`).join(' · ')}`,
      `Domingo: ${destination.itinerary.sunday.map((b) => `${b.time} ${b.title}`).join(' · ')}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="wedding-trip"
      className="bg-[#FAF8F5] py-20 sm:py-24 px-5 sm:px-8 border-b border-[#1C2B27]/10"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 cols: Story, Destination Photo & Optional Activity Toggles */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-medium text-[#B85D43]">
                Diferencial · Roteiro Wedding Trip no celular
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1C2B27] leading-[1.12] [text-wrap:balance]">
                O casamento se transforma em uma viagem de experiência.
              </h2>
              <p className="text-base text-[#1C2B27]/75 leading-relaxed max-w-2xl">
                Cada convidado recebe no celular o guia completo com horários da cerimônia, localização da pousada e passeios turísticos da região — movimentando a economia do destino durante todo o fim de semana.
              </p>
            </div>

            {/* Destination Selector Bar */}
            <div className="flex flex-wrap gap-2">
              {DESTINATIONS.map((dest) => {
                const active = dest.id === destination.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => onSelectDestination(dest.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B85D43] ${
                      active
                        ? 'bg-[#1C2B27] border-[#1C2B27] text-[#FAF8F5]'
                        : 'bg-[#F2EDE6] border-[#1C2B27]/12 text-[#1C2B27]/80 hover:text-[#1C2B27]'
                    }`}
                  >
                    {dest.name}
                  </button>
                );
              })}
            </div>

            {/* Editorial Photo Card */}
            <div className="overflow-hidden rounded-xl border border-[#1C2B27]/10 bg-[#F2EDE6]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <ResilientImage
                  src={
                    destination.id === 'campos'
                      ? IMAGES.camposGarden
                      : destination.heroImage
                  }
                  alt={`Celebração e roteiro Wedding Trip em ${destination.name}`}
                  fallbackLabel={destination.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#B85D43]">
                    Exemplo aplicado · {destination.region}
                  </p>
                  <p className="font-editorial text-2xl font-semibold text-[#1C2B27]">
                    Casamento em {destination.name} para {guestCount} convidados
                  </p>
                </div>
                <span className="text-xs text-[#1C2B27]/70 whitespace-nowrap">
                  {destination.typicalOrigin}
                </span>
              </div>
            </div>

            {/* Personalize Guest Experiences */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#1C2B27]">
                Personalize atividades turísticas extras para os convidados
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destination.optionalExperiences.map((exp) => {
                  const included = addedActivities.includes(exp.id);
                  const dayLabel =
                    exp.day === 'friday'
                      ? 'Sexta'
                      : exp.day === 'saturday'
                      ? 'Sábado'
                      : 'Domingo';
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => toggleActivity(exp.id)}
                      className={`text-left p-4 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B85D43] ${
                        included
                          ? 'bg-[#1C2B27] border-[#1C2B27] text-[#FAF8F5]'
                          : 'bg-[#F2EDE6]/80 border-[#1C2B27]/12 text-[#1C2B27] hover:border-[#1C2B27]/35'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span
                            className={`text-xs tabular-nums ${
                              included ? 'text-[#C9A96E]' : 'text-[#B85D43]'
                            }`}
                          >
                            {dayLabel} · {exp.time}
                          </span>
                          <span className="block text-sm font-semibold leading-snug">
                            {exp.title}
                          </span>
                          <span
                            className={`block text-xs ${
                              included
                                ? 'text-[#FAF8F5]/75'
                                : 'text-[#1C2B27]/65'
                            }`}
                          >
                            {exp.location}
                          </span>
                        </div>
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-md shrink-0 ${
                            included
                              ? 'bg-[#B85D43] text-[#FAF8F5]'
                              : 'bg-[#1C2B27]/8 text-[#1C2B27]'
                          }`}
                          aria-hidden="true"
                        >
                          {included ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Mobile-First Guest Pass Preview */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[400px] bg-[#1C2B27] text-[#FAF8F5] rounded-2xl border border-[#1C2B27] p-5 sm:p-6 space-y-5">
              {/* Mobile Header Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-[#FAF8F5]/12">
                <div className="flex items-center gap-2 text-xs text-[#C9A96E]">
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                  <span>Guia do Convidado · Mobile</span>
                </div>
                <span className="text-xs text-[#FAF8F5]/70 tabular-nums">
                  3 dias · {guestCount} conv.
                </span>
              </div>

              {/* Destination & Couple Header */}
              <div>
                <p className="text-xs text-[#C9A96E] mb-1">
                  Wedding Trip Pass
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FAF8F5]">
                  {destination.name}
                </h3>
                <p className="text-xs text-[#FAF8F5]/75 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B85D43]" aria-hidden="true" />
                  <span>{destination.lodgingSample}</span>
                </p>
              </div>

              {/* Mobile-First Touch Day Tabs (min 44px height) */}
              <div
                role="tablist"
                aria-label="Dias do roteiro Wedding Trip"
                className="grid grid-cols-3 gap-1.5 p-1 bg-[#FAF8F5]/[0.06] rounded-lg"
              >
                {DAY_LABELS.map((day) => {
                  const active = activeDay === day.key;
                  return (
                    <button
                      key={day.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDay(day.key)}
                      className={`min-h-[44px] px-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C9A96E] ${
                        active
                          ? 'bg-[#B85D43] text-[#FAF8F5]'
                          : 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
                      }`}
                    >
                      {day.label}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Timeline Blocks */}
              <div className="space-y-3" role="tabpanel">
                {combinedSchedule.map((block, idx) => (
                  <div
                    key={`${block.time}-${block.title}-${idx}`}
                    className="p-4 rounded-lg bg-[#FAF8F5]/[0.05] border border-[#FAF8F5]/10 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#C9A96E] tabular-nums">
                        {block.time}
                      </span>
                      <span className="text-[#FAF8F5]/65">
                        {block.category}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-[#FAF8F5]">
                      {block.title}
                    </h4>
                    <p className="text-xs text-[#FAF8F5]/70 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C9A96E] shrink-0" aria-hidden="true" />
                      <span>{block.location}</span>
                    </p>
                    <p className="text-xs text-[#FAF8F5]/80 leading-relaxed pt-1">
                      {block.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mobile Share Action */}
              <button
                type="button"
                onClick={handleShareItinerary}
                className="w-full min-h-[44px] px-4 py-3 rounded-md bg-[#FAF8F5] hover:bg-[#F2EDE6] text-[#1C2B27] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#B85D43]" aria-hidden="true" />
                    <span>Roteiro copiado para enviar aos convidados</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-[#1C2B27]" aria-hidden="true" />
                    <span>Copiar roteiro para WhatsApp dos convidados</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
