import { STRATEGIC_CRITERIA } from '../data/vowData';

export function StrategicPillarsSection() {
  return (
    <section
      id="arquitetura"
      className="bg-[#F2EDE6] py-20 sm:py-24 px-5 sm:px-8 border-b border-[#1C2B27]/10"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs sm:text-sm font-medium text-[#B85D43]">
              Arquitetura de Negócio · 9 Pilares
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C2B27] leading-[1.14] [text-wrap:balance]">
              Como a Vow Travel estrutura inovação, modelo de receita e impacto regional.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-base text-[#1C2B27]/75 leading-relaxed">
              Do modelo Kano de satisfação à geração de renda para fornecedores locais, cada critério estratégico garante que a celebração do casal impulsione o ecossistema turístico do destino escolhido.
            </p>
          </div>
        </div>

        {/* Clean 2-column editorial ledger with hairline dividers */}
        <div className="border-t border-[#1C2B27]/15">
          {STRATEGIC_CRITERIA.map((row) => (
            <div
              key={row.index}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-5 border-b border-[#1C2B27]/12 items-baseline"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="text-xs font-medium text-[#B85D43] tabular-nums">
                  {row.index}.
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1C2B27]">
                  {row.criterion}
                </h3>
              </div>
              <p className="md:col-span-8 text-sm sm:text-base text-[#1C2B27]/80 leading-relaxed">
                {row.application}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
