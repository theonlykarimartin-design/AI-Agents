export type WashingtonRegionId =
  | 'san-juan-islands'
  | 'leavenworth-cascades'
  | 'olympic-peninsula'
  | 'bellingham-chuckanut'
  | 'long-beach-coast'
  | 'walla-walla-wine';

export type DogWeightClass = 'toy' | 'small';
export type DogMobility = 'stroller-sling' | 'easy-flat' | 'active-scramble';
export type DogTemperament = 'social-patio' | 'calm-quiet' | 'reactive-space';
export type DogCoatWeather = 'short-coat' | 'double-coat';
export type TripSeason = 'spring' | 'summer' | 'fall' | 'winter';
export type TripDuration = '2-day' | '3-day';
export type TripPace = 'relaxed' | 'balanced' | 'active';
export type LodgingStyle = 'boutique-inn' | 'cabin-cottage' | 'coastal-lodge';
export type HotelRewardsProgram = 'marriott-bonvoy' | 'sheraton-rewards';

export interface DogProfile {
  dogName: string;
  weightClass: DogWeightClass;
  mobility: DogMobility;
  temperament: DogTemperament;
  coatWeather: DogCoatWeather;
}

export interface TripPreferences {
  originCity: string;
  region: WashingtonRegionId | 'surprise-me';
  season: TripSeason;
  duration: TripDuration;
  pace: TripPace;
  lodgingStyle: LodgingStyle;
  hotelRewardsPrograms: HotelRewardsProgram[];
  preferredHotelName: string;
  interests: string[];
  dog: DogProfile;
}

export type StopCategory =
  | 'trail'
  | 'dining'
  | 'ferry-transit'
  | 'lodging'
  | 'town-stop'
  | 'viewpoint';

export interface ItineraryStop {
  id: string;
  timeBlock: string;
  title: string;
  category: StopCategory;
  locationName: string;
  driveOrWalkMinutes: string;
  surfaceType: string;
  leashRule: string;
  smallDogTip: string;
  description: string;
  estimatedCost: string;
}

export interface ItineraryDay {
  dayNumber: number;
  dayLabel: string;
  dateTitle: string;
  dailyDriveMiles: number;
  dailyWalkMiles: number;
  stops: ItineraryStop[];
}

export interface PackingItem {
  item: string;
  reason: string;
  essential: boolean;
}

export interface LodgingRecommendation {
  name: string;
  neighborhood: string;
  rewardsAffiliation: string;
  petFeeNote: string;
  whySmallDogFriendly: string;
}

export interface WeekendItinerary {
  id: string;
  createdAt: string;
  title: string;
  regionId: WashingtonRegionId;
  regionName: string;
  subtitle: string;
  summary: string;
  driveTimeFromOrigin: string;
  ferryRequired: boolean;
  ferryPetPolicy: string;
  weatherAndPawNotes: string;
  lodgingRecommendation: LodgingRecommendation;
  packingChecklist: PackingItem[];
  days: ItineraryDay[];
  preferencesSnapshot?: TripPreferences;
}
