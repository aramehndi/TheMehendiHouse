import { galleryItems } from "./gallery";

const serviceArtwork = {
  bridal: {
    src: "/images/home/bridal-mehendi.jpeg",
    width: 747,
    height: 1012,
    alt: "Bridal mehendi design",
  },
  engagement: {
    src: "/images/home/engagement-mehendi.jpeg",
    width: 916,
    height: 864,
    alt: "Engagement mehendi design",
  },
  guest: {
    src: "/images/home/wedding-guest-mehendi.jpeg",
    width: 904,
    height: 864,
    alt: "Wedding guest mehendi design",
  },
  festival: {
    src: "/images/home/festival-mehendi.jpeg",
    width: 792,
    height: 1009,
    alt: "Festival mehendi design",
  },
  rajasthani: galleryItems.find((item) => item.id === "rajasthani-home-cover"),
  minimal: {
    src: "/images/home/minimal-mehendi.jpeg",
    width: 864,
    height: 1152,
    alt: "Minimal mehendi design",
  },
  babyShower: {
    src: "/images/home/baby-shower-mehendi.jpeg",
    width: 864,
    height: 1152,
    alt: "Baby shower mehendi design",
  },
  party: {
    src: "/images/home/party&festival-mehendi.jpeg",
    width: 864,
    height: 1152,
    alt: "Party and festival mehendi design",
  },
};

export const serviceCategories = [
  "All",
  "Bridal",
  "Engagement",
  "Guest",
  "Festival",
  "Rajasthani",
  "Minimal",
  "Events",
];

export const services = [
  {
    id: "bridal-mehendi",
    category: "Bridal",
    title: "Bridal Mehendi",
    shortTitle: "Bridal",
    description:
      "Intricate, personalised mehendi designed around your wedding story, outfit and preferred style.",
    price: 2699,
    unit: "starting from",
    duration: "3–5 hours",
    popular: true,
    featured: true,
    tags: ["Full Hands", "Custom Design", "Wedding"],
    image: serviceArtwork.bridal.src,
    imageCredit: serviceArtwork.bridal,
  },
  {
    id: "engagement-mehendi",
    category: "Engagement",
    title: "Engagement Mehendi",
    shortTitle: "Engagement",
    description:
      "Elegant designs for engagement ceremonies, ring ceremonies and intimate celebrations.",
    price: 14999,
    unit: "starting from",
    duration: "2–3 hours",
    popular: false,
    featured: true,
    tags: ["Elegant", "Custom Design", "Engagement"],
    image: serviceArtwork.engagement.src,
    imageCredit: serviceArtwork.engagement,
  },
  {
    id: "wedding-guest",
    category: "Guest",
    title: "Wedding Guest Mehendi",
    shortTitle: "Guest Mehendi",
    description:
      "Quick and beautiful designs for bridesmaids, family members and wedding guests.",
    price: 349,
    unit: "starting from",
    duration: "30–60 min",
    popular: true,
    featured: true,
    tags: ["Guests", "Quick Designs", "Wedding"],
    image: serviceArtwork.guest.src,
    imageCredit: serviceArtwork.guest,
  },
  {
    id: "festival-mehendi",
    category: "Festival",
    title: "Festival Mehendi",
    shortTitle: "Festival",
    description:
      "Festive mehendi designs for celebrations, family gatherings and special occasions.",
    price: 299,
    unit: "starting from",
    duration: "1–3 hours",
    popular: false,
    featured: true,
    tags: ["Festive", "Celebrations", "Custom"],
    image: serviceArtwork.festival.src,
    imageCredit: serviceArtwork.festival,
  },
  {
    id: "rajasthani-mehendi",
    category: "Rajasthani",
    title: "Rajasthani Mehendi",
    shortTitle: "Rajasthani",
    description:
      "Traditional detailing, peacocks, florals and storytelling motifs inspired by classic Rajasthani art.",
    price: 599,
    unit: "starting from",
    duration: "3–4 hours",
    popular: false,
    featured: false,
    tags: ["Traditional", "Detailed", "Cultural"],
    image: serviceArtwork.rajasthani.src,
    imageCredit: serviceArtwork.rajasthani,
  },
  {
    id: "minimal-mehendi",
    category: "Minimal",
    title: "Minimal Mehendi",
    shortTitle: "Minimal",
    description:
      "Clean, modern and delicate designs for anyone who prefers a subtle mehendi look.",
    price: 149,
    unit: "starting from",
    duration: "30–60 min",
    popular: false,
    featured: false,
    tags: ["Minimal", "Modern", "Delicate"],
    image: serviceArtwork.minimal.src,
    imageCredit: serviceArtwork.minimal,
  },
  {
    id: "baby-shower",
    category: "Events",
    title: "Baby Shower Mehendi",
    shortTitle: "Baby Shower",
    description:
      "Sweet and comfortable designs for baby showers, godh bharai and family celebrations.",
    price: 1299,
    unit: "starting from",
    duration: "1–2 hours",
    popular: false,
    featured: false,
    tags: ["Baby Shower", "Family", "Custom"],
    image: serviceArtwork.babyShower.src,
    imageCredit: serviceArtwork.babyShower,
  },
  {
    id: "party-festival",
    category: "Events",
    title: "Party & Custom Mehendi",
    shortTitle: "Custom Party",
    description:
      "Fun, flexible custom mehendi for festivals, birthday parties, college events and celebrations.",
    price: 499,
    unit: "starting from",
    duration: "1–3 hours",
    popular: true,
    featured: false,
    tags: ["Party", "Festival", "Groups"],
    image: serviceArtwork.party.src,
    imageCredit: serviceArtwork.party,
  },
];

export const getService = (id) =>
  services.find((service) => service.id === id) ||
  (id === "arabic-mehendi"
    ? services.find((service) => service.id === "festival-mehendi")
    : undefined);
