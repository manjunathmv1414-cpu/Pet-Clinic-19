import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CloverPawsMark } from './ClinicIllustrations';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenPortal: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#why-choose-us' },
  { label: 'Services', href: '#services' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Gallery', href: '#facilities' },
  { label: 'Pet Tips', href: '#pet-tips' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onOpenBooking, onOpenPortal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9EF]/95 backdrop-blur-md border-b border-[#193B50]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#193B50] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087F8C] rounded-lg"
        >
          <CloverPawsMark className="w-9 h-9 shrink-0" />
          <span className="font-display font-bold text-xl tracking-tight">
            Clover<span className="text-[#087F8C]">Paws</span>
          </span>
        </a>

        {/* Zone 2: Single-line Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#193B50]/85 hover:text-[#087F8C] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#087F8C]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenPortal}
            className="text-sm font-semibold text-[#087F8C] hover:text-[#193B50] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#64B66B] cursor-pointer"
          >
            Patient Portal
          </button>
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm shadow-sm transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F8C]"
          >
            Book an Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#193B50]/15 bg-white text-[#193B50] hover:bg-[#E8F5EF] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFF9EF] border-t border-[#193B50]/10 px-4 py-5 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#193B50] hover:bg-[#E8F5EF] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-[#193B50]/10 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPortal();
              }}
              className="w-full py-3 px-4 rounded-xl border border-[#087F8C]/30 bg-[#E8F5EF] text-[#087F8C] font-display font-semibold text-sm cursor-pointer"
            >
              Open Patient Portal
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#087F8C] text-white font-display font-semibold text-sm cursor-pointer"
            >
              Book an Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
