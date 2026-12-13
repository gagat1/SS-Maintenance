import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { MAINTENANCE_PLANS, buildWhatsAppUrl } from '../config/business';

export const MaintenancePlansSection: React.FC = () => {
  return (
    <section id="maintenance" className="border-b border-[#292929] bg-[#090909]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-3">
              PAKET PERAWATAN
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] tracking-[-0.035em] text-[#F5F5F5]">
              RAWAT INVESTASI ANDA,
              <br />
              JAGA PERFORMA MESIN.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            Perawatan rutin membantu menjaga kondisi mesin, mengurangi risiko gangguan operasional,
            dan memperpanjang usia penggunaan komponen.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {MAINTENANCE_PLANS.map((plan, index) => {
            const waHref = buildWhatsAppUrl(
              `Halo SS Maintenance, saya ingin meminta penawaran untuk ${plan.tier} (${plan.subtitle}).`
            );
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between p-6 sm:p-7 rounded-[6px] border ${
                  plan.highlighted
                    ? 'border-[#F97316]/60 bg-[#1C1C1C]'
                    : 'border-[#292929] bg-[#151515]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#292929]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#737373] tabular-nums">
                      {plan.code}
                    </span>
                    {plan.highlighted && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#F97316]">
                        Perawatan Berkala
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-[var(--font-display)] text-xl font-medium tracking-[-0.02em] text-[#F5F5F5]">
                    {plan.tier} — {plan.subtitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{plan.summary}</p>

                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#737373]">
                    Cakupan:
                  </p>
                  <ul className="mt-3 pt-4 border-t border-[#292929] space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-[#F5F5F5]">
                        <Check
                          className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span className="text-[#A1A1AA]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[6px] font-mono text-xs uppercase tracking-[0.06em] transition-colors duration-150 ${
                    plan.highlighted
                      ? 'bg-[#F97316] text-[#090909] font-semibold hover:bg-[#ea680c]'
                      : 'border border-[#292929] bg-[#101010] text-[#F5F5F5] hover:border-[#737373] hover:bg-[#1C1C1C]'
                  }`}
                >
                  <span>Minta Penawaran</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 font-mono text-xs text-[#737373]">
          Catatan: Biaya disesuaikan dengan jenis mesin, kondisi kerusakan, kebutuhan suku cadang,
          dan tingkat pekerjaan.
        </p>
      </div>
    </section>
  );
};
