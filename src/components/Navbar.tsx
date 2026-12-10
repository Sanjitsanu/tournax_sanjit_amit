import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PageView } from '../types/tournament';
import { BrandLogo } from './BrandLogo';
import { WhatsAppButton } from './WhatsAppButton';

interface NavbarProps {
  currentView: PageView;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (view: PageView) => void;
}

const NAV_ITEMS: { label: string; view: PageView }[] = [
  { label: 'Home', view: 'home' },
  { label: 'Tournaments', view: 'all' },
  { label: 'Rules', view: 'rules' },
  { label: 'Report & Appeals', view: 'support' },
  { label: 'Contact Us', view: 'contact' },
  { label: 'Admin', view: 'admin' },
];

export function Navbar({ currentView, isDark, onToggleTheme, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: PageView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#090909]/95 backdrop-blur-md border-b border-zinc-200 dark:border-red-900/35 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Crest & Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] dark:focus-visible:ring-[#FF7518] rounded"
        >
          <BrandLogo size="sm" />
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentView === item.view ||
              ((currentView === 'details' || currentView === 'custom' || currentView === 'br' || currentView === 'big') &&
                item.view === 'all');
            return (
              <a
                key={item.view}
                href={`#${item.view}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.view);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] dark:focus-visible:ring-[#FF7518] rounded ${
                  isActive
                    ? 'text-[#090909] dark:text-white font-semibold'
                    : 'text-zinc-600 hover:text-[#DC2626] dark:text-zinc-400 dark:hover:text-[#FF7518]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#B91C1C] to-[#FF7518] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switch + Primary WhatsApp Action + Mobile Drawer */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-100 border border-zinc-300 text-[#090909] hover:border-[#DC2626] dark:bg-[#141418] dark:border-white/15 dark:text-white dark:hover:border-[#FF7518] transition-colors cursor-pointer shrink-0"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#FF7518]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
            )}
          </button>

          <div className="hidden sm:block">
            <WhatsAppButton variant="header" label="Join Tournament" />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-100 border border-zinc-300 text-[#090909] dark:bg-[#141418] dark:border-white/15 dark:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-50 dark:bg-[#141418] border-t border-zinc-200 dark:border-red-900/35 px-4 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = currentView === item.view;
              return (
                <a
                  key={item.view}
                  href={`#${item.view}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.view);
                  }}
                  className={`min-h-[44px] px-3 flex items-center text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#B91C1C] text-white'
                      : 'text-zinc-700 hover:bg-zinc-200 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-[#1E1E24]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#custom"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('custom');
              }}
              className={`min-h-[44px] px-3 flex items-center text-sm font-medium rounded-lg transition-colors ${
                currentView === 'custom'
                  ? 'bg-[#B91C1C] text-white'
                  : 'text-zinc-700 hover:bg-zinc-200 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-[#1E1E24]'
              }`}
            >
              Custom Tournament
            </a>
            <a
              href="#br"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('br');
              }}
              className={`min-h-[44px] px-3 flex items-center text-sm font-medium rounded-lg transition-colors ${
                currentView === 'br'
                  ? 'bg-[#B91C1C] text-white'
                  : 'text-zinc-700 hover:bg-zinc-200 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-[#1E1E24]'
              }`}
            >
              BR Tournament
            </a>
            <a
              href="#big"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('big');
              }}
              className={`min-h-[44px] px-3 flex items-center text-sm font-medium rounded-lg transition-colors ${
                currentView === 'big'
                  ? 'bg-[#B91C1C] text-white'
                  : 'text-zinc-700 hover:bg-zinc-200 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-[#1E1E24]'
              }`}
            >
              Big Tournament (16 Teams)
            </a>
          </nav>
          <div className="pt-2 border-t border-zinc-200 dark:border-white/10 sm:hidden">
            <WhatsAppButton variant="primary" label="Join Tournament" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
