import React, { useState } from 'react';
import {
  Check,
  Copy,
  Loader2,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { WASHINGTON_REGIONS } from '../data/washingtonData';
import type { StopCategory, WeekendItinerary } from '../types/itinerary';
import { ResilientImage } from './ResilientImage';

interface ItineraryWorkspaceProps {
  itinerary: WeekendItinerary | null;
  savedTrips: WeekendItinerary[];
  checkedPackingMap: Record<string, Record<string, boolean>>;
  isGenerating: boolean;
  isRefining: boolean;
  refineError: string | null;
  onSelectSavedTrip: (tripId: string) => void;
  onDeleteSavedTrip: (tripId: string) => void;
  onTogglePackingItem: (tripId: string, itemName: string) => void;
  onRefine: (instruction: string) => void;
  onScrollToPlanner: () => void;
}

const CATEGORY_LABELS: Record<StopCategory, string> = {
  trail: 'Trail Walk',
  dining: 'Dog-Friendly Dining',
  'ferry-transit': 'Ferry & Transit',
  lodging: 'Lodging',
  'town-stop': 'Town Stroll',
  viewpoint: 'Scenic Overlook',
};

const QUICK_REFINEMENTS = [
  'Swap outdoor afternoon stops for rain-friendly covered options',
  'Reduce walking distances to short stroller-friendly segments',
  'Switch stay to a pet-friendly Marriott Bonvoy or Sheraton Rewards hotel',
  'Add a dog-friendly cidery or winery patio stop',
];

function formatItineraryAsText(trip: WeekendItinerary): string {
  const lines: string[] = [
    `${trip.title} — ${trip.regionName}`,
    trip.subtitle,
    `Drive & Transit: ${trip.driveTimeFromOrigin}`,
    `Ferry Policy: ${trip.ferryPetPolicy}`,
    `Lodging: ${trip.lodgingRecommendation.name} (${trip.lodgingRecommendation.neighborhood}) — ${trip.lodgingRecommendation.rewardsAffiliation || 'Independent Property'}`,
    '',
    trip.summary,
    '',
  ];

  for (const day of trip.days) {
    lines.push(
      `=== ${day.dayLabel}: ${day.dateTitle} (${day.dailyWalkMiles} mi walk · ${day.dailyDriveMiles} mi drive) ===`
    );
    for (const stop of day.stops) {
      lines.push(
        `${stop.timeBlock} — ${stop.title} [${stop.locationName}]`,
        `  Surface: ${stop.surfaceType} · Leash: ${stop.leashRule} · Cost: ${stop.estimatedCost}`,
        `  ${stop.description}`,
        `  Small-Dog Advisory: ${stop.smallDogTip}`,
        ''
      );
    }
  }

  lines.push('=== Packing Checklist ===');
  for (const item of trip.packingChecklist) {
    lines.push(`- ${item.item}: ${item.reason}`);
  }

  return lines.join('\n');
}

export const ItineraryWorkspace: React.FC<ItineraryWorkspaceProps> = ({
  itinerary,
  savedTrips,
  checkedPackingMap,
  isGenerating,
  isRefining,
  refineError,
  onSelectSavedTrip,
  onDeleteSavedTrip,
  onTogglePackingItem,
  onRefine,
  onScrollToPlanner,
}) => {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [refineInput, setRefineInput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!itinerary) return;
    try {
      await navigator.clipboard.writeText(formatItineraryAsText(itinerary));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refineInput.trim() || isRefining) return;
    onRefine(refineInput.trim());
    setRefineInput('');
  };

  if (isGenerating) {
    return (
      <section
        id="itinerary-view"
        className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-t border-[#E2E7E3]"
      >
        <div className="bg-white border border-[#DCE2DD] rounded-xl p-6 sm:p-8 animate-pulse space-y-6">
          <div className="h-4 w-40 bg-[#E6EBE7] rounded" />
          <div className="h-9 w-2/3 bg-[#E6EBE7] rounded" />
          <div className="h-4 w-full max-w-2xl bg-[#EFF3EF] rounded" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E8ECE9]">
            <div className="h-24 bg-[#F4F6F4] rounded-lg" />
            <div className="h-24 bg-[#F4F6F4] rounded-lg" />
            <div className="h-24 bg-[#F4F6F4] rounded-lg" />
          </div>
          <div className="space-y-4 pt-6 border-t border-[#E8ECE9]">
            <div className="h-28 bg-[#F4F6F4] rounded-lg" />
            <div className="h-28 bg-[#F4F6F4] rounded-lg" />
            <div className="h-28 bg-[#F4F6F4] rounded-lg" />
          </div>
        </div>
      </section>
    );
  }

  if (!itinerary) {
    return (
      <section
        id="itinerary-view"
        className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-t border-[#E2E7E3]"
      >
        <div className="bg-white border border-[#DCE2DD] rounded-xl p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-2xl font-semibold text-[#18241E] mb-2">
            No itinerary selected
          </h2>
          <p className="text-sm text-[#526058] mb-6">
            Choose a Washington State region and small-dog profile above to generate your custom weekend plan.
          </p>
          <button
            type="button"
            onClick={onScrollToPlanner}
            className="min-h-[42px] px-5 py-2 text-sm font-medium text-white bg-[#1F5E45] hover:bg-[#174834] rounded-lg transition-colors cursor-pointer"
          >
            Open Trip Builder
          </button>
        </div>
      </section>
    );
  }

  const safeDayIndex =
    activeDayIndex < itinerary.days.length ? activeDayIndex : 0;
  const activeDay = itinerary.days[safeDayIndex];
  const regionMeta = WASHINGTON_REGIONS.find(
    (r) => r.id === itinerary.regionId
  );
  const tripChecked = checkedPackingMap[itinerary.id] ?? {};
  const checkedCount = itinerary.packingChecklist.filter(
    (p) => tripChecked[p.item]
  ).length;

  return (
    <section
      id="itinerary-view"
      className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-t border-[#E2E7E3]"
    >
      {/* Saved trips selector + export controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 no-print">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs font-medium text-[#526058] whitespace-nowrap shrink-0 mr-1">
            Saved Trips ({savedTrips.length})
          </span>
          {savedTrips.map((trip) => {
            const isSelected = trip.id === itinerary.id;
            return (
              <div key={trip.id} className="flex items-center shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveDayIndex(0);
                    onSelectSavedTrip(trip.id);
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap max-w-[230px] truncate cursor-pointer ${
                    isSelected
                      ? 'bg-[#18241E] text-white border-[#18241E]'
                      : 'bg-white text-[#47564E] border-[#DCE2DD] hover:border-[#9EB0A5]'
                  }`}
                  title={trip.title}
                >
                  {trip.regionName}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#18241E] bg-white border border-[#DCE2DD] hover:border-[#9EB0A5] rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1F5E45]" />
                Copied Plan
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Text
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#18241E] bg-white border border-[#DCE2DD] hover:border-[#9EB0A5] rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
          {savedTrips.length > 1 && (
            <button
              type="button"
              onClick={() => onDeleteSavedTrip(itinerary.id)}
              className="min-h-[40px] px-3 py-2 text-xs font-medium text-[#991B1B] bg-white border border-[#DCE2DD] hover:border-[#FCA5A5] rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              title="Remove saved trip"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Main Itinerary Editorial Container */}
      <div className="bg-white border border-[#DCE2DD] rounded-xl overflow-hidden">
        {/* Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#526058] mb-2">
                <span className="font-medium text-[#1F5E45]">
                  {itinerary.regionName}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  {itinerary.days.length} Days
                </span>
                <span aria-hidden="true">·</span>
                <span>{itinerary.driveTimeFromOrigin}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#18241E] text-balance mb-2">
                {itinerary.title}
              </h2>
              <p className="text-sm font-medium text-[#47564E] mb-4">
                {itinerary.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#35443C] leading-relaxed max-w-[70ch]">
                {itinerary.summary}
              </p>
            </div>

            {/* Key Logistics Strip (hairline divider, no nested boxes) */}
            <div className="mt-6 pt-6 border-t border-[#E8ECE9] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-medium text-[#526058] mb-1">
                  Recommended Stay
                </p>
                <p className="text-sm font-semibold text-[#18241E]">
                  {itinerary.lodgingRecommendation.name}
                </p>
                {itinerary.lodgingRecommendation.rewardsAffiliation && (
                  <p className="text-xs font-medium text-[#1F5E45] mt-0.5">
                    {itinerary.lodgingRecommendation.rewardsAffiliation}
                  </p>
                )}
                <p className="text-xs text-[#526058] mt-1">
                  {itinerary.lodgingRecommendation.petFeeNote}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#526058] mb-1">
                  Ferry & Transit Policy
                </p>
                <p className="text-sm font-semibold text-[#18241E]">
                  {itinerary.ferryRequired ? 'WSF Ferry Crossing' : 'Drive-Direct Route'}
                </p>
                <p className="text-xs text-[#526058] mt-1">
                  {itinerary.ferryPetPolicy}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#526058] mb-1">
                  Weather & Paw Care
                </p>
                <p className="text-xs text-[#35443C] leading-relaxed">
                  {itinerary.weatherAndPawNotes}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 min-h-[220px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#E8ECE9] bg-[#EFF3EF]">
            <ResilientImage
              src={regionMeta?.imagePath}
              regionId={itinerary.regionId}
              alt={regionMeta?.imageAlt ?? itinerary.regionName}
              fallbackTitle={itinerary.regionName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Lodging Note Line */}
        <div className="px-6 sm:px-8 py-4 bg-[#F8F9F7] border-t border-[#E8ECE9] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#47564E]">
          <span>
            <strong className="font-semibold text-[#18241E]">
              Why this lodging fits a small dog:
            </strong>{' '}
            {itinerary.lodgingRecommendation.whySmallDogFriendly}
          </span>
          <span className="font-medium text-[#526058] shrink-0">
            {itinerary.lodgingRecommendation.neighborhood}
          </span>
        </div>

        {/* Main Workspace Split: Left Timeline (8 cols) + Right Packing & Refine (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#E8ECE9]">
          {/* Daily Schedule Timeline */}
          <div className="lg:col-span-8 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8ECE9]">
              <div
                role="tablist"
                aria-label="Itinerary days"
                className="flex items-center gap-1 p-1 bg-[#EFF3EF] rounded-lg w-fit"
              >
                {itinerary.days.map((day, idx) => (
                  <button
                    key={day.dayNumber}
                    type="button"
                    role="tab"
                    aria-selected={safeDayIndex === idx}
                    onClick={() => setActiveDayIndex(idx)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      safeDayIndex === idx
                        ? 'bg-white text-[#18241E] shadow-xs'
                        : 'text-[#526058] hover:text-[#18241E]'
                    }`}
                  >
                    {day.dayLabel}
                  </button>
                ))}
              </div>

              {activeDay && (
                <div className="flex items-center gap-4 text-xs text-[#526058] font-mono-tabular">
                  <span>{activeDay.dailyWalkMiles} mi walk</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDay.dailyDriveMiles} mi drive</span>
                </div>
              )}
            </div>

            {activeDay && (
              <div className="pt-6">
                <h3 className="font-display text-xl font-semibold text-[#18241E] mb-6">
                  {activeDay.dateTitle}
                </h3>

                <div className="divide-y divide-[#E8ECE9]">
                  {activeDay.stops.map((stop) => (
                    <article
                      key={stop.id}
                      className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                    >
                      <div className="sm:col-span-3">
                        <p className="font-mono-tabular text-sm font-medium text-[#18241E]">
                          {stop.timeBlock}
                        </p>
                        <p className="text-xs text-[#526058] mt-0.5">
                          {CATEGORY_LABELS[stop.category] ?? stop.category}
                        </p>
                      </div>

                      <div className="sm:col-span-9 space-y-2.5">
                        <div>
                          <h4 className="text-base font-semibold text-[#18241E]">
                            {stop.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526058] mt-1">
                            <span>{stop.locationName}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">
                              {stop.driveOrWalkMinutes}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{stop.surfaceType}</span>
                            <span aria-hidden="true">·</span>
                            <span>{stop.estimatedCost}</span>
                          </div>
                        </div>

                        <p className="text-sm text-[#35443C] leading-relaxed">
                          {stop.description}
                        </p>

                        <div className="text-xs text-[#47564E]">
                          <strong className="font-medium text-[#18241E]">
                            Leash & Access:
                          </strong>{' '}
                          {stop.leashRule}
                        </div>

                        <div className="p-3 rounded-lg bg-[#FBF6EB] border border-[#EADBC0] text-xs text-[#78350F] leading-relaxed">
                          <strong className="font-semibold text-[#92400E]">
                            Small-Dog Advisory:
                          </strong>{' '}
                          {stop.smallDogTip}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Packing Checklist & Live Refiner */}
          <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E8ECE9] p-6 sm:p-8 bg-[#FAFBF9] space-y-8">
            {/* Packing Checklist */}
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E8ECE9] mb-4">
                <h3 className="font-display text-lg font-semibold text-[#18241E]">
                  Small-Dog Packing List
                </h3>
                <span className="font-mono-tabular text-xs text-[#526058]">
                  {checkedCount}/{itinerary.packingChecklist.length}
                </span>
              </div>

              <ul className="space-y-3">
                {itinerary.packingChecklist.map((entry) => {
                  const isChecked = Boolean(tripChecked[entry.item]);
                  return (
                    <li key={entry.item}>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() =>
                            onTogglePackingItem(itinerary.id, entry.item)
                          }
                          className="mt-0.5 w-4 h-4 rounded border-[#B7C3BC] text-[#1F5E45] focus:ring-[#1F5E45] cursor-pointer"
                        />
                        <span className="text-xs leading-relaxed">
                          <span
                            className={`block font-medium ${
                              isChecked
                                ? 'line-through text-[#7B8881]'
                                : 'text-[#18241E] group-hover:text-[#1F5E45]'
                            }`}
                          >
                            {entry.item}
                            {entry.essential ? ' · Essential' : ''}
                          </span>
                          <span className="block text-[#526058] mt-0.5">
                            {entry.reason}
                          </span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Refine Itinerary Controls */}
            <div className="pt-6 border-t border-[#E8ECE9] no-print">
              <h3 className="font-display text-lg font-semibold text-[#18241E] mb-1.5">
                Adjust This Itinerary
              </h3>
              <p className="text-xs text-[#526058] mb-3">
                Need rainy-day swaps, shorter walks, or a different meal neighborhood?
              </p>

              <div className="flex flex-col gap-1.5 mb-4">
                {QUICK_REFINEMENTS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={isRefining}
                    onClick={() => onRefine(suggestion)}
                    className="min-h-[38px] px-3 py-2 text-left text-xs font-medium text-[#35443C] bg-white border border-[#DCE2DD] hover:border-[#1F5E45] hover:text-[#1F5E45] rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <form onSubmit={handleRefineSubmit} className="space-y-2">
                <label htmlFor="refine-input" className="sr-only">
                  Custom itinerary adjustment
                </label>
                <input
                  id="refine-input"
                  type="text"
                  value={refineInput}
                  onChange={(e) => setRefineInput(e.target.value)}
                  placeholder="e.g., Add a scenic ferry morning stop"
                  disabled={isRefining}
                  className="w-full min-h-[40px] px-3 py-2 text-xs bg-white border border-[#D4DCD6] rounded-lg text-[#18241E] placeholder:text-[#7B8881] focus:outline-none focus:ring-2 focus:ring-[#1F5E45]"
                />
                <button
                  type="submit"
                  disabled={isRefining || !refineInput.trim()}
                  className="w-full min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-[#1F5E45] hover:bg-[#174834] disabled:opacity-50 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isRefining ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Updating Route…
                    </>
                  ) : (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      Update Itinerary
                    </>
                  )}
                </button>
              </form>

              {refineError && (
                <p role="alert" className="mt-2 text-xs text-[#991B1B]">
                  {refineError}
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
