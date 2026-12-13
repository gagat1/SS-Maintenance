import React from 'react';
import { BRAND_LOGO, BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';

const QUICK_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Portofolio', href: '#portfolio' },
  { label: 'Paket Perawatan', href: '#maintenance' },
  { label: 'Kontak', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#090909] text-[#A1A1AA]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#292929]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3 text-[#F5F5F5]">
              <img
                src={BRAND_LOGO}
                alt="Logo SS Maintenance"
                className="h-12 w-12 object-contain mix-blend-screen shrink-0"
              />
              <span className="font-[var(--font-display)] text-sm font-medium tracking-[-0.02em] text-[#F5F5F5]">
                {BUSINESS_CONFIG.brandName}
              </span>
            </div>
            <p className="text-sm text-[#A1A1AA]">{BUSINESS_CONFIG.descriptor}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#F97316]">
              {BUSINESS_CONFIG.tagline}
            </p>
          </div>

          {/* Menu */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#F5F5F5] mb-4">
              Menu
            </p>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Informasi */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#F5F5F5] mb-4">
              Informasi
            </p>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase text-[#737373]">Lokasi</dt>
                <dd className="text-[#A1A1AA]">{BUSINESS_CONFIG.location}.</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-[#737373]">Instagram</dt>
                <dd>
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
                  >
                    {BUSINESS_CONFIG.instagramHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-[#737373]">WhatsApp</dt>
                <dd>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F97316] hover:underline"
                  >
                    {BUSINESS_CONFIG.whatsappFooterDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#737373]">
          <p>© 2026 SS Maintenance. Seluruh Hak Dilindungi.</p>
          <p className="uppercase tracking-[0.06em]">
            Perawatan &amp; Perbaikan Mesin Espresso · Wonosobo, Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
};
