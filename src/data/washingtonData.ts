import type {
  HotelRewardsProgram,
  TripPreferences,
  WashingtonRegionId,
  WeekendItinerary,
} from '../types/itinerary';

export interface RewardsHotelOption {
  id: string;
  name: string;
  programs: HotelRewardsProgram[];
  programLabel: string;
  city: string;
  regions: WashingtonRegionId[];
  petPolicySummary: string;
}

export const WASHINGTON_REWARDS_HOTELS: RewardsHotelOption[] = [
  {
    id: 'sheraton-grand-seattle',
    name: 'Sheraton Grand Seattle',
    programs: ['sheraton-rewards', 'marriott-bonvoy'],
    programLabel: 'Sheraton Rewards · Marriott Bonvoy',
    city: 'Seattle (Downtown / Ferry Hub)',
    regions: ['san-juan-islands', 'olympic-peninsula', 'bellingham-chuckanut'],
    petPolicySummary: 'Dogs welcome (confirm current weight/fee policy at booking); walkable to Colman Dock ferry.',
  },
  {
    id: 'sheraton-bellevue',
    name: 'Sheraton Bellevue Hotel',
    programs: ['sheraton-rewards', 'marriott-bonvoy'],
    programLabel: 'Sheraton Rewards · Marriott Bonvoy',
    city: 'Bellevue (I-90 / US-2 Gateway)',
    regions: ['leavenworth-cascades', 'walla-walla-wine'],
    petPolicySummary: 'Pet-friendly rooms available; quick highway access toward Snoqualmie & Stevens Pass.',
  },
  {
    id: 'springhill-bellingham',
    name: 'SpringHill Suites by Marriott Bellingham',
    programs: ['marriott-bonvoy'],
    programLabel: 'Marriott Bonvoy',
    city: 'Bellingham',
    regions: ['bellingham-chuckanut'],
    petPolicySummary: 'Pet-friendly suites with grass relief areas nearby; 10 min to Boulevard Park.',
  },
  {
    id: 'towneplace-bellingham',
    name: 'TownePlace Suites by Marriott Bellingham',
    programs: ['marriott-bonvoy'],
    programLabel: 'Marriott Bonvoy',
    city: 'Bellingham',
    regions: ['bellingham-chuckanut'],
    petPolicySummary: 'Extended-stay suites with kitchenettes; easy ground-level pet access.',
  },
  {
    id: 'courtyard-walla-walla',
    name: 'Courtyard by Marriott Walla Walla',
    programs: ['marriott-bonvoy'],
    programLabel: 'Marriott Bonvoy',
    city: 'Walla Walla',
    regions: ['walla-walla-wine'],
    petPolicySummary: 'Pet-friendly property adjacent to shaded Mill Creek walks and downtown patios.',
  },
  {
    id: 'residence-inn-wenatchee',
    name: 'Residence Inn by Marriott Wenatchee',
    programs: ['marriott-bonvoy'],
    programLabel: 'Marriott Bonvoy',
    city: 'Wenatchee (30 min from Leavenworth)',
    regions: ['leavenworth-cascades'],
    petPolicySummary: 'Pet-friendly suites beside the Apple Capital Loop riverfront trail.',
  },
  {
    id: 'springhill-wenatchee',
    name: 'SpringHill Suites by Marriott Wenatchee',
    programs: ['marriott-bonvoy'],
    programLabel: 'Marriott Bonvoy',
    city: 'Wenatchee (30 min from Leavenworth)',
    regions: ['leavenworth-cascades'],
    petPolicySummary: 'Quiet Bonvoy gateway stay along the Columbia River pathway.',
  },
  {
    id: 'fairfield-burlington',
    name: 'Fairfield Inn & Suites by Marriott Burlington',
    programs: ['marriott-bonvoy'],
    programLabel: 'Marriott Bonvoy',
    city: 'Burlington (25 min to Anacortes Ferry)',
    regions: ['san-juan-islands', 'bellingham-chuckanut'],
    petPolicySummary: 'Convenient pre-ferry Bonvoy base along SR-20 toward Anacortes terminal.',
  },
  {
    id: 'fairfield-bremerton',
    name: 'Fairfield Inn & Suites by Marriott Seattle Bremerton',
    programs: ['marriott-bonvoy'],
    programLabel: 'Marriott Bonvoy',
    city: 'Bremerton (Olympic Gateway)',
    regions: ['olympic-peninsula'],
    petPolicySummary: 'Waterfront gateway with easy morning drives up to Port Townsend and Hood Canal.',
  },
  {
    id: 'courtyard-olympia',
    name: 'Courtyard by Marriott Olympia',
    programs: ['marriott-bonvoy'],
    programLabel: 'Marriott Bonvoy',
    city: 'Olympia (South Sound Gateway)',
    regions: ['long-beach-coast', 'olympic-peninsula'],
    petPolicySummary: 'Pet-friendly Bonvoy stopover heading toward Long Beach Peninsula or Hood Canal.',
  },
];

export interface RegionGuideItem {
  id: WashingtonRegionId;
  name: string;
  subregion: string;
  driveFromSeattle: string;
  ferryNote: string;
  bestSeasons: string;
  smallDogHighlight: string;
  imagePath?: string;
  imageAlt: string;
  defaultSurface: string;
}

export const WASHINGTON_REGIONS: RegionGuideItem[] = [
  {
    id: 'san-juan-islands',
    name: 'San Juan Islands',
    subregion: 'Friday Harbor & Orcas Island',
    driveFromSeattle: '2h drive + 65m ferry',
    ferryNote: 'WSF Anacortes ferry · carriers inside cabin or leash on outer deck',
    bestSeasons: 'Spring through Early Fall',
    smallDogHighlight:
      'Gentle coastal bluffs at Lime Kiln & South Beach, plus heated harbor patios in Friday Harbor.',
    imagePath: '/src/assets/images/region_san_juan_1797106374765.jpg',
    imageAlt: 'Washington State ferry outer promenade deck crossing toward forested San Juan Islands',
    defaultSurface: 'Mowed bluff turf & packed gravel',
  },
  {
    id: 'leavenworth-cascades',
    name: 'Leavenworth & Wenatchee Valley',
    subregion: 'Central Cascades & Waterfront Park',
    driveFromSeattle: '2h 20m via US-2',
    ferryNote: 'No ferry required',
    bestSeasons: 'All 4 Seasons (snow coat in winter)',
    smallDogHighlight:
      'Flat riverside boardwalks at Blackbird Island and heated Bavarian biergarten courtyards.',
    imagePath: '/src/assets/images/region_leavenworth_1797106373781.jpg',
    imageAlt: 'Wooden riverside boardwalk trail near Leavenworth with Cascade mountain peaks',
    defaultSurface: 'Timber boardwalk & river gravel',
  },
  {
    id: 'olympic-peninsula',
    name: 'Olympic Peninsula & Port Townsend',
    subregion: 'Lake Crescent Foothills & Fort Worden',
    driveFromSeattle: '1h 50m via Edmonds–Kingston',
    ferryNote: 'Optional Edmonds–Kingston or Bainbridge WSF crossing',
    bestSeasons: 'Late Spring through Fall',
    smallDogHighlight:
      'Skip restricted National Park trails for leashed coastal bluffs at Fort Worden and Spruce Railroad paved paths.',
    imagePath: '/src/assets/images/region_olympic_1797106374129.jpg',
    imageAlt: 'Mossy boardwalk trail beside clear emerald water at Lake Crescent on the Olympic Peninsula',
    defaultSurface: 'Paved rail-trail & sandy coves',
  },
  {
    id: 'bellingham-chuckanut',
    name: 'Bellingham & Chuckanut Drive',
    subregion: 'Fairhaven, Boulevard Park & Larrabee',
    driveFromSeattle: '1h 35m via I-5 North',
    ferryNote: 'No ferry required',
    bestSeasons: 'Spring, Summer & Crisp Fall',
    smallDogHighlight:
      'Over-water boardwalks at Boulevard Park, calm tidepools at Teddy Bear Cove, and dog-friendly taprooms.',
    imagePath: '/src/assets/images/region_bellingham_1797106375221.jpg',
    imageAlt: 'Chuckanut Drive coastal cliff road overlooking Bellingham Bay and Salish Sea islands',
    defaultSurface: 'Over-water boardwalk & bayfront path',
  },
  {
    id: 'long-beach-coast',
    name: 'Long Beach Peninsula',
    subregion: 'Ilwaco, Discovery Trail & Cape Disappointment',
    driveFromSeattle: '3h 15m via I-5 South',
    ferryNote: 'No ferry required',
    bestSeasons: 'Summer & Storm-Watching Fall',
    smallDogHighlight:
      '8.5-mile paved Discovery Trail through coastal dunes keeps tiny paws clear of burrs and sharp driftwood.',
    imageAlt: 'Coastal dune boardwalk and Pacific headland illustration for Long Beach Peninsula',
    defaultSurface: 'Paved dune path & hard-packed sand',
  },
  {
    id: 'walla-walla-wine',
    name: 'Walla Walla Valley',
    subregion: 'Historic Main Street & Estate Vineyards',
    driveFromSeattle: '4h 15m via I-90 & US-12',
    ferryNote: 'No ferry required',
    bestSeasons: 'Spring Blossom & Fall Harvest',
    smallDogHighlight:
      'Shaded lawn tasting rooms and level tree-lined walks along Mill Creek and Pioneer Park.',
    imageAlt: 'Rolling golden foothills and vineyard rows illustration for Walla Walla Valley',
    defaultSurface: 'Shaded town sidewalks & lawn gardens',
  },
];

export const ORIGIN_CITIES = [
  'Seattle',
  'Bellevue',
  'Tacoma',
  'Olympia',
  'Bellingham',
  'Spokane',
  'Vancouver / Portland',
];

export const INTEREST_OPTIONS = [
  'Flat Waterfront Walks',
  'Heated Dog Patios',
  'Ferry & Island Hopping',
  'Wineries & Cideries',
  'Boutique Town Strolls',
  'Rain-Ready Indoor Stops',
];

export const DEFAULT_PREFERENCES: TripPreferences = {
  originCity: 'Seattle',
  region: 'bellingham-chuckanut',
  season: 'fall',
  duration: '2-day',
  pace: 'balanced',
  lodgingStyle: 'boutique-inn',
  hotelRewardsPrograms: [],
  preferredHotelName: '',
  interests: ['Flat Waterfront Walks', 'Heated Dog Patios', 'Boutique Town Strolls'],
  dog: {
    dogName: 'Pip',
    weightClass: 'small',
    mobility: 'easy-flat',
    temperament: 'social-patio',
    coatWeather: 'short-coat',
  },
};

export const STARTER_ITINERARY: WeekendItinerary = {
  id: 'starter_bellingham_chuckanut',
  createdAt: '2026-12-01T10:00:00.000Z',
  title: 'Salish Sea Boardwalks & Chuckanut Bay Weekend',
  regionId: 'bellingham-chuckanut',
  regionName: 'Bellingham & Chuckanut Drive',
  subtitle: 'Flat bayfront strolls, sheltered heated patios, and sandstone tide overlooks tailored for Pip',
  summary:
    'Designed for a 10–25 lb short-coated companion who enjoys lively patios and low-impact trails. This two-day route pairs Bellingham’s level over-water boardwalks with scenic stops along Chuckanut Drive, keeping daily walking under 3 miles with warm sheltered dining breaks.',
  driveTimeFromOrigin: '1 hr 35 min north from Seattle via I-5 (plus 20 min scenic Chuckanut detour)',
  ferryRequired: false,
  ferryPetPolicy: 'No ferry required for this route.',
  weatherAndPawNotes:
    'Coastal fall breezes off Bellingham Bay can chill short-coated small dogs quickly; bring a light fleece vest for boardwalk walks. Sandstone ledges at Larrabee and barnacles along tide lines can scrape soft paw pads—stick to packed gravel and timber walkways.',
  lodgingRecommendation: {
    name: 'Chrysalis Inn & Spa Bellingham (Fairhaven Bayfront)',
    neighborhood: 'Fairhaven / South Bay Trail',
    rewardsAffiliation: 'Independent Boutique Property',
    petFeeNote: 'Designated ground-floor pet-friendly rooms (~$50/stay); confirm weight & availability ahead.',
    whySmallDogFriendly:
      'Direct step-out access onto the paved South Bay Trail means morning potty walks require zero stairs or parking lot crossings.',
  },
  packingChecklist: [
    {
      item: 'Fleece or windproof sweater',
      reason: 'Short-coated small dogs lose heat rapidly along open Bellingham Bay boardwalks.',
      essential: true,
    },
    {
      item: 'Microfiber paw towel & wipe pouch',
      reason: 'Quick cleanup after damp cedar needles on the Interurban Trail.',
      essential: true,
    },
    {
      item: '6-ft fixed webbing leash (no retractables)',
      reason: 'Required on Bellingham city trails, Fairhaven sidewalks, and WA State Parks.',
      essential: true,
    },
    {
      item: 'Foldable patio blanket or mat',
      reason: 'Keeps small dogs warm off cold concrete on covered brewery and café patios.',
      essential: true,
    },
    {
      item: 'Washington Discover Pass',
      reason: 'Required for parking at Larrabee State Park and Clayton Beach.',
      essential: true,
    },
    {
      item: 'Collapsible water bowl & 1L bottle',
      reason: 'Public park fountains are often shut off from late fall through early spring.',
      essential: false,
    },
  ],
  days: [
    {
      dayNumber: 1,
      dayLabel: 'Day 1 · Saturday',
      dateTitle: 'Chuckanut Overlooks & Fairhaven Waterfront',
      dailyDriveMiles: 96,
      dailyWalkMiles: 2.6,
      stops: [
        {
          id: 'stop-1-1',
          timeBlock: '09:45 AM',
          title: 'Scenic Pullout & Gentle Stretch along Chuckanut Drive (SR-11)',
          category: 'viewpoint',
          locationName: 'Chuckanut Drive Turnouts & Teddy Bear Cove',
          driveOrWalkMinutes: '15 min stop',
          surfaceType: 'Paved turnout & packed dirt edge',
          leashRule: '6-ft leash required; keep clear of SR-11 shoulder traffic',
          smallDogTip:
            'Skip the steep stairs down to Teddy Bear Cove if knees or tiny legs are tired—enjoy the upper bluff viewpoint instead.',
          description:
            'Exit I-5 at Bow-Edison (Exit 231) to wind north along Washington’s dramatic sandstone coastal highway overlooking Samish Bay.',
          estimatedCost: 'Free',
        },
        {
          id: 'stop-1-2',
          timeBlock: '11:00 AM',
          title: 'Fragrance Lake Lower Creek Walk at Larrabee State Park',
          category: 'trail',
          locationName: 'Larrabee State Park (Lower Forest Loop)',
          driveOrWalkMinutes: '1.2 mi easy out-and-back',
          surfaceType: 'Wide packed forest soil & cedar bridges',
          leashRule: 'Leashed (max 8 ft) at all times',
          smallDogTip:
            'Instead of the steep 2-mile climb to Fragrance Lake, follow the level lower loop near Lost Lake trailhead or the flat Wildcat Cove path.',
          description:
            'Washington’s oldest state park offers towering Douglas firs, coastal ferns, and sheltered canopy that blocks bay winds.',
          estimatedCost: 'Discover Pass ($10/day or $30/yr)',
        },
        {
          id: 'stop-1-3',
          timeBlock: '12:45 PM',
          title: 'Heated Courtyard Lunch in Historic Fairhaven',
          category: 'dining',
          locationName: 'Fairhaven Village Green District',
          driveOrWalkMinutes: '12 min drive north',
          surfaceType: 'Brick courtyard & sheltered patio',
          leashRule: 'On-leash beside table; keep clear of walkway aisles',
          smallDogTip:
            'Ask for a corner table beside a patio heater and lay down a folded travel mat so your dog stays off damp brick.',
          description:
            'Settle into one of Fairhaven’s Victorian brick-lined patios for Pacific Northwest chowder or wood-fired sandwiches before strolling the bookshop block.',
          estimatedCost: '$35–$55',
        },
        {
          id: 'stop-1-4',
          timeBlock: '02:30 PM',
          title: 'Boulevard Park & Over-Water Taylor Dock Boardwalk',
          category: 'trail',
          locationName: 'Boulevard Park to Fairhaven South Bay Trail',
          driveOrWalkMinutes: '1.4 mi flat round-trip',
          surfaceType: 'Wide timber boardwalk & paved greenway',
          leashRule: '6-ft leash; yield to cyclists on shared greenway',
          smallDogTip:
            'Timber planks on Taylor Dock have narrow gaps—if your dog is under 8 lbs or hesitant over water slats, carry briefly or hug the solid edge.',
          description:
            'Glide smoothly above Bellingham Bay on the iconic over-water boardwalk with panoramic views of the San Juan Islands.',
          estimatedCost: 'Free',
        },
        {
          id: 'stop-1-5',
          timeBlock: '05:30 PM',
          title: 'Check-In & Fireside Taproom Dinner',
          category: 'dining',
          locationName: 'Boundary Bay / Kulshan Trackside Beer Garden area',
          driveOrWalkMinutes: '8 min drive',
          surfaceType: 'Covered garden patio & gravel yard',
          leashRule: 'Short leash; dog-friendly outdoor seating',
          smallDogTip:
            'Arrive slightly early around 5:15 PM to claim a covered fire-pit bench before evening crowds build.',
          description:
            'Unwind after your waterfront walk with local Bellingham craft pours and hearty pub fare in a famously dog-welcoming outdoor beer garden.',
          estimatedCost: '$40–$65',
        },
      ],
    },
    {
      dayNumber: 2,
      dayLabel: 'Day 2 · Sunday',
      dateTitle: 'Lake Padden Cedar Path & Bakery Morning',
      dailyDriveMiles: 102,
      dailyWalkMiles: 2.3,
      stops: [
        {
          id: 'stop-2-1',
          timeBlock: '08:45 AM',
          title: 'Morning Coffee & Pastry Window Walk',
          category: 'town-stop',
          locationName: 'Woods Coffee at Boulevard Park or Fairhaven Bakery',
          driveOrWalkMinutes: '10 min stroll from hotel',
          surfaceType: 'Paved waterfront path',
          leashRule: '6-ft leash',
          smallDogTip:
            'Morning dew on the waterfront lawn is heavy; keep a pocket towel handy for belly splashes.',
          description:
            'Start slowly with warm espresso and cardamom pastries overlooking quiet morning tide lines along Bellingham Bay.',
          estimatedCost: '$18–$28',
        },
        {
          id: 'stop-2-2',
          timeBlock: '10:15 AM',
          title: 'Lake Padden Flat Shoreline Loop',
          category: 'trail',
          locationName: 'Lake Padden Park (West & North Shore)',
          driveOrWalkMinutes: '12 min drive · 1.8 mi partial flat walk',
          surfaceType: 'Crushed limestone gravel (very gentle grade)',
          leashRule: 'Leashed on main perimeter trail (off-leash dog park is separate)',
          smallDogTip:
            'Stick to the main crushed-gravel loop rather than the fenced all-breed dog park if your small dog prefers calm spacing.',
          description:
            'A peaceful freshwater lake framed by cedar and hemlock trees, offering softer footing than concrete city paths.',
          estimatedCost: 'Free',
        },
        {
          id: 'stop-2-3',
          timeBlock: '12:30 PM',
          title: 'Midday Farm-to-Table Patio Stop Before Heading South',
          category: 'dining',
          locationName: 'Bow-Edison Village (Skagit Valley detour)',
          driveOrWalkMinutes: '25 min drive south',
          surfaceType: 'Quiet village sidewalk & garden patio',
          leashRule: '6-ft leash',
          smallDogTip:
            'Edison’s quiet single-street layout is stress-free for small dogs who dislike noisy urban intersections.',
          description:
            'Take the scenic Skagit flats route home via Edison for artisan bread, local cheese, or oysters on a rustic outdoor bench before joining I-5 south.',
          estimatedCost: '$30–$45',
        },
      ],
    },
  ],
};

export interface GuideRule {
  title: string;
  category: string;
  summary: string;
  detail: string;
}

export const WA_SMALL_DOG_GUIDE: GuideRule[] = [
  {
    title: 'Washington State Parks vs. National Parks',
    category: 'Trail Access',
    summary: 'State Parks welcome leashed dogs; National Parks restrict most trails.',
    detail:
      'Olympic, Mount Rainier, and North Cascades National Parks prohibit dogs on nearly all unpaved trails. Instead, anchor weekends in WA State Parks (Deception Pass, Larrabee, Fort Worden, Cape Disappointment) and National Forest lands using a Discover Pass or NW Forest Pass.',
  },
  {
    title: 'Washington State Ferries (WSF) Rules',
    category: 'Island Transit',
    summary: 'Carriers ride inside; leashed dogs stay on outer promenade decks.',
    detail:
      'Small dogs in a closed, ventilated pet carrier may accompany you inside passenger cabin seating areas (off seats). Leashed dogs outside a carrier are welcome on open outer decks or inside your vehicle—pack a windproof fleece for brisk Puget Sound crossings.',
  },
  {
    title: 'Coastal Barnacles & Raptor Awareness',
    category: 'Small-Dog Safety',
    summary: 'Protect soft pads on Puget Sound beaches and stay close at dusk.',
    detail:
      'Salish Sea beaches feature sharp barnacle-encrusted cobbles rather than soft sand; stick to boardwalks or bring paw balm. For toy breeds under 10 lbs, keep within a 6-ft leash near open coastal bluffs where bald eagles and osprey perch.',
  },
  {
    title: 'Covered Patios & Cidery Etiquette',
    category: 'Dining & Lodging',
    summary: 'WA health code limits indoor dogs to non-kitchen taprooms & patios.',
    detail:
      'Restaurants serving full prepared food restrict dogs to outdoor patios (many in WA have heaters and overhead awnings). Taprooms and wineries without on-site kitchens often welcome well-behaved small dogs indoors—always call ahead on busy holiday weekends.',
  },
];
