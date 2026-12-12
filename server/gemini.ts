import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import type {
  TripPreferences,
  WashingtonRegionId,
  WeekendItinerary,
} from '../src/types/itinerary.ts';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const REGION_DESCRIPTIONS: Record<WashingtonRegionId, string> = {
  'san-juan-islands': 'San Juan Islands (Friday Harbor, Orcas Island, Anacortes WSF Ferry)',
  'leavenworth-cascades': 'Leavenworth & Wenatchee River Valley (Central Cascades)',
  'olympic-peninsula': 'Olympic Peninsula & Port Townsend / Lake Crescent (Non-NP dog trails + Victorian waterfront)',
  'bellingham-chuckanut': 'Bellingham, Fairhaven & Chuckanut Drive (Larrabee & Boulevard Park)',
  'long-beach-coast': 'Long Beach Peninsula & Cape Disappointment (Discovery Trail & Ilwaco)',
  'walla-walla-wine': 'Walla Walla Valley & Historic Downtown (Dog-friendly tasting rooms & Pioneer Park)',
};

const ITINERARY_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: 'Editorial weekend trip title.' },
    regionId: {
      type: Type.STRING,
      description:
        'Must be one of: san-juan-islands, leavenworth-cascades, olympic-peninsula, bellingham-chuckanut, long-beach-coast, walla-walla-wine',
    },
    regionName: { type: Type.STRING, description: 'Human-readable region name in Washington State.' },
    subtitle: { type: Type.STRING, description: 'Short 1-line subtitle summarizing the weekend mood.' },
    summary: { type: Type.STRING, description: '2-3 sentence overview tailored specifically to the dog profile.' },
    driveTimeFromOrigin: { type: Type.STRING, description: 'Estimated drive/ferry time from origin city.' },
    ferryRequired: { type: Type.BOOLEAN },
    ferryPetPolicy: {
      type: Type.STRING,
      description: 'Specific Washington State Ferries or transit pet guidance for small dogs, or "No ferry required for this route."',
    },
    weatherAndPawNotes: {
      type: Type.STRING,
      description: 'Seasonal surface, temperature, rain/mud, and paw protection guidance for this region and dog coat.',
    },
    lodgingRecommendation: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        neighborhood: { type: Type.STRING },
        rewardsAffiliation: {
          type: Type.STRING,
          description:
            'Exact loyalty affiliation such as "Marriott Bonvoy", "Sheraton Rewards (Marriott Bonvoy)", or "Independent Property".',
        },
        petFeeNote: { type: Type.STRING },
        whySmallDogFriendly: { type: Type.STRING },
      },
      required: ['name', 'neighborhood', 'rewardsAffiliation', 'petFeeNote', 'whySmallDogFriendly'],
    },
    packingChecklist: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          item: { type: Type.STRING },
          reason: { type: Type.STRING },
          essential: { type: Type.BOOLEAN },
        },
        required: ['item', 'reason', 'essential'],
      },
    },
    days: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          dayNumber: { type: Type.INTEGER },
          dayLabel: { type: Type.STRING, description: 'e.g., "Day 1 · Saturday"' },
          dateTitle: { type: Type.STRING, description: 'Short theme title for the day.' },
          dailyDriveMiles: { type: Type.NUMBER },
          dailyWalkMiles: { type: Type.NUMBER },
          stops: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                timeBlock: { type: Type.STRING, description: 'e.g., "09:00 AM"' },
                title: { type: Type.STRING },
                category: {
                  type: Type.STRING,
                  description: 'One of: trail, dining, ferry-transit, lodging, town-stop, viewpoint',
                },
                locationName: { type: Type.STRING },
                driveOrWalkMinutes: { type: Type.STRING, description: 'e.g., "12 min drive" or "1.4 mi flat loop"' },
                surfaceType: { type: Type.STRING, description: 'e.g., "Paved boardwalk", "Crushed gravel", "Packed sand"' },
                leashRule: { type: Type.STRING, description: 'e.g., "6-ft leash", "Covered heated patio", "Carrier or lap on outer deck"' },
                smallDogTip: { type: Type.STRING, description: 'Actionable tip specifically for a small dog at this exact stop.' },
                description: { type: Type.STRING },
                estimatedCost: { type: Type.STRING, description: 'e.g., "$25–$40" or "Discover Pass ($10/day)" or "Free"' },
              },
              required: [
                'id',
                'timeBlock',
                'title',
                'category',
                'locationName',
                'driveOrWalkMinutes',
                'surfaceType',
                'leashRule',
                'smallDogTip',
                'description',
                'estimatedCost',
              ],
            },
          },
        },
        required: ['dayNumber', 'dayLabel', 'dateTitle', 'dailyDriveMiles', 'dailyWalkMiles', 'stops'],
      },
    },
  },
  required: [
    'title',
    'regionId',
    'regionName',
    'subtitle',
    'summary',
    'driveTimeFromOrigin',
    'ferryRequired',
    'ferryPetPolicy',
    'weatherAndPawNotes',
    'lodgingRecommendation',
    'packingChecklist',
    'days',
  ],
};

const SYSTEM_INSTRUCTION = `You are an expert Pacific Northwest travel concierge specializing in Washington State weekend getaways with small dogs (under 25 lbs).

CRITICAL REAL-WORLD WASHINGTON STATE ACCURACY RULES:
1. National Parks (Olympic National Park, Mount Rainier National Park, North Cascades National Park) STRICTLY PROHIBIT dogs on almost all unpaved trails (with tiny exceptions like Peabody Creek / Rialto Beach shoreline outside certain zones, Kalaloch Beach, or Ruby Beach—ALWAYS verify and prefer Washington State Parks, National Forest trails, county parks, and waterfront promenades where dogs are genuinely welcome!).
2. Washington State Ferries (WSF): Small dogs in carriers/kennels may ride inside passenger cabins in designated areas or stay on outer sun decks on a leash; larger/un-crated dogs stay on outer decks or inside vehicles. Mention wind protection for small dogs on outer decks.
3. Small-Dog Specifics: Account for small-dog realities—short legs and stamina limits, rough barnacles on Puget Sound rocky beaches, hot asphalt in Eastern WA summer, mud/wet belly chills for short coats in PNW rain, raptor/coyote awareness at dusk, Discover Pass vs. Northwest Forest Pass requirements, and truly dog-friendly heated patios or indoor-friendly cideries/taprooms where allowed.
4. Real Places Only: Recommend genuine, real Washington State towns, trails, state parks, beaches, ferries, and dining neighborhoods. Do not invent fake towns or trails.
5. Keep daily walking mileage realistic for the user's selected mobility level:
   - stroller-sling: flat paved promenades, boardwalks, < 2 miles/day.
   - easy-flat: gentle gravel/boardwalk trails, 2–3.5 miles/day, minimal elevation.
   - active-scramble: spirited small-dog hikes, 3.5–6 miles/day, moderate grade.
6. Respect temperament:
   - reactive-space: prioritize wide trails, off-peak quiet mornings, private cottages, uncrowded beaches, takeout picnics or spacious garden patios instead of tight downtown patios.
   - social-patio: vibrant downtown strolls, lively dog-friendly patios, breweries, markets.
   - calm-quiet: peaceful viewpoints, botanical/waterfront walks, quiet inns.
7. Hotel Rewards Affiliation Accuracy:
   - If the traveler selects Marriott Bonvoy or Sheraton Rewards, recommend a REAL pet-friendly Marriott Bonvoy or Sheraton property in that Washington corridor (for example: SpringHill Suites or TownePlace Suites Bellingham; Courtyard Walla Walla; Residence Inn or SpringHill Suites Wenatchee for Leavenworth; Fairfield Inn Burlington for San Juan ferry departures; Fairfield Inn Bremerton for Olympic Peninsula; Courtyard Olympia for Long Beach/South Sound; Sheraton Grand Seattle or Sheraton Bellevue Hotel for Puget Sound bases).
   - Never fabricate a non-existent chain hotel in a small town or island (e.g., there is no Sheraton in Friday Harbor or Leavenworth). If the exact destination town has no Bonvoy/Sheraton hotel, recommend the nearest real gateway property and explain the scenic morning drive clearly.`;

function normalizeRegionId(raw: string, fallback: WashingtonRegionId): WashingtonRegionId {
  const valid: WashingtonRegionId[] = [
    'san-juan-islands',
    'leavenworth-cascades',
    'olympic-peninsula',
    'bellingham-chuckanut',
    'long-beach-coast',
    'walla-walla-wine',
  ];
  return valid.includes(raw as WashingtonRegionId) ? (raw as WashingtonRegionId) : fallback;
}

export async function generateWeekendItinerary(
  prefs: TripPreferences
): Promise<WeekendItinerary> {
  const ai = getAiClient();
  const targetRegionLabel =
    prefs.region === 'surprise-me'
      ? 'Choose the best Washington State region among the 6 supported regions for this season, origin city, and small-dog profile.'
      : REGION_DESCRIPTIONS[prefs.region];

  const dayCount = prefs.duration === '3-day' ? 3 : 2;
  const dogName = prefs.dog.dogName.trim() || 'your small dog';
  const rewardsPrograms = prefs.hotelRewardsPrograms ?? [];
  const rewardsLabels = rewardsPrograms.map((p) =>
    p === 'marriott-bonvoy' ? 'Marriott Bonvoy' : 'Sheraton Rewards (Marriott Bonvoy)'
  );
  const rewardsRequirement = prefs.preferredHotelName?.trim()
    ? `Must feature "${prefs.preferredHotelName.trim()}" as the lodgingRecommendation (affiliated with ${rewardsLabels.join(' / ') || 'Hotel Rewards'}).`
    : rewardsLabels.length > 0
    ? `Must recommend a real pet-friendly hotel affiliated with: ${rewardsLabels.join(' or ')}.`
    : 'No loyalty program restriction (independent or boutique lodging matching lodgingStyle is great).';

  const prompt = `Create a custom ${dayCount}-day Washington State weekend itinerary for a traveler departing from ${prefs.originCity}, WA with ${dogName}.

Trip Parameters:
- Target Region: ${targetRegionLabel}
- Season: ${prefs.season}
- Duration: ${dayCount} days (${prefs.duration === '3-day' ? 'Friday afternoon through Sunday evening' : 'Saturday morning through Sunday evening'})
- Pace: ${prefs.pace}
- Lodging Style: ${prefs.lodgingStyle}
- Hotel Rewards Requirement: ${rewardsRequirement}
- Traveler Interests: ${prefs.interests.length > 0 ? prefs.interests.join(', ') : 'Balanced mix of gentle trails, waterfronts, and dog-friendly dining'}

Small Dog Profile:
- Name: ${dogName}
- Size: ${prefs.dog.weightClass === 'toy' ? 'Toy / under 10 lbs (carrier/sling adaptable)' : 'Small / 10–25 lbs'}
- Mobility & Stamina: ${prefs.dog.mobility}
- Temperament: ${prefs.dog.temperament}
- Coat & Weather Sensitivity: ${prefs.dog.coatWeather}

Include 4–6 concrete, well-timed stops per day (morning, midday, afternoon, evening), 6–8 practical small-dog packing items tailored to the season and region, and 1 specific lodging recommendation matching the lodging style.`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: ITINERARY_SCHEMA,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
  });

  const text = (response.text ?? '').trim();
  if (!text) {
    throw new Error('The itinerary service returned an empty response.');
  }

  const parsed = JSON.parse(text) as Omit<WeekendItinerary, 'id' | 'createdAt' | 'preferencesSnapshot'>;
  const fallbackRegion: WashingtonRegionId =
    prefs.region === 'surprise-me' ? 'bellingham-chuckanut' : prefs.region;

  return {
    ...parsed,
    id: `trip_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    regionId: normalizeRegionId(parsed.regionId, fallbackRegion),
    preferencesSnapshot: prefs,
  };
}

export async function refineWeekendItinerary(
  currentItinerary: WeekendItinerary,
  instruction: string
): Promise<WeekendItinerary> {
  const ai = getAiClient();

  const prompt = `Update the following Washington State weekend itinerary for a traveler with a small dog based on their refinement request.

User Refinement Request: "${instruction}"

Preserve the existing structure, region (${currentItinerary.regionName}), and accurate Washington State pet rules while cleanly modifying the stops, notes, or packing list to fulfill the request.

Current Itinerary JSON:
${JSON.stringify(currentItinerary)}`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: ITINERARY_SCHEMA,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
  });

  const text = (response.text ?? '').trim();
  if (!text) {
    throw new Error('The itinerary service returned an empty response during refinement.');
  }

  const parsed = JSON.parse(text) as Omit<WeekendItinerary, 'id' | 'createdAt' | 'preferencesSnapshot'>;

  return {
    ...parsed,
    id: currentItinerary.id,
    createdAt: currentItinerary.createdAt,
    regionId: normalizeRegionId(parsed.regionId, currentItinerary.regionId),
    preferencesSnapshot: currentItinerary.preferencesSnapshot,
  };
}
