import React from 'react';
import { WA_SMALL_DOG_GUIDE } from '../data/washingtonData';

export const FieldGuideSection: React.FC = () => {
  return (
    <section
      id="guide"
      className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-t border-[#E2E7E3]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-medium text-[#1F5E45] mb-1.5">
            Washington Field Notes
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#18241E] text-balance mb-3">
            Local trail, ferry, and patio rules you need before packing
          </h2>
          <p className="text-sm text-[#526058] leading-relaxed">
            Traveling under 25 lbs changes what works in the Pacific Northwest—from ferry cabin allowances to sharp Salish Sea barnacles.
          </p>
        </div>

        <div className="lg:col-span-8 bg-white border border-[#DCE2DD] rounded-xl divide-y divide-[#E8ECE9]">
          {WA_SMALL_DOG_GUIDE.map((rule, index) => (
            <div key={rule.title} className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#526058] mb-1.5">
                <span className="font-mono-tabular">
                  0{index + 1}.
                </span>
                <span>{rule.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#1F5E45] font-medium">
                  {rule.summary}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#18241E] mb-2">
                {rule.title}
              </h3>
              <p className="text-sm text-[#35443C] leading-relaxed max-w-[70ch]">
                {rule.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
