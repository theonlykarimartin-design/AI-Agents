import React from 'react';
import { Loader2, SlidersHorizontal } from 'lucide-react';
import {
  INTEREST_OPTIONS,
  ORIGIN_CITIES,
  WASHINGTON_REGIONS,
  WASHINGTON_REWARDS_HOTELS,
} from '../data/washingtonData';
import type {
  DogCoatWeather,
  DogMobility,
  DogTemperament,
  DogWeightClass,
  HotelRewardsProgram,
  LodgingStyle,
  TripDuration,
  TripPace,
  TripPreferences,
  TripSeason,
  WashingtonRegionId,
} from '../types/itinerary';

interface TripConfiguratorProps {
  preferences: TripPreferences;
  onChange: (next: TripPreferences) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  errorMessage: string | null;
}

export const TripConfigurator: React.FC<TripConfiguratorProps> = ({
  preferences,
  onChange,
  onGenerate,
  isGenerating,
  errorMessage,
}) => {
  const updateField = <K extends keyof TripPreferences>(
    key: K,
    value: TripPreferences[K]
  ) => {
    onChange({ ...preferences, [key]: value });
  };

  const updateDogField = <K extends keyof TripPreferences['dog']>(
    key: K,
    value: TripPreferences['dog'][K]
  ) => {
    onChange({
      ...preferences,
      dog: { ...preferences.dog, [key]: value },
    });
  };

  const toggleInterest = (interest: string) => {
    const exists = preferences.interests.includes(interest);
    const nextInterests = exists
      ? preferences.interests.filter((item) => item !== interest)
      : [...preferences.interests, interest];
    updateField('interests', nextInterests);
  };

  const selectedRewards = preferences.hotelRewardsPrograms ?? [];

  const toggleRewardsProgram = (program: HotelRewardsProgram) => {
    const exists = selectedRewards.includes(program);
    const nextPrograms = exists
      ? selectedRewards.filter((item) => item !== program)
      : [...selectedRewards, program];
    const matchingHotels = WASHINGTON_REWARDS_HOTELS.filter((hotel) =>
      nextPrograms.some((p) => hotel.programs.includes(p))
    );
    const keepPreferred = matchingHotels.some(
      (h) => h.name === preferences.preferredHotelName
    );
    onChange({
      ...preferences,
      hotelRewardsPrograms: nextPrograms,
      preferredHotelName: keepPreferred ? preferences.preferredHotelName : '',
    });
  };

  const filteredRewardsHotels = WASHINGTON_REWARDS_HOTELS.filter((hotel) => {
    if (selectedRewards.length === 0) return false;
    return selectedRewards.some((p) => hotel.programs.includes(p));
  }).sort((a, b) => {
    if (preferences.region === 'surprise-me') return 0;
    const aInRegion = a.regions.includes(preferences.region) ? 0 : 1;
    const bInRegion = b.regions.includes(preferences.region) ? 0 : 1;
    return aInRegion - bInRegion;
  });

  const selectedRegionLabel =
    preferences.region === 'surprise-me'
      ? 'Best Match in Washington'
      : WASHINGTON_REGIONS.find((r) => r.id === preferences.region)?.name ?? 'Washington';

  return (
    <section
      id="planner"
      className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-t border-[#E2E7E3] no-print"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-medium text-[#1F5E45] mb-1.5">
            Custom Trip Builder
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#18241E] text-balance">
            Tailor your Washington weekend for small-dog legs and local rules
          </h2>
        </div>
        <p className="text-sm text-[#526058] max-w-md">
          Every route skips dog-restricted National Park trails and adjusts daily miles, surface footing, and patio warmth for your dog.
        </p>
      </div>

      <div className="bg-white border border-[#DCE2DD] rounded-xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left 7 columns: Route & Weekend Parameters */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8ECE9]">
              <h3 className="font-display text-lg font-semibold text-[#18241E]">
                01. Route & Weekend Style
              </h3>
              <span className="text-xs text-[#526058]">
                Washington State Departures
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="origin-city"
                  className="block text-sm font-medium text-[#18241E] mb-1.5"
                >
                  Departing From
                </label>
                <select
                  id="origin-city"
                  value={preferences.originCity}
                  onChange={(e) => updateField('originCity', e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#F8F9F7] border border-[#D4DCD6] rounded-lg text-[#18241E] focus:outline-none focus:ring-2 focus:ring-[#1F5E45] focus:border-[#1F5E45]"
                >
                  {ORIGIN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="lodging-style"
                  className="block text-sm font-medium text-[#18241E] mb-1.5"
                >
                  Preferred Lodging
                </label>
                <select
                  id="lodging-style"
                  value={preferences.lodgingStyle}
                  onChange={(e) =>
                    updateField('lodgingStyle', e.target.value as LodgingStyle)
                  }
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#F8F9F7] border border-[#D4DCD6] rounded-lg text-[#18241E] focus:outline-none focus:ring-2 focus:ring-[#1F5E45] focus:border-[#1F5E45]"
                >
                  <option value="boutique-inn">Walkable Boutique Inn</option>
                  <option value="cabin-cottage">Private Forest Cabin or Cottage</option>
                  <option value="coastal-lodge">Waterfront or Coastal Lodge</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#18241E] mb-2">
                Washington Region
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => updateField('region', 'surprise-me')}
                  className={`min-h-[42px] px-3.5 py-2 text-left text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap truncate cursor-pointer ${
                    preferences.region === 'surprise-me'
                      ? 'bg-[#1F5E45] text-white border-[#1F5E45]'
                      : 'bg-[#F8F9F7] text-[#35443C] border-[#DCE2DD] hover:border-[#9EB0A5]'
                  }`}
                >
                  Choose Best Match
                </button>
                {WASHINGTON_REGIONS.map((region) => (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() =>
                      updateField('region', region.id as WashingtonRegionId)
                    }
                    className={`min-h-[42px] px-3.5 py-2 text-left text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap truncate cursor-pointer ${
                      preferences.region === region.id
                        ? 'bg-[#1F5E45] text-white border-[#1F5E45]'
                        : 'bg-[#F8F9F7] text-[#35443C] border-[#DCE2DD] hover:border-[#9EB0A5]'
                    }`}
                  >
                    {region.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="block text-sm font-medium text-[#18241E] mb-1.5">
                  Season
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-[#EFF3EF] rounded-lg">
                  {(
                    [
                      ['spring', 'Spring'],
                      ['summer', 'Summer'],
                      ['fall', 'Fall'],
                      ['winter', 'Winter'],
                    ] as Array<[TripSeason, string]>
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => updateField('season', val)}
                      className={`min-h-[36px] px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        preferences.season === val
                          ? 'bg-white text-[#18241E] shadow-xs'
                          : 'text-[#526058] hover:text-[#18241E]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#18241E] mb-1.5">
                  Length
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-[#EFF3EF] rounded-lg">
                  {(
                    [
                      ['2-day', 'Sat–Sun'],
                      ['3-day', 'Fri–Sun'],
                    ] as Array<[TripDuration, string]>
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => updateField('duration', val)}
                      className={`min-h-[36px] px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        preferences.duration === val
                          ? 'bg-white text-[#18241E] shadow-xs'
                          : 'text-[#526058] hover:text-[#18241E]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#18241E] mb-1.5">
                  Daily Pace
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#EFF3EF] rounded-lg">
                  {(
                    [
                      ['relaxed', 'Slow'],
                      ['balanced', 'Steady'],
                      ['active', 'Full'],
                    ] as Array<[TripPace, string]>
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => updateField('pace', val)}
                      className={`min-h-[36px] px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        preferences.pace === val
                          ? 'bg-white text-[#18241E] shadow-xs'
                          : 'text-[#526058] hover:text-[#18241E]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#18241E] mb-1.5">
                Hotel Rewards Affiliation (Optional)
              </span>
              <p className="text-xs text-[#526058] mb-2.5">
                Filter stays for loyalty-eligible Washington properties. Sheraton properties participate in Marriott Bonvoy.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(
                  [
                    ['marriott-bonvoy', 'Marriott Bonvoy'],
                    ['sheraton-rewards', 'Sheraton Rewards'],
                  ] as Array<[HotelRewardsProgram, string]>
                ).map(([program, label]) => {
                  const active = selectedRewards.includes(program);
                  return (
                    <button
                      key={program}
                      type="button"
                      onClick={() => toggleRewardsProgram(program)}
                      className={`min-h-[42px] px-3.5 py-2 text-left text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#1F5E45] text-white border-[#1F5E45]'
                          : 'bg-[#F8F9F7] text-[#35443C] border-[#DCE2DD] hover:border-[#9EB0A5]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {selectedRewards.length > 0 && (
                <div className="mt-3">
                  <label
                    htmlFor="preferred-rewards-hotel"
                    className="block text-xs font-medium text-[#18241E] mb-1.5"
                  >
                    Select Participating Hotel (or auto-match route)
                  </label>
                  <select
                    id="preferred-rewards-hotel"
                    value={preferences.preferredHotelName}
                    onChange={(e) =>
                      updateField('preferredHotelName', e.target.value)
                    }
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#F8F9F7] border border-[#D4DCD6] rounded-lg text-[#18241E] focus:outline-none focus:ring-2 focus:ring-[#1F5E45] focus:border-[#1F5E45]"
                  >
                    <option value="">
                      Auto-select best pet-friendly hotel for corridor
                    </option>
                    {filteredRewardsHotels.map((hotel) => {
                      const matchesCorridor =
                        preferences.region !== 'surprise-me' &&
                        hotel.regions.includes(preferences.region);
                      return (
                        <option key={hotel.id} value={hotel.name}>
                          {hotel.name} — {hotel.city}
                          {matchesCorridor ? ' (Corridor match)' : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>
              )}
            </div>

            <div>
              <span className="block text-sm font-medium text-[#18241E] mb-2">
                Trip Priorities
              </span>
              <div className="flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((interest) => {
                  const active = preferences.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#E9F2ED] text-[#154531] border-[#1F5E45]'
                          : 'bg-white text-[#47564E] border-[#DCE2DD] hover:border-[#9EB0A5]'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 columns: Small-Dog Profile */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#E8ECE9] lg:pl-10 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8ECE9]">
              <h3 className="font-display text-lg font-semibold text-[#18241E]">
                02. Small-Dog Profile
              </h3>
              <span className="text-xs text-[#526058]">
                Up to 25 lbs
              </span>
            </div>

            <div>
              <label
                htmlFor="dog-name"
                className="block text-sm font-medium text-[#18241E] mb-1.5"
              >
                Dog’s Name (optional)
              </label>
              <input
                id="dog-name"
                type="text"
                maxLength={28}
                placeholder="e.g., Pip, Mochi, Barnaby"
                value={preferences.dog.dogName}
                onChange={(e) => updateDogField('dogName', e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#F8F9F7] border border-[#D4DCD6] rounded-lg text-[#18241E] placeholder:text-[#7B8881] focus:outline-none focus:ring-2 focus:ring-[#1F5E45] focus:border-[#1F5E45]"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-[#18241E] mb-1.5">
                Weight Class
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['toy', 'Under 10 lbs (Toy)'],
                    ['small', '10–25 lbs (Small)'],
                  ] as Array<[DogWeightClass, string]>
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => updateDogField('weightClass', val)}
                    className={`min-h-[42px] px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      preferences.dog.weightClass === val
                        ? 'bg-[#1F5E45] text-white border-[#1F5E45]'
                        : 'bg-[#F8F9F7] text-[#35443C] border-[#DCE2DD] hover:border-[#9EB0A5]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#18241E] mb-1.5">
                Walking Stamina & Footing
              </span>
              <div className="grid grid-cols-1 gap-2">
                {(
                  [
                    ['stroller-sling', 'Stroller or sling friendly (under 2 mi/day flat)'],
                    ['easy-flat', 'Easy flat trails & boardwalks (2–3.5 mi/day)'],
                    ['active-scramble', 'Active small hiker (3.5–6 mi/day moderate)'],
                  ] as Array<[DogMobility, string]>
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => updateDogField('mobility', val)}
                    className={`min-h-[40px] px-3.5 py-2 text-left text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      preferences.dog.mobility === val
                        ? 'bg-[#E9F2ED] text-[#154531] border-[#1F5E45]'
                        : 'bg-[#F8F9F7] text-[#35443C] border-[#DCE2DD] hover:border-[#9EB0A5]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="dog-temperament"
                  className="block text-sm font-medium text-[#18241E] mb-1.5"
                >
                  Social Comfort
                </label>
                <select
                  id="dog-temperament"
                  value={preferences.dog.temperament}
                  onChange={(e) =>
                    updateDogField(
                      'temperament',
                      e.target.value as DogTemperament
                    )
                  }
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F8F9F7] border border-[#D4DCD6] rounded-lg text-[#18241E] focus:outline-none focus:ring-2 focus:ring-[#1F5E45]"
                >
                  <option value="social-patio">Loves patios & crowds</option>
                  <option value="calm-quiet">Prefers quiet parks</option>
                  <option value="reactive-space">Needs extra space</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="dog-coat"
                  className="block text-sm font-medium text-[#18241E] mb-1.5"
                >
                  Coat & Weather
                </label>
                <select
                  id="dog-coat"
                  value={preferences.dog.coatWeather}
                  onChange={(e) =>
                    updateDogField(
                      'coatWeather',
                      e.target.value as DogCoatWeather
                    )
                  }
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F8F9F7] border border-[#D4DCD6] rounded-lg text-[#18241E] focus:outline-none focus:ring-2 focus:ring-[#1F5E45]"
                >
                  <option value="short-coat">Short coat (chills easily)</option>
                  <option value="double-coat">Double coat (weather hardy)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="mt-8 pt-6 border-t border-[#E8ECE9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm text-[#47564E]">
            <SlidersHorizontal className="w-4 h-4 text-[#1F5E45] shrink-0" />
            <span>
              {preferences.originCity} <span aria-hidden="true">→</span>{' '}
              <strong className="font-medium text-[#18241E]">
                {selectedRegionLabel}
              </strong>{' '}
              <span aria-hidden="true">·</span>{' '}
              {preferences.duration === '3-day' ? '3 Days' : '2 Days'}{' '}
              <span aria-hidden="true">·</span>{' '}
              {preferences.dog.dogName.trim() || 'Small dog'} (
              {preferences.dog.weightClass === 'toy' ? '<10 lbs' : '10–25 lbs'})
              {selectedRewards.length > 0 && (
                <>
                  {' '}
                  <span aria-hidden="true">·</span>{' '}
                  {preferences.preferredHotelName
                    ? preferences.preferredHotelName
                    : selectedRewards
                        .map((p) =>
                          p === 'marriott-bonvoy'
                            ? 'Marriott Bonvoy'
                            : 'Sheraton Rewards'
                        )
                        .join(' / ')}
                </>
              )}
            </span>
          </div>

          <button
            type="button"
            disabled={isGenerating}
            onClick={onGenerate}
            className="min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-[#1F5E45] hover:bg-[#174834] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors duration-150 flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E45] focus-visible:ring-offset-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Building Custom Itinerary…
              </>
            ) : (
              'Generate Custom Itinerary'
            )}
          </button>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mt-4 p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-sm text-[#991B1B]"
          >
            <strong className="font-semibold">Unable to generate itinerary:</strong>{' '}
            {errorMessage}
          </div>
        )}
      </div>
    </section>
  );
};
