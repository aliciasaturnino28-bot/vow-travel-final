import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ComparatorSelection } from './ThreeClickComparator';

interface ConsultationSectionProps {
  selectedSummary: ComparatorSelection;
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);

export function ConsultationSection({
  selectedSummary,
}: ConsultationSectionProps) {
  const [coupleNames, setCoupleNames] = useState('');
  const [email, setEmail] = useState('');
  const [originCity, setOriginCity] = useState('São Paulo, SP');
  const [targetMonth, setTargetMonth] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedNames = coupleNames.trim();
    const trimmedEmail = email.trim();
    const trimmedCity = originCity.trim();

    if (trimmedNames.length < 3) {
      setErrorMsg('Informe os nomes do casal para prepararmos a curadoria.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Informe um endereço de e-mail válido.');
      return;
    }

    if (!trimmedCity) {
      setErrorMsg('Informe a cidade de origem de vocês.');
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
  };

  return (
    <section
      id="curadoria"
      className="bg-[#FAF8F5] py-20 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left 5 cols: Editorial invitation + Selected Package Recap */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-medium text-[#B85D43]">
              Atendimento Personalizado
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1C2B27] leading-[1.12] [text-wrap:balance]">
              Transforme este roteiro no seu fim de semana.
            </h2>
            <p className="text-base text-[#1C2B27]/75 leading-relaxed">
              Nossa equipe conecta você diretamente aos espaços, fornecedores locais e pousadas selecionadas, garantindo segurança e personalização do início ao retorno.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#F2EDE6] border border-[#1C2B27]/12 space-y-3">
            <p className="text-xs font-medium text-[#B85D43]">
              Resumo selecionado no comparador
            </p>
            <p className="font-editorial text-2xl font-semibold text-[#1C2B27]">
              {selectedSummary.destination.name} ·{' '}
              {selectedSummary.guestTier.label}
            </p>
            <div className="flex items-center justify-between text-sm text-[#1C2B27]/80 pt-2 border-t border-[#1C2B27]/10">
              <span>Plano {selectedSummary.experienceTier.name}</span>
              <span className="font-semibold text-[#1C2B27] tabular-nums">
                {formatBRL(selectedSummary.vowTotal)}
              </span>
            </div>
          </div>
        </div>

        {/* Right 7 cols: Form */}
        <div className="lg:col-span-7 bg-[#F2EDE6]/60 border border-[#1C2B27]/12 rounded-xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 space-y-4">
              <CheckCircle2
                className="w-9 h-9 text-[#B85D43]"
                aria-hidden="true"
              />
              <h3 className="font-editorial text-3xl font-semibold text-[#1C2B27]">
                Proposta de curadoria registrada para {coupleNames}
              </h3>
              <p className="text-base text-[#1C2B27]/80 leading-relaxed max-w-xl">
                Enviaremos para <strong>{email}</strong> a disponibilidade de espaços, bloqueio de pousadas e o roteiro Wedding Trip em{' '}
                <strong>{selectedSummary.destination.name}</strong> saindo de{' '}
                <strong>{originCity}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#1C2B27] border border-[#1C2B27]/25 hover:border-[#1C2B27] rounded-md transition-colors cursor-pointer"
              >
                Ajustar dados ou simular outro destino
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="couple-names"
                    className="block text-sm font-medium text-[#1C2B27]"
                  >
                    Nomes do casal
                  </label>
                  <input
                    id="couple-names"
                    type="text"
                    required
                    placeholder="Ex: Marina e Rafael"
                    value={coupleNames}
                    onChange={(e) => setCoupleNames(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF8F5] border border-[#1C2B27]/20 rounded-md text-sm text-[#1C2B27] placeholder:text-[#1C2B27]/40 focus:outline-none focus:border-[#B85D43]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="couple-email"
                    className="block text-sm font-medium text-[#1C2B27]"
                  >
                    E-mail para contato
                  </label>
                  <input
                    id="couple-email"
                    type="email"
                    required
                    placeholder="voce@exemplo.com.br"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF8F5] border border-[#1C2B27]/20 rounded-md text-sm text-[#1C2B27] placeholder:text-[#1C2B27]/40 focus:outline-none focus:border-[#B85D43]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="origin-city"
                    className="block text-sm font-medium text-[#1C2B27]"
                  >
                    Cidade de residência
                  </label>
                  <input
                    id="origin-city"
                    type="text"
                    required
                    placeholder="Ex: São Paulo, SP"
                    value={originCity}
                    onChange={(e) => setOriginCity(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF8F5] border border-[#1C2B27]/20 rounded-md text-sm text-[#1C2B27] placeholder:text-[#1C2B27]/40 focus:outline-none focus:border-[#B85D43]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="target-month"
                    className="block text-sm font-medium text-[#1C2B27]"
                  >
                    Previsão de data (opcional)
                  </label>
                  <input
                    id="target-month"
                    type="text"
                    placeholder="Ex: Outubro de 2027"
                    value={targetMonth}
                    onChange={(e) => setTargetMonth(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF8F5] border border-[#1C2B27]/20 rounded-md text-sm text-[#1C2B27] placeholder:text-[#1C2B27]/40 focus:outline-none focus:border-[#B85D43]"
                  />
                </div>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-sm text-[#B85D43] font-medium"
                >
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#1C2B27]/65">
                  Curadoria sem compromisso com fornecedores locais verificados.
                </p>
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-3 bg-[#B85D43] hover:bg-[#A24E36] text-[#FAF8F5] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2B27]"
                >
                  Receber Curadoria Personalizada
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
