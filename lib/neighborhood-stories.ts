import { hendersonAreas } from "./site-config";

export type StoryCoordinates = {
  lat: number;
  lng: number;
};

export type StoryPlaceType =
  | "Place"
  | "Park"
  | "GolfCourse"
  | "ShoppingCenter";

export type StoryChapter = {
  id: string;
  title: string;
  placeType: StoryPlaceType;
  coords: StoryCoordinates;
  content: string;
};

export type NeighborhoodStory = {
  slug: (typeof hendersonAreas)[number]["slug"];
  name: string;
  center: StoryCoordinates;
  /** Answer-first summary: shown above the fold and reused in schema. */
  summary: string;
  chapters: ReadonlyArray<StoryChapter>;
  /** Neighborhood-specific FAQ appended to the shared FAQ set. */
  extraFaq: { question: string; answer: string };
};

/** City centroid for Henderson, NV (OpenStreetMap administrative boundary). */
export const hendersonCenter: StoryCoordinates = { lat: 36.0301388, lng: -114.9815488 };

/** ISO date of the last substantive edit to the story copy. */
export const STORIES_LAST_UPDATED = "2026-12-03";

/*
 * Coordinates are geocoded from OpenStreetMap place records (checked 2026-12-03).
 * Copy stays descriptive and neutral (amenities, layout, access); no
 * protected-class language or neighborhood-quality claims.
 */
export const neighborhoodStories: ReadonlyArray<NeighborhoodStory> = [
  {
    slug: "green-valley",
    name: "Green Valley",
    center: { lat: 36.0419624, lng: -115.0822389 },
    summary:
      "Green Valley is an established part of Henderson, Nevada, with mature landscaping, neighborhood parks, and retail around The District at Green Valley Ranch. Open houses here are easy to combine into one route.",
    chapters: [
      {
        id: "the-district-at-green-valley-ranch",
        title: "The District at Green Valley Ranch",
        placeType: "ShoppingCenter",
        coords: { lat: 36.0212866, lng: -115.0862144 },
        content:
          "Retail and dining hub for Green Valley Ranch. It works as a meal stop between open houses and a quick way to orient yourself before touring.",
      },
      {
        id: "paseo-verde-park",
        title: "Paseo Verde Park",
        placeType: "Park",
        coords: { lat: 36.022344, lng: -115.0653128 },
        content:
          "A park inside Green Valley Ranch. Walking the surrounding blocks shows the area's landscaping and street layout before you step inside a listing.",
      },
    ],
    extraFaq: {
      question: "What should I compare when touring Green Valley open houses?",
      answer:
        "Compare lot size, landscaping maturity, and distance to retail such as The District at Green Valley Ranch. Ask the listing agent for HOA dues and what they cover.",
    },
  },
  {
    slug: "anthem",
    name: "Anthem",
    center: { lat: 35.9545133, lng: -115.093254 },
    summary:
      "Anthem is a large master-planned community in southern Henderson, Nevada, with multiple villages and golf. Guard-gated sections may require agent registration, so confirm access before an open house.",
    chapters: [
      {
        id: "anthem-country-club",
        title: "Anthem Country Club",
        placeType: "GolfCourse",
        coords: { lat: 35.9657116, lng: -115.0851553 },
        content:
          "Golf club on Antienne Drive in Anthem. Golf-adjacent homes may carry additional association layers, so request a fee breakdown before you tour.",
      },
      {
        id: "anthem-hills-park",
        title: "Anthem Hills Park",
        placeType: "Park",
        coords: { lat: 35.9824603, lng: -115.0891159 },
        content:
          "A park in the Anthem Hills area. Use it as a landmark to orient yourself when moving between Anthem villages, since street patterns and amenities differ.",
      },
    ],
    extraFaq: {
      question: "Do guard-gated sections of Anthem require registration for open houses?",
      answer:
        "They may. Confirm access with the listing agent before you arrive, and note which Anthem village the home is in because gate rules can differ by section.",
    },
  },
  {
    slug: "inspirada",
    name: "Inspirada",
    center: { lat: 35.9403334, lng: -115.1330072 },
    summary:
      "Inspirada is a master-planned community in southwest Henderson, Nevada, with trails, parks, and ongoing new construction. Open-house schedules change as builders and resellers publish MLS times.",
    chapters: [
      {
        id: "inspirada-community",
        title: "Inspirada overview",
        placeType: "Place",
        coords: { lat: 35.9403334, lng: -115.1330072 },
        content:
          "The community center point used for this guide. Builders and resellers both hold open houses here, so schedules vary week to week.",
      },
      {
        id: "the-overlook-at-inspirada",
        title: "The Overlook at Inspirada",
        placeType: "Park",
        coords: { lat: 35.939755, lng: -115.1287653 },
        content:
          "A park within Inspirada. Stopping here shows the trail and park setting that shapes the community before you tour homes nearby.",
      },
    ],
    extraFaq: {
      question: "Are Inspirada open houses mostly new construction or resale?",
      answer:
        "Both. Builder model homes and resale listings publish open-house times separately, so check MLS times for each and confirm with the listing agent.",
    },
  },
  {
    slug: "cadence",
    name: "Cadence",
    center: { lat: 36.0603731, lng: -114.9778102 },
    summary:
      "Cadence is a newer master-planned community on the east side of Henderson, Nevada, built around Central Park with several builders. Model homes and resale listings often hold weekend open houses.",
    chapters: [
      {
        id: "cadence-overview",
        title: "Cadence overview",
        placeType: "Place",
        coords: { lat: 36.0603731, lng: -114.9778102 },
        content:
          "The community center point used for this guide. Multiple builders operate in Cadence, so model-home hours differ by sales office.",
      },
      {
        id: "cadence-central-park",
        title: "Cadence Central Park",
        placeType: "Park",
        coords: { lat: 36.0588542, lng: -114.9757734 },
        content:
          "Central Park anchors the Cadence master plan and hosts community events. Event days can affect parking and traffic near open houses.",
      },
    ],
    extraFaq: {
      question: "Can I tour Cadence model homes and resale open houses on the same day?",
      answer:
        "Yes. Group them by distance from Central Park, and confirm each builder's sales-office hours because they can differ from resale open-house times.",
    },
  },
  {
    slug: "macdonald-ranch",
    name: "MacDonald Ranch",
    center: { lat: 36.0022476, lng: -115.0652915 },
    summary:
      "MacDonald Ranch is a southeast Henderson, Nevada foothills master plan with villages such as Sunridge Heights and Sun City MacDonald Ranch. Hillside and valley-floor homes may show on different weekends.",
    chapters: [
      {
        id: "sun-city-macdonald-ranch",
        title: "Sun City MacDonald Ranch",
        placeType: "Place",
        coords: { lat: 36.0063226, lng: -115.076444 },
        content:
          "A Sun City village in MacDonald Ranch. Sun City communities are age-restricted, so verify current HOA age requirements before you tour.",
      },
      {
        id: "sunridge-heights",
        title: "Sunridge Heights",
        placeType: "Place",
        coords: { lat: 35.9943638, lng: -115.0947296 },
        content:
          "A hillside village in MacDonald Ranch. Elevation changes the views and the drive between homes, so plan hillside stops together.",
      },
      {
        id: "macdonald-highlands",
        title: "MacDonald Highlands",
        placeType: "Place",
        coords: { lat: 36.007726, lng: -115.044586 },
        content:
          "The upper foothills area of MacDonald Ranch. Confirm gate access and HOA details with the listing agent before arriving.",
      },
      {
        id: "dragon-ridge-country-club",
        title: "Dragon Ridge Country Club",
        placeType: "GolfCourse",
        coords: { lat: 36.0063877, lng: -115.0467816 },
        content:
          "Golf club on South Stephanie Street in MacDonald Highlands. Homes near the course may carry club or additional association costs, so ask for a fee breakdown.",
      },
    ],
    extraFaq: {
      question: "Are MacDonald Ranch open houses all in one area?",
      answer:
        "No. Hillside and valley-floor homes sit at different elevations and often show on different weekends, so group your stops by village.",
    },
  },
];

export function getNeighborhoodStory(
  slug: NeighborhoodStory["slug"],
): NeighborhoodStory {
  const story = neighborhoodStories.find((s) => s.slug === slug);
  if (!story) {
    throw new Error(`Unknown neighborhood story: ${slug}`);
  }
  return story;
}

export function googleMapsPlaceUrl({ lat, lng }: StoryCoordinates): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

export function getStoryFaqs(
  story: NeighborhoodStory,
): ReadonlyArray<{ question: string; answer: string }> {
  const stops = story.chapters.map((c) => c.title).join(", ");
  return [
    {
      question: `Where is ${story.name} in Henderson, NV?`,
      answer: story.summary,
    },
    {
      question: `Which landmarks help with a ${story.name} open house tour?`,
      answer: `Useful reference points are ${stops}. Each is mapped in the guide on this page.`,
    },
    {
      question: `How do I find ${story.name} open houses this weekend?`,
      answer:
        "Open-house times come from the MLS and change every week. Use the live listing search on this page, then confirm times with the listing agent or with Dr. Jan Duffy, REALTOR®.",
    },
    story.extraFaq,
  ];
}
