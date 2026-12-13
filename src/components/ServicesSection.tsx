import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, Cpu, Droplets, Gauge, Layers, Wrench } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl, type ServiceItem } from '../config/business';

const ICON_MAP: Record<
  ServiceItem['iconName'],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  wrench: Wrench,
  gauge: Gauge,
  cpu: Cpu,
  layers: Layers,
  droplets: Droplets,
  compass: Compass,
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="border-b border-[#292929] bg-[#090909]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-3">
              LAYANAN KAMI
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] tracking-[-0.035em] text-[#F5F5F5]">
              SOLUSI TEKNIS UNTUK SETIAP
              <br />
              KEBUTUHAN MESIN ANDA.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            Kami menyediakan berbagai layanan perawatan dan perbaikan mesin espresso yang
            disesuaikan dengan kondisi mesin dan kebutuhan operasional bisnis kopi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const waHref = buildWhatsAppUrl(
              `Halo SS Maintenance, saya ingin berkonsultasi mengenai layanan ${service.title}.`
            );
            return (
              <motion.a
                key={service.id}
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group text-left flex flex-col justify-between p-6 rounded-[6px] border border-[#292929] bg-[#151515] hover:border-[#737373] hover:bg-[#1C1C1C] transition-colors duration-150"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#292929]">
                    <span className="font-mono text-xs text-[#737373] group-hover:text-[#F97316] transition-colors tabular-nums">
                      {service.number}
                    </span>
                    <Icon
                      className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#F97316] transition-colors"
                      strokeWidth={1.6}
                    />
                  </div>

                  <h3 className="mt-5 font-[var(--font-display)] text-lg font-medium tracking-[-0.02em] text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-1.5 font-mono text-[11px] text-[#737373]">
                    {service.scope.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="text-[#F97316]" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#292929] flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-[#A1A1AA] group-hover:text-[#F5F5F5] transition-colors">
                  <span>Konsultasi via WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
