export interface MenuItem {
  id: string;
  name: string;
  category: "steamed" | "fried" | "chutney" | "specials";
  price: number;
  pieces: number;
  dietary: "veg" | "non-veg" | "condiment";
  tag: string;
  description: string;
  spiceLevel: 1 | 2 | 3 | 4 | 5;
  image: string;
  isLegend?: boolean;
  ingredients: string[];
  availableAt: ("mamu-lama" | "k10-atlantis")[];
}

export interface StoreLocation {
  id: "mamu-lama" | "k10-atlantis";
  name: string;
  subtitle: string;
  tagline: string;
  address: string;
  landmark: string;
  city: string;
  area: string;
  type: string;
  hours: string;
  openHour: number; // 24hr format
  closeHour: number;
  pricing: string;
  amenities: {
    icon: string;
    label: string;
    highlight?: boolean;
  }[];
  vibe: string[];
  deliveryPartner: string;
  deliveryAvailable: boolean;
  image: string;
  badge: string;
}

export const SIGNATURE_LEGENDS: MenuItem[] = [
  {
    id: "chicken-steamed",
    name: "Chicken Steamed Momos",
    category: "steamed",
    price: 140,
    pieces: 10,
    dietary: "non-veg",
    tag: "Original Legend",
    description:
      "Tender minced chicken steeped in aromatic scallions, fresh ginger broth, and mountain herbs, encased in paper-thin translucent steamed wrappers.",
    spiceLevel: 3,
    image: "/images/chicken-steamed-momos.jpg",
    isLegend: true,
    ingredients: ["Fresh Chicken Mince", "Spring Onions", "Ginger Infusion", "Hand-Rolled Dough", "Secret Five-Spice"],
    availableAt: ["mamu-lama", "k10-atlantis"],
  },
  {
    id: "paneer-fried",
    name: "Paneer Fried Momos",
    category: "fried",
    price: 150,
    pieces: 10,
    dietary: "veg",
    tag: "Crispy Sensation",
    description:
      "Golden blistered exterior with a succulent, spiced cottage cheese and roasted bell pepper core. Crisp on the outside, velvety within.",
    spiceLevel: 4,
    image: "/images/paneer-fried-momos.jpg",
    isLegend: true,
    ingredients: ["Farm Fresh Paneer", "Capsicum & Onions", "Black Pepper", "Golden Crispy Shell", "Toasted Sesame"],
    availableAt: ["mamu-lama", "k10-atlantis"],
  },
  {
    id: "veg-steamed",
    name: "Veg Steamed Momos",
    category: "steamed",
    price: 130,
    pieces: 10,
    dietary: "veg",
    tag: "Pure Heritage",
    description:
      "Finely shredded garden cabbage, carrots, and spring greens infused with light sesame oil, steamed to tender, mouth-watering perfection.",
    spiceLevel: 2,
    image: "/images/veg-steamed-momos.jpg",
    isLegend: true,
    ingredients: ["Crisp Cabbage", "Shredded Carrots", "Spring Greens", "Sesame Essence", "Steamed Dumpling Skin"],
    availableAt: ["mamu-lama", "k10-atlantis"],
  },
];

export const ALL_MENU_ITEMS: MenuItem[] = [
  ...SIGNATURE_LEGENDS,
  {
    id: "fiery-chutney-extra",
    name: "Dragon Fiery Red Chilli Chutney (Extra Jar/Dip)",
    category: "chutney",
    price: 30,
    pieces: 1,
    dietary: "condiment",
    tag: "The Signature Secret",
    description:
      "The legendary, fire-roasted scarlet chilli and garlic oil concoction that made Dragon Momos a Vadodara cult icon. Intense heat, umami depth.",
    spiceLevel: 5,
    image: "/images/fiery-chutney.jpg",
    isLegend: false,
    ingredients: ["Sun-Dried Red Chillies", "Crushed Garlic", "Sichuan Pepper Oil", "Sea Salt", "Slow-Simmered Spices"],
    availableAt: ["mamu-lama", "k10-atlantis"],
  },
];

export const STORES: StoreLocation[] = [
  {
    id: "mamu-lama",
    name: "Dragon Momos Mamu Lama",
    subtitle: "The Cult Street Destination",
    tagline: "Vibrant Open-Air Street Experience Loved by College Students & Locals",
    address: "Subhanpura, Near Inorbit Mall",
    landmark: "Close to Inorbit Mall Subhanpura",
    city: "Vadodara",
    area: "Subhanpura",
    type: "Street Food & Outdoor Seating",
    hours: "Open Evenings (5:30 PM – 11:30 PM)",
    openHour: 17,
    closeHour: 23,
    pricing: "₹130 – ₹150 for 10 Pieces",
    amenities: [
      { icon: "UtensilsCrossed", label: "Outdoor Seating", highlight: true },
      { icon: "Wifi", label: "Free High-Speed WiFi", highlight: true },
      { icon: "SmartphoneNfc", label: "NFC & UPI Payments", highlight: true },
      { icon: "Bike", label: "Swiggy Delivery Available", highlight: true },
      { icon: "Sparkles", label: "Signature Red Chilli Chutney" },
      { icon: "Users", label: "Youth & Student Favorite" },
    ],
    vibe: ["Vibrant Street Energy", "Outdoor Evening Hangout", "Fast & Piping Hot", "Pocket-Friendly"],
    deliveryPartner: "Swiggy",
    deliveryAvailable: true,
    image: "/images/dragon-vibe.jpg",
    badge: "Student & Local Favorite",
  },
  {
    id: "k10-atlantis",
    name: "Dragon Momo – K10 Atlantis",
    subtitle: "Casual Quick-Bite & Dine-In",
    tagline: "All-Day Casual Dining, Dine-In & Takeaway at Sarabhai Road",
    address: "K10 Atlantis Complex, Sarabhai Road, Subhanpura",
    landmark: "K10 Atlantis Commercial Complex",
    city: "Vadodara",
    area: "Sarabhai Road, Subhanpura",
    type: "Dine-In & Quick Takeaway",
    hours: "10:00 AM – 12:00 Midnight (All Day)",
    openHour: 10,
    closeHour: 24,
    pricing: "₹130 – ₹150 for 10 Pieces",
    amenities: [
      { icon: "Store", label: "Dine-In Seating", highlight: true },
      { icon: "ShoppingBag", label: "Quick Takeaway Counter", highlight: true },
      { icon: "Clock", label: "10 AM to Midnight (14 hrs)", highlight: true },
      { icon: "Car", label: "Free Street Parking Nearby", highlight: true },
      { icon: "SmartphoneNfc", label: "Contactless NFC & Cards" },
      { icon: "ShieldCheck", label: "Air-Conditioned Comfort" },
    ],
    vibe: ["All-Day Dining", "Fast Casual Comfort", "Takeaway Friendly", "Convenient Parking"],
    deliveryPartner: "Takeaway & On-Site",
    deliveryAvailable: false,
    image: "/images/dragon-hero-feast.jpg",
    badge: "All-Day Quick Bite",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Signature Steamed Chicken Feast",
    category: "Steamed Momos",
    image: "/images/chicken-steamed-momos.jpg",
    caption: "Handcrafted dumpling skins holding tender spiced chicken, served in traditional bamboo steamers.",
    span: "col-span-12 md:col-span-8 row-span-2",
  },
  {
    id: "gal-2",
    title: "Fiery Red Chilli Chutney Alchemy",
    category: "The Chutney",
    image: "/images/fiery-chutney.jpg",
    caption: "The legendary crimson condiment simmered with roasted red chillies and garlic.",
    span: "col-span-12 md:col-span-4 row-span-1",
  },
  {
    id: "gal-3",
    title: "Golden Fried Paneer Perfection",
    category: "Fried Momos",
    image: "/images/paneer-fried-momos.jpg",
    caption: "Ultra-crispy golden shell with rich spiced paneer filling.",
    span: "col-span-12 md:col-span-4 row-span-1",
  },
  {
    id: "gal-4",
    title: "Twilight Energy at Subhanpura",
    category: "Atmosphere",
    image: "/images/dragon-vibe.jpg",
    caption: "Evenings alive with warm outdoor seating, string lights, and college student camaraderie.",
    span: "col-span-12 md:col-span-7 row-span-2",
  },
  {
    id: "gal-5",
    title: "Garden Fresh Steamed Veg Delicacy",
    category: "Steamed Momos",
    image: "/images/veg-steamed-momos.jpg",
    caption: "Pure vegetable dumplings packed with crunch, coriander, and gentle sesame aroma.",
    span: "col-span-12 md:col-span-5 row-span-2",
  },
  {
    id: "gal-6",
    title: "The Ultimate Dragon Momos Table Spread",
    category: "Dragon Aesthetics",
    image: "/images/dragon-hero-feast.jpg",
    caption: "The complete dragon spread: steamed, fried, and bowls of relentless crimson fire.",
    span: "col-span-12 md:col-span-12 row-span-1",
  },
];

export const BRUTALIST_STATS = [
  {
    value: "10 Pcs",
    label: "Generous Portions",
    desc: "Every standard order comes with 10 hefty, generously stuffed momos.",
    icon: "Boxes",
  },
  {
    value: "₹130–₹150",
    label: "Pocket-Friendly",
    desc: "High-end artisanal taste without burning a hole in your wallet.",
    icon: "BadgeIndianRupee",
  },
  {
    value: "2 Outlets",
    label: "Vadodara Flagships",
    desc: "Subhanpura Mamu Lama and K10 Atlantis Complex on Sarabhai Road.",
    icon: "MapPin",
  },
  {
    value: "100% Fiery",
    label: "Iconic Red Chutney",
    desc: "The fiery red chilli condiment that put Vadodara on the street food map.",
    icon: "Flame",
  },
  {
    value: "WiFi & NFC",
    label: "Modern Tech Ready",
    desc: "Fast contactless NFC payments & free high-speed WiFi at our street outlet.",
    icon: "Wifi",
  },
  {
    value: "14 Hours",
    label: "K10 Atlantis Hours",
    desc: "Open from 10:00 AM to 12:00 Midnight for all your momo cravings.",
    icon: "Clock",
  },
];

export const FAQ_ITEMS = [
  {
    q: "What makes Dragon Momos chutney so famous?",
    a: "Our signature fiery red chilli chutney is prepared daily from slow-roasted dried red chillies, crushed fresh garlic, and hot Sichuan pepper oil. It delivers an explosive balance of intense heat and rich savory depth.",
  },
  {
    q: "How many pieces are served in one portion?",
    a: "Every standard portion at Dragon Momos contains exactly 10 plump, freshly prepared pieces.",
  },
  {
    q: "What are the operating hours for both outlets?",
    a: "Dragon Momos Mamu Lama (Subhanpura near Inorbit Mall) is open in the evenings. Dragon Momo K10 Atlantis (Sarabhai Road) is open all day from 10:00 AM to 12:00 Midnight.",
  },
  {
    q: "Can I order Dragon Momos online for delivery?",
    a: "Yes! Dragon Momos Mamu Lama is available on Swiggy for quick doorstep delivery across Vadodara.",
  },
  {
    q: "Are cashless and NFC payments accepted?",
    a: "Yes, both outlets support tap-to-pay NFC cards, UPI, and digital payments.",
  },
];
