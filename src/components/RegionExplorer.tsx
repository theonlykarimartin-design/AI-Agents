import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WASHINGTON_REGIONS } from '../data/washingtonData';
import type { WashingtonRegionId } from '../types/itinerary';
import { ResilientImage } from './ResilientImage';

interface RegionExplorerProps {
  selectedRegion: WashingtonRegionId | 'surprise-me';
  onSelectRegionAndPlan: (regionId: WashingtonRegionId) => void;
}

export const RegionExplorer: React.FC<RegionExplorerProps> = ({
  selectedRegion,
  onSelectRegionAndPlan,
}) => {
  return (
    <section
      id="regions"
      className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-t border-[#E2E7E3] no-print"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-medium text-[#1F5E45] mb-1.5">
            Regional Overview
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#18241E] text-balance">
            Six Washington weekend corridors built for small companions
          </h2>
        </div>
        <p className="text-sm text-[#526058] max-w-md">
          Select any corridor to pre-load its seasonal footing, ferry rules, and drive timing into the trip builder.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {WASHINGTON_REGIONS.map((region) => {
          const isCurrent = selectedRegion === region.id;
          return (
            <article
              key={region.id}
              className={`bg-white border rounded-xl overflow-hidden flex flex-col justify-between transition-colors ${
                isCurrent ? 'border-[#1F5E45]' : 'border-[#DCE2DD]'
              }`}
            >
              <div>
                <div className="aspect-[4/3] bg-[#EFF3EF] overflow-hidden border-b border-[#E8ECE9]">
                  <ResilientImage
                    src={region.imagePath}
                    regionId={region.id}
                    alt={region.imageAlt}
                    fallbackTitle={region.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#526058] mb-1.5">
                    <span>{region.subregion}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      {region.driveFromSeattle}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#18241E] mb-2">
                    {region.name}
                  </h3>

                  <p className="text-sm text-[#35443C] leading-relaxed mb-4">
                    {region.smallDogHighlight}
                  </p>

                  <div className="pt-4 border-t border-[#E8ECE9] space-y-1.5 text-xs text-[#526058]">
                    <div>
                      <strong className="font-medium text-[#18241E]">
                        Typical Footing:
                      </strong>{' '}
                      {region.defaultSurface}
                    </div>
                    <div>
                      <strong className="font-medium text-[#18241E]">
                        Best Window:
                      </strong>{' '}
                      {region.bestSeasons}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onSelectRegionAndPlan(region.id)}
                  className="w-full min-h-[42px] px-4 py-2 text-xs font-semibold text-[#1F5E45] bg-[#EFF5F1] hover:bg-[#E2EDE7] rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  Plan {region.name} Weekend
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
