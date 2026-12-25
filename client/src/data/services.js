export const serviceCategories = [
  "All",
  "Bridal",
  "Engagement",
  "Guest",
  "Arabic",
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
    price: 2999,
    unit: "starting from",
    duration: "3–5 hours",
    popular: true,
    featured: true,
    tags: ["Full Hands", "Custom Design", "Wedding"],
    image:
      "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "engagement-mehendi",
    category: "Engagement",
    title: "Engagement Mehendi",
    shortTitle: "Engagement",
    description:
      "Elegant designs for engagement ceremonies, ring ceremonies and intimate celebrations.",
    price: 1999,
    unit: "starting from",
    duration: "2–3 hours",
    popular: false,
    featured: true,
    tags: ["Elegant", "Custom Design", "Engagement"],
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "wedding-guest",
    category: "Guest",
    title: "Wedding Guest Mehendi",
    shortTitle: "Guest Mehendi",
    description:
      "Quick and beautiful designs for bridesmaids, family members and wedding guests.",
    price: 799,
    unit: "starting from",
    duration: "30–60 min",
    popular: true,
    featured: true,
    tags: ["Guests", "Quick Designs", "Wedding"],
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "arabic-mehendi",
    category: "Arabic",
    title: "Arabic Mehendi",
    shortTitle: "Arabic",
    description:
      "Flowing floral trails and bold negative-space patterns for a contemporary finish.",
    price: 999,
    unit: "starting from",
    duration: "1–2 hours",
    popular: false,
    featured: true,
    tags: ["Floral", "Modern", "Arabic"],
    image:
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "rajasthani-mehendi",
    category: "Rajasthani",
    title: "Rajasthani Mehendi",
    shortTitle: "Rajasthani",
    description:
      "Traditional detailing, peacocks, florals and storytelling motifs inspired by classic Rajasthani art.",
    price: 2499,
    unit: "starting from",
    duration: "3–4 hours",
    popular: false,
    featured: false,
    tags: ["Traditional", "Detailed", "Cultural"],
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "minimal-mehendi",
    category: "Minimal",
    title: "Minimal Mehendi",
    shortTitle: "Minimal",
    description:
      "Clean, modern and delicate designs for anyone who prefers a subtle mehendi look.",
    price: 599,
    unit: "starting from",
    duration: "30–60 min",
    popular: false,
    featured: false,
    tags: ["Minimal", "Modern", "Delicate"],
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "baby-shower",
    category: "Events",
    title: "Baby Shower Mehendi",
    shortTitle: "Baby Shower",
    description:
      "Sweet and comfortable designs for baby showers, godh bharai and family celebrations.",
    price: 1499,
    unit: "starting from",
    duration: "1–2 hours",
    popular: false,
    featured: false,
    tags: ["Baby Shower", "Family", "Custom"],
    image:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "party-festival",
    category: "Events",
    title: "Party & Festival Mehendi",
    shortTitle: "Party",
    description:
      "Fun, flexible mehendi packages for festivals, birthday parties, college events and celebrations.",
    price: 999,
    unit: "starting from",
    duration: "1–3 hours",
    popular: true,
    featured: false,
    tags: ["Party", "Festival", "Groups"],
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85",
  },
];

export const getService = (id) => services.find((service) => service.id === id);
