import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG, HERO_IMAGE, buildWhatsAppUrl } from '../config/business';
import { SafeImage } from './SafeImage';

export const FinalCtaSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative border-b border-[#292929] bg-[#101010] overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <SafeImage src={HERO_IMAGE} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090909] via-[#090909]/80 to-[#090909]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Ajakan Menghubungi (CTA) */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-4">
              KONSULTASI &amp; PENANGANAN TEKNIS
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl lg:text-[52px] font-medium leading-[1.04] tracking-[-0.04em] text-[#F5F5F5]">
              MESIN ANDA,
              <br />
              SOLUSI TEKNIS KAMI.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#A1A1AA] max-w-2xl">
              Jangan biarkan gangguan mesin menghambat operasional bisnis kopi Anda. Percayakan
              kebutuhan perawatan dan perbaikan mesin espresso kepada SS Maintenance.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-[6px] bg-[#F97316] text-[#090909] font-mono text-xs font-semibold uppercase tracking-[0.06em] hover:bg-[#ea680c] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Hubungi Teknisi</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Hubungi SS Maintenance (Kontak Kami) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-[6px] border border-[#292929] bg-[#151515]/95 backdrop-blur-sm space-y-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316]">
                KONTAK KAMI
              </p>
              <h3 className="mt-2 font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5]">
                HUBUNGI SS MAINTENANCE
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Kami siap membantu kebutuhan konsultasi, perawatan, dan perbaikan mesin espresso
                Anda.
              </p>
            </div>

            <dl className="pt-5 border-t border-[#292929] space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#737373]">
                  Lokasi
                </dt>
                <dd className="mt-1 text-[#F5F5F5]">{BUSINESS_CONFIG.location}.</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#737373]">
                  Instagram
                </dt>
                <dd className="mt-1">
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
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#737373]">
                  WhatsApp
                </dt>
                <dd className="mt-1">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[#F97316] hover:underline"
                  >
                    {BUSINESS_CONFIG.whatsappDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
