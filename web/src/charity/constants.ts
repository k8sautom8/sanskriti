export const CHARITY_NAME = "Sanskriti Harrow";
export const CHARITY_DOMAIN = "sanskritiharrow.com";
export const CHARITY_URL = `https://${CHARITY_DOMAIN}`;
export const CHARITY_EMAIL = `info@${CHARITY_DOMAIN}`;
export const CHARITY_TAGLINE = "Celebrating Hindu culture & community in Harrow";
export const CHARITY_DESCRIPTION =
  "Sanskriti Harrow organises Hindu festivals — Holi, Ganpati, Diwali and more — across Harrow. Join our community, explore event stories, and support local charity campaigns.";
export const CHARITY_MISSION =
  "Sanskriti Harrow is a registered charity dedicated to preserving and celebrating Hindu heritage. We bring together local communities through vibrant festivals, cultural education, and charitable initiatives across Harrow and beyond.";

export const EVENT_TAGS = {
  PAST: "past-event",
  UPCOMING: "upcoming",
  CAMPAIGN: "campaign",
  HIGHLIGHT: "event-highlight",
} as const;

export const FESTIVAL_TAGS = {
  HOLI: "holi",
  GANPATI: "ganpati",
  DIWALI: "diwali",
  NAVRATRI: "navratri",
  JANMASHTAMI: "janmashtami",
} as const;

/** Unsplash images — free to use under https://unsplash.com/license */
export const FESTIVALS = [
  {
    id: FESTIVAL_TAGS.HOLI,
    name: "Holi",
    tag: FESTIVAL_TAGS.HOLI,
    description: "The festival of colours — joy, unity, and spring celebration.",
    gradient: "from-pink-500 via-orange-400 to-yellow-400",
    pattern: "charity-pattern-holi",
    imageUrl: "https://images.unsplash.com/photo-1773555670756-65a04b819874?auto=format&fit=crop&w=900&q=80",
    imageAlt: "People celebrating Holi festival with vibrant coloured powder in India",
    imageCredit: "Dibakar Roy / Unsplash",
  },
  {
    id: FESTIVAL_TAGS.GANPATI,
    name: "Ganpati",
    tag: FESTIVAL_TAGS.GANPATI,
    description: "Lord Ganesha's arrival — devotion, music, and community spirit.",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    pattern: "charity-pattern-ganpati",
    imageUrl: "https://images.unsplash.com/photo-1642139157942-6ec5326e937b?auto=format&fit=crop&w=900&h=520&fit=crop&q=85",
    imageAlt: "Decorated Ganesh Chaturthi stage with ornate Lord Ganesha idol in Mumbai",
    imageCredit: "Sonika Agarwal / Unsplash",
    imagePosition: "center 20%",
  },
  {
    id: FESTIVAL_TAGS.DIWALI,
    name: "Diwali",
    tag: FESTIVAL_TAGS.DIWALI,
    description: "The festival of lights — hope, prosperity, and togetherness.",
    gradient: "from-amber-400 via-yellow-500 to-orange-600",
    pattern: "charity-pattern-diwali",
    imageUrl: "https://images.unsplash.com/photo-1761057292491-74eae3d187fe?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Rows of glowing clay diyas with festive bokeh lights during Diwali night",
    imageCredit: "Unsplash",
  },
] as const;

export const IMPACT_STATS = [
  { value: "15+", label: "Years of service" },
  { value: "600+", label: "Community members" },
  { value: "8+", label: "Annual festivals" },
  { value: "100%", label: "Volunteer-led" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Sanskriti Harrow brought our whole family together. The Diwali celebration was magical — my children finally connected with their roots.",
    author: "Priya M.",
    role: "Harrow resident",
  },
  {
    quote:
      "Volunteering at Holi was the most rewarding experience. The energy, the colours, the community spirit — absolutely unforgettable.",
    author: "James K.",
    role: "Volunteer",
  },
  {
    quote: "As a charity, they do incredible work beyond festivals. Their campaigns genuinely help families in our local community.",
    author: "Anita S.",
    role: "Community supporter",
  },
] as const;

export const ALL_EVENT_TAGS = [
  EVENT_TAGS.PAST,
  EVENT_TAGS.UPCOMING,
  EVENT_TAGS.CAMPAIGN,
  EVENT_TAGS.HIGHLIGHT,
  ...Object.values(FESTIVAL_TAGS),
];

export function buildTagFilter(tags: string[]): string {
  const tagList = tags.map((t) => JSON.stringify(t)).join(", ");
  return `tag in [${tagList}]`;
}

export function buildPublicEventFilter(tags: string[]): string {
  return `visibility in ["PUBLIC"] && (${tags.map((t) => `tag in [${JSON.stringify(t)}]`).join(" || ")})`;
}
