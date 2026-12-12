import React, { useEffect, useState } from 'react';
import { FieldGuideSection } from './components/FieldGuideSection';
import { ItineraryWorkspace } from './components/ItineraryWorkspace';
import { RegionExplorer } from './components/RegionExplorer';
import { ResilientImage } from './components/ResilientImage';
import { TopBar } from './components/TopBar';
import { TripConfigurator } from './components/TripConfigurator';
import { DEFAULT_PREFERENCES, STARTER_ITINERARY } from './data/washingtonData';
import type {
  TripPreferences,
  WashingtonRegionId,
  WeekendItinerary,
} from './types/itinerary';

const SAVED_TRIPS_KEY = 'evergreen_paws_saved_trips_v1';
const PACKING_STATE_KEY = 'evergreen_paws_packing_v1';

function loadInitialTrips(): WeekendItinerary[] {
  try {
    const raw = window.localStorage.getItem(SAVED_TRIPS_KEY);
    if (!raw) return [STARTER_ITINERARY];
    const parsed = JSON.parse(raw) as WeekendItinerary[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [STARTER_ITINERARY];
  } catch {
    return [STARTER_ITINERARY];
  }
}

function loadInitialPacking(): Record<string, Record<string, boolean>> {
  try {
    const raw = window.localStorage.getItem(PACKING_STATE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, Record<string, boolean>>;
  } catch {
    return {};
  }
}

export default function App() {
  const [preferences, setPreferences] =
    useState<TripPreferences>(DEFAULT_PREFERENCES);
  const [savedTrips, setSavedTrips] = useState<WeekendItinerary[]>(() =>
    loadInitialTrips()
  );
  const [activeTripId, setActiveTripId] = useState<string>(
    () => loadInitialTrips()[0]?.id ?? STARTER_ITINERARY.id
  );
  const [checkedPackingMap, setCheckedPackingMap] = useState<
    Record<string, Record<string, boolean>>
  >(() => loadInitialPacking());

  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [isRefining, setIsRefining] = useState(false);
  const [refineError, setRefineError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_TRIPS_KEY, JSON.stringify(savedTrips));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedTrips]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PACKING_STATE_KEY,
        JSON.stringify(checkedPackingMap)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedPackingMap]);

  const activeItinerary =
    savedTrips.find((trip) => trip.id === activeTripId) ?? savedTrips[0] ?? null;

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGenerateError(null);
    setRefineError(null);

    try {
      const response = await fetch('/api/itinerary/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences),
      });

      const data = (await response.json()) as {
        itinerary?: WeekendItinerary;
        error?: string;
      };

      if (!response.ok || !data.itinerary) {
        throw new Error(
          data.error || 'Unable to generate custom itinerary right now.'
        );
      }

      const created = data.itinerary;
      setSavedTrips((prev) => [created, ...prev]);
      setActiveTripId(created.id);
      setTimeout(() => scrollToSection('itinerary-view'), 80);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unexpected error creating itinerary.';
      setGenerateError(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefine = async (instruction: string) => {
    if (!activeItinerary) return;
    setIsRefining(true);
    setRefineError(null);

    try {
      const response = await fetch('/api/itinerary/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itinerary: activeItinerary,
          instruction,
        }),
      });

      const data = (await response.json()) as {
        itinerary?: WeekendItinerary;
        error?: string;
      };

      if (!response.ok || !data.itinerary) {
        throw new Error(
          data.error || 'Unable to update this itinerary right now.'
        );
      }

      const updated = data.itinerary;
      setSavedTrips((prev) =>
        prev.map((trip) => (trip.id === updated.id ? updated : trip))
      );
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unexpected error updating itinerary.';
      setRefineError(message);
    } finally {
      setIsRefining(false);
    }
  };

  const handleDeleteSavedTrip = (tripId: string) => {
    setSavedTrips((prev) => {
      const remaining = prev.filter((trip) => trip.id !== tripId);
      if (remaining.length === 0) {
        setActiveTripId('');
      } else if (activeTripId === tripId) {
        setActiveTripId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleTogglePackingItem = (tripId: string, itemName: string) => {
    setCheckedPackingMap((prev) => {
      const currentTripMap = prev[tripId] ?? {};
      return {
        ...prev,
        [tripId]: {
          ...currentTripMap,
          [itemName]: !currentTripMap[itemName],
        },
      };
    });
  };

  const handleSelectRegionAndPlan = (regionId: WashingtonRegionId) => {
    setPreferences((prev) => ({ ...prev, region: regionId }));
    scrollToSection('planner');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#18241E]">
      <TopBar onCreatePlanClick={() => scrollToSection('planner')} />

      <main className="flex-1">
        {/* Hero Section: Balanced 2-Column Split + Full-Width Planning Strip */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16 no-print">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-sm font-medium text-[#1F5E45] mb-3">
                Washington State Weekend Travel Planner
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-[#18241E] text-balance mb-5">
                Custom Washington weekends built for small dogs
              </h1>
              <p className="text-base text-[#35443C] leading-relaxed max-w-[58ch] mb-7">
                Plan two- and three-day trips across Puget Sound, the Olympic foothills, and the Cascades with paw-friendly boardwalks, heated patios, lodging notes, and Washington State Ferry policies calibrated for dogs under 25 pounds.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('planner')}
                  className="min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-[#1F5E45] hover:bg-[#174834] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E45] focus-visible:ring-offset-2"
                >
                  Build Weekend Itinerary
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('itinerary-view')}
                  className="min-h-[46px] px-5 py-2.5 text-sm font-medium text-[#18241E] bg-white border border-[#DCE2DD] hover:border-[#9EB0A5] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  View Sample Route
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-[#DCE2DD] bg-[#EFF3EF]">
                <ResilientImage
                  src="/src/assets/images/hero_pnw_coast_1797106374219.jpg"
                  alt="Small terrier dog wearing a harness beside driftwood on a misty Washington State coast beach"
                  fallbackTitle="Washington Coast Small-Dog Travel"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-column full-width planning summary strip */}
          <div className="mt-10 pt-8 border-t border-[#E2E7E3] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <p className="font-mono-tabular text-lg sm:text-xl font-semibold text-[#18241E]">
                6 Corridors
              </p>
              <p className="text-xs sm:text-sm text-[#526058] mt-1">
                San Juans to Walla Walla Valley
              </p>
            </div>
            <div>
              <p className="font-mono-tabular text-lg sm:text-xl font-semibold text-[#18241E]">
                Under 25 lbs
              </p>
              <p className="text-xs sm:text-sm text-[#526058] mt-1">
                Paved, boardwalk & sling-ready pacing
              </p>
            </div>
            <div>
              <p className="font-mono-tabular text-lg sm:text-xl font-semibold text-[#18241E]">
                WSF Ferry Rules
              </p>
              <p className="text-xs sm:text-sm text-[#526058] mt-1">
                Cabin carrier & outer-deck guidance
              </p>
            </div>
            <div>
              <p className="font-mono-tabular text-lg sm:text-xl font-semibold text-[#18241E]">
                State & County
              </p>
              <p className="text-xs sm:text-sm text-[#526058] mt-1">
                Routes bypass dog-restricted NP trails
              </p>
            </div>
          </div>
        </section>

        <TripConfigurator
          preferences={preferences}
          onChange={setPreferences}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          errorMessage={generateError}
        />

        <ItineraryWorkspace
          itinerary={activeItinerary}
          savedTrips={savedTrips}
          checkedPackingMap={checkedPackingMap}
          isGenerating={isGenerating}
          isRefining={isRefining}
          refineError={refineError}
          onSelectSavedTrip={(id) => setActiveTripId(id)}
          onDeleteSavedTrip={handleDeleteSavedTrip}
          onTogglePackingItem={handleTogglePackingItem}
          onRefine={handleRefine}
          onScrollToPlanner={() => scrollToSection('planner')}
        />

        <RegionExplorer
          selectedRegion={preferences.region}
          onSelectRegionAndPlan={handleSelectRegionAndPlan}
        />

        <FieldGuideSection />
      </main>

      <footer className="border-t border-[#E2E7E3] bg-white no-print">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#526058]">
            <span className="font-display font-semibold text-[#18241E]">
              Evergreen Paws
            </span>
            <span aria-hidden="true">·</span>
            <span>Washington State Small-Dog Weekend Planner</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#526058]">
            <a href="#planner" className="hover:text-[#18241E] transition-colors">
              Trip Builder
            </a>
            <a href="#itinerary-view" className="hover:text-[#18241E] transition-colors">
              Saved Itineraries
            </a>
            <a href="#regions" className="hover:text-[#18241E] transition-colors">
              WA Regions
            </a>
            <a href="#guide" className="hover:text-[#18241E] transition-colors">
              Field Guide
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
