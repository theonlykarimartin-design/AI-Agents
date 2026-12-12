import React from 'react';

interface TopBarProps {
  onCreatePlanClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onCreatePlanClick }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F8F9F7]/95 backdrop-blur-sm border-b border-[#E2E7E3] no-print">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#18241E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E45] rounded"
        >
          Evergreen Paws
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#47564E]"
        >
          <a
            href="#planner"
            className="hover:text-[#18241E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Plan Trip
          </a>
          <a
            href="#itinerary-view"
            className="hover:text-[#18241E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Itinerary
          </a>
          <a
            href="#regions"
            className="hover:text-[#18241E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            WA Regions
          </a>
          <a
            href="#guide"
            className="hover:text-[#18241E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Field Guide
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onCreatePlanClick}
            className="px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-[#1F5E45] hover:bg-[#174834] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E45] focus-visible:ring-offset-2 cursor-pointer"
          >
            Create Weekend Plan
          </button>
        </div>
      </div>
    </header>
  );
};
