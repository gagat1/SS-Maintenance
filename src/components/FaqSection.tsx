import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/business';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="border-b border-[#292929] bg-[#101010]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-3">
              PERTANYAAN UMUM (FAQ)
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-[#F5F5F5]">
              ADA YANG INGIN ANDA TANYAKAN?
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Informasi singkat seputar merek mesin yang ditangani, layanan kunjungan, estimasi
              biaya, dan pengajuan servis.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[#292929] divide-y divide-[#292929]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs text-[#737373] group-hover:text-[#F97316] transition-colors tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-[var(--font-display)] text-base sm:text-lg font-medium text-[#F5F5F5] group-hover:text-[#F97316] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A1A1AA] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#F97316]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div id={`${item.id}-panel`} className="pb-5 pl-8 pr-6">
                      <p className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
