import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onStartComparator: () => void;
}

const NAV_ITEMS = [
  { label: 'Ecossistema', href: '#ecossistema' },
  { label: 'Comparador', href: '#comparador' },
  { label: 'Wedding Trip', href: '#wedding-trip' },
  { label: 'Arquitetura', href: '#arquitetura' },
];

export function Header({ onStartComparator }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#1C2B27]/10">
      <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="font-editorial text-xl sm:text-2xl font-semibold tracking-[0.06em] text-[#1C2B27] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85D43]"
        >
          VOW TRAVEL
        </a>

        {/* Zone 2: 4 Single-line Nav Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#1C2B27]/75"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#1C2B27] hover:underline underline-offset-8 decoration-[#B85D43] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85D43]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartComparator}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF8F5] bg-[#B85D43] hover:bg-[#A24E36] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2B27]"
          >
            Simular Roteiro
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1C2B27] hover:bg-[#1C2B27]/5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B85D43]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-b border-[#1C2B27]/12 px-5 py-5 space-y-4">
          <nav aria-label="Menu móvel" className="flex flex-col space-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2 text-base font-medium text-[#1C2B27] border-b border-[#1C2B27]/8"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartComparator();
            }}
            className="w-full py-3 px-4 text-sm font-medium text-[#FAF8F5] bg-[#B85D43] hover:bg-[#A24E36] rounded-md transition-colors cursor-pointer"
          >
            Simular Roteiro em 3 Cliques
          </button>
        </div>
      )}
    </header>
  );
}
