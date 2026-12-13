import React from 'react';
import { motion } from 'motion/react';
import { ADVANTAGES } from '../config/business';

export const AdvantagesSection: React.FC = () => {
  return (
    <section className="border-b border-[#292929] bg-[#101010]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-3">
              KEUNGGULAN KAMI
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[48px] font-medium leading-[1.05] tracking-[-0.04em] text-[#F5F5F5]">
              KETELITIAN DALAM SETIAP PENANGANAN.
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Kami percaya bahwa solusi perbaikan yang baik dimulai dari pemahaman terhadap sistem
              dan penyebab permasalahan.
            </p>
          </div>
        </div>

        {/* Minimal Editorial Grid with Thin Hairline Dividers */}
        <div className="border-t border-[#292929] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#292929]">
          {ADVANTAGES.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="py-8 md:px-6 first:md:pl-0 last:md:pr-0 md:border-b lg:border-b-0 border-[#292929] flex flex-col justify-between gap-6"
            >
              <span className="font-mono text-xs text-[#F97316] tabular-nums">{item.number}</span>
              <div>
                <h3 className="font-[var(--font-display)] text-xl font-medium tracking-[-0.02em] text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
