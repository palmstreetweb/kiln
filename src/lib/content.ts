import { business } from "./business";

export interface NavLink { name: string; href: string }
export interface ImageRef { src: string; alt: string }

export interface Maker {
  slug: string;
  name: string;
  role: string;
  years: string;
  bio: string;
  bioLong: string[];
  image: ImageRef;
  specialities: string[];
  techniques: { name: string; note: string }[];
}

export interface CatalogPiece {
  no: string;
  name: string;
  type: string;
  glaze: string;
  dims: string;
  price: string;
  status: "in-stock" | "made-to-order" | "wholesale-only";
  image: ImageRef;
}

export interface ProcessStep {
  no: string;
  name: string;
  detail: string;
  marker: string;
}

export interface KilnSlot {
  date: string;
  type: string;
  status: "loading" | "firing" | "cooling" | "open" | "scheduled";
  notes: string;
}

export interface WorkshopItem {
  no: string;
  date: string;
  title: string;
  level: string;
  spots: string;
  hours: string;
  price: string;
}

export interface SiteContent {
  nav: { links: NavLink[]; cta: NavLink };
  hero: {
    eyebrow: string;
    headline: string[];
    sublede: string;
    stats: { value: string; label: string }[];
    image: ImageRef;
  };
  process: {
    section: string;
    heading: string;
    intro: string;
    steps: ProcessStep[];
  };
  catalog: {
    section: string;
    heading: string;
    intro: string;
    items: CatalogPiece[];
  };
  workshops: {
    section: string;
    heading: string;
    intro: string;
    items: WorkshopItem[];
  };
  makers: {
    section: string;
    heading: string;
    intro: string;
    people: Maker[];
  };
  kilnSchedule: {
    section: string;
    heading: string;
    intro: string;
    slots: KilnSlot[];
  };
  order: {
    section: string;
    heading: string;
    intro: string;
    purposes: { value: string; label: string; description?: string }[];
    quantities: { value: string; label: string; description?: string }[];
    glazeChoices: { value: string; label: string; description?: string }[];
  };
  faq: {
    heading: string;
    items: { question: string; answer: string }[];
  };
  footer: {
    copyright: string;
    statement: string;
    links: NavLink[];
  };
  metadata: { title: string; description: string; ogImage: string };
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Process", href: "#process" },
      { name: "Shop", href: "#catalog" },
      { name: "Workshops", href: "#workshops" },
      { name: "Makers", href: "#makers" },
      { name: "Kiln", href: "#schedule" },
    ],
    cta: { name: "Place an order", href: "#order" },
  },

  hero: {
    eyebrow: "Detroit · Est. 2018 · Fire 47 // 5.18.2026",
    headline: ["We make", "plates."],
    sublede:
      "Kiln is a small ceramics studio in Detroit's Eastern Market. Wood-fired wholesale plates and serving ware for restaurants, a public shop on Saturday mornings, and a workshop bench open by enrollment.",
    stats: [
      { value: "47", label: "Firings" },
      { value: "8.2k", label: "Plates made" },
      { value: "12", label: "Restaurants supplied" },
      { value: "6", label: "Years on Riopelle" },
    ],
    image: {
      src: "/images/hero.jpg",
      alt: "A potter's hands shaping a clay vessel at a wheel under hot studio light.",
    },
  },

  process: {
    section: "01",
    heading: "Wedge. Throw. Bisque. Glaze. Fire.",
    intro:
      "Five movements. Sixteen weeks per cycle. Nothing comes out of the kiln on a deadline; the kiln decides. We follow.",
    steps: [
      {
        no: "01",
        name: "Wedge",
        detail: "Ten pounds of stoneware, cut and slapped flat on the bench, twice. Air out, structure in. Wedging is half the throw before the wheel ever turns.",
        marker: "Mon",
      },
      {
        no: "02",
        name: "Throw",
        detail: "Two days at the wheel, one form per day. Bowls Tuesday, plates Wednesday. We do not switch in the middle of a session — the hands need the form.",
        marker: "Tue–Wed",
      },
      {
        no: "03",
        name: "Trim & Dry",
        detail: "Forty-eight hours leather-hard, then trim. Five days of slow dry on the long rack, away from the heat lamps. Cracks come from rushing this.",
        marker: "Thu–Mon",
      },
      {
        no: "04",
        name: "Bisque",
        detail: "Electric kiln to cone 04. Eight hours up, eighteen hours down. The first time the clay is permanent.",
        marker: "Tue",
      },
      {
        no: "05",
        name: "Glaze & Fire",
        detail: "Dip glaze, brush detail, load the wood-fired kiln on Saturday morning. Fire forty-six hours. Open Tuesday at first light.",
        marker: "Sat–Tue",
      },
    ],
  },

  catalog: {
    section: "02",
    heading: "Pieces from the last firing.",
    intro:
      "Numbered, photographed Tuesday morning, on the bench Saturday at nine. Wholesale orders are made-to-spec on a 16-week lead. Stoneware throughout. Lead-free at all stations.",
    items: [
      {
        no: "047.01",
        name: "Plate, 10″",
        type: "Dinner",
        glaze: "Ash · cone 10",
        dims: "Ø 25cm · 18mm rim",
        price: "$42",
        status: "in-stock",
        image: { src: "/images/cat-01.jpg", alt: "A ceramic dinner plate with warm ash glaze." },
      },
      {
        no: "047.02",
        name: "Soup, deep",
        type: "Bowl",
        glaze: "Brick · cone 10",
        dims: "Ø 16cm · D 7cm",
        price: "$36",
        status: "in-stock",
        image: { src: "/images/cat-02.jpg", alt: "A deep ceramic soup bowl in brick red glaze." },
      },
      {
        no: "047.03",
        name: "Carafe, 1L",
        type: "Service",
        glaze: "Iron · cone 10",
        dims: "H 22cm · Ø 9cm",
        price: "$78",
        status: "made-to-order",
        image: { src: "/images/cat-03.jpg", alt: "A tall ceramic carafe with iron glaze." },
      },
      {
        no: "047.04",
        name: "Plate, 14″ — service",
        type: "Wholesale",
        glaze: "Tenmoku · cone 10",
        dims: "Ø 36cm · 22mm rim",
        price: "$88",
        status: "wholesale-only",
        image: { src: "/images/cat-04.jpg", alt: "A large ceramic serving plate with dark tenmoku glaze." },
      },
      {
        no: "047.05",
        name: "Cup, 8oz",
        type: "Drink",
        glaze: "Bare · cone 10",
        dims: "Ø 8cm · H 9cm",
        price: "$24",
        status: "in-stock",
        image: { src: "/images/cat-05.jpg", alt: "A ceramic cup with unglazed exterior." },
      },
      {
        no: "047.06",
        name: "Vase, neck",
        type: "Form",
        glaze: "Ash · cone 10",
        dims: "H 28cm · Ø 14cm",
        price: "$120",
        status: "made-to-order",
        image: { src: "/images/cat-06.jpg", alt: "A neck vase in ash glaze on a wooden shelf." },
      },
    ],
  },

  workshops: {
    section: "03",
    heading: "Saturday at the bench.",
    intro:
      "Four-hour Saturdays from 9 a.m. to 1 p.m. Twelve wheels at the long bench, two on the slab table. Bring an apron. Lunch on the studio at one.",
    items: [
      { no: "W.21", date: "Sat 06 Jun", title: "First-time throw", level: "Open level", spots: "3 left", hours: "9–13", price: "$120" },
      { no: "W.22", date: "Sat 13 Jun", title: "Plates & rims", level: "Intermediate", spots: "Full", hours: "9–13", price: "$135" },
      { no: "W.23", date: "Sat 20 Jun", title: "Handles, pulled", level: "All levels", spots: "5 left", hours: "9–13", price: "$120" },
      { no: "W.24", date: "Sat 27 Jun", title: "Trim & detail", level: "Intermediate", spots: "2 left", hours: "9–13", price: "$120" },
      { no: "W.25", date: "Sat 04 Jul", title: "Closed — studio inventory", level: "—", spots: "—", hours: "—", price: "—" },
      { no: "W.26", date: "Sat 11 Jul", title: "Ash glaze, by hand", level: "Advanced", spots: "Waitlist", hours: "9–13", price: "$160" },
    ],
  },

  makers: {
    section: "04",
    heading: "Three hands. One bench.",
    intro:
      "Kiln is a working studio. Click any photo for the full studio bio, the techniques, and a handful of favourites from the last firing.",
    people: [
      {
        slug: "june-bohner",
        name: "June Bohner",
        role: "Founder. Wheel & wholesale.",
        years: "Since 2018",
        bio: "Founded Kiln. Throws the wholesale orders. Loads the kiln on Saturday morning.",
        bioLong: [
          "Founded Kiln in 2018 after eight years between a graduate program in Helsinki and a wholesale studio in Brooklyn.",
          "Throws the wholesale orders — the long-form work on the wheel that the restaurants in town wait sixteen weeks to take delivery of. Will not throw a plate before noon.",
          "Loads the kiln on Saturday morning. The studio closes from Sat 9 to Tue 6 for every firing. Visitors welcome at the unloading, by appointment.",
        ],
        image: { src: "/images/person-01.jpg", alt: "A potter at a ceramics wheel in a studio with strong overhead light." },
        specialities: ["Wholesale plates", "Throwing", "Wood-firing"],
        techniques: [
          { name: "10-lb wedge", note: "Standing wedge, not slammed. The shoulders do the work." },
          { name: "Compression rim", note: "Sponge in, wood rib out. Twenty seconds per rim." },
          { name: "Ash glaze pull", note: "Dip slow, lift slow. Two seconds in, three out." },
        ],
      },
      {
        slug: "ko-tashiro",
        name: "Ko Tashiro",
        role: "Studio potter. Forms & glaze.",
        years: "Since 2021",
        bio: "Designs the catalogue. Mixes the glaze tests. Runs the cone calculator.",
        bioLong: [
          "Came to Kiln from a small pottery in Mashiko, Japan in 2021. The accent on the glaze table is unmistakable.",
          "Designs the seasonal catalogue and mixes the glaze tests. Maintains the cone log, which records every firing across all forty-seven kilns to date.",
          "Believes the carafe is the most underrated form in the catalogue. Will throw one for anyone who asks, on the second Tuesday of the month.",
        ],
        image: { src: "/images/person-02.jpg", alt: "A potter mixing glaze tests at a studio table." },
        specialities: ["Forms & catalog", "Glaze chemistry", "Cone log"],
        techniques: [
          { name: "Tenmoku formulation", note: "K-feldspar 38, silica 24, whiting 17, kaolin 14, iron oxide 7." },
          { name: "Iron wash", note: "Brushed on bisque, fired bare on a slip-resist." },
          { name: "Ash & local", note: "10% Detroit sycamore ash, screened to 60-mesh." },
        ],
      },
      {
        slug: "lupe-arroyo",
        name: "Lupe Arroyo",
        role: "Workshop lead. Bench & teach.",
        years: "Since 2022",
        bio: "Runs the Saturday workshop. Will throw with you. The studio kettle is on by 8.",
        bioLong: [
          "Came to Kiln from teaching art at a Detroit middle school, and has run the Saturday workshop since 2022.",
          "Will throw with anyone, at any level. The studio kettle is on by eight in the morning every Saturday — coffee is at the door before the wheels start.",
          "Holds the standing record for plates pulled by a first-time student in four hours: eleven, on the morning of Saturday 12 March 2025. Will tell you about it.",
        ],
        image: { src: "/images/person-03.jpg", alt: "A teacher demonstrating pottery at a long studio bench." },
        specialities: ["Workshops", "Teaching", "Hand-building"],
        techniques: [
          { name: "First throw", note: "Three-pound ball, twenty minutes, one cup. The whole point." },
          { name: "Pulled handle", note: "Wet thumb, dry palm, four strokes per handle." },
          { name: "Slab box", note: "Tar paper, ruler, wire. Twelve minutes if it is dry enough." },
        ],
      },
    ],
  },

  kilnSchedule: {
    section: "05",
    heading: "The kiln calendar.",
    intro:
      "The kiln runs every other week, May through October. The studio is closed to visitors during loading and firing. Open for unloading the following Tuesday at first light — by appointment, all welcome.",
    slots: [
      { date: "Sat 18 May", type: "Fire 48 · loading", status: "loading", notes: "Studio closed Sat 9 → Tue 6." },
      { date: "Sun 19 May", type: "Fire 48 · firing", status: "firing", notes: "46 hours under wood." },
      { date: "Mon 20 May", type: "Fire 48 · cooling", status: "cooling", notes: "Slow cool. Do not open." },
      { date: "Tue 21 May", type: "Fire 48 · unload", status: "open", notes: "Open at first light. Visitors welcome by appointment." },
      { date: "Sat 01 Jun", type: "Studio open", status: "open", notes: "Shop on the bench, 9–13." },
      { date: "Sat 08 Jun", type: "Workshop · W.21", status: "scheduled", notes: "First-time throw. 3 seats left." },
      { date: "Sat 15 Jun", type: "Fire 49 · loading", status: "loading", notes: "Studio closed Sat 9 → Tue 6." },
      { date: "Tue 18 Jun", type: "Fire 49 · unload", status: "open", notes: "Open at first light." },
    ],
  },

  order: {
    section: "06",
    heading: "Place an order.",
    intro:
      "For one-off pieces, wholesale enquiries, and the wedding-list inquiries we get every fall. Send the form and we will write back by the close of the next firing.",
    purposes: [
      { value: "wholesale", label: "Wholesale (restaurant/store)", description: "16-week lead. Minimums apply." },
      { value: "private", label: "Private (single piece)", description: "Made-to-order. 8-week lead." },
      { value: "wedding", label: "Wedding list", description: "We register sets. 4-month notice." },
      { value: "commission", label: "Commission (custom form)", description: "On a case-by-case basis with June." },
      { value: "other", label: "Other (note below)" },
    ],
    quantities: [
      { value: "1", label: "One piece" },
      { value: "2-6", label: "2 – 6 pieces" },
      { value: "7-20", label: "7 – 20 pieces" },
      { value: "20-50", label: "20 – 50 pieces", description: "Mostly wholesale at this volume." },
      { value: "50+", label: "50+ pieces", description: "Wholesale only. Six-month lead." },
    ],
    glazeChoices: [
      { value: "ash", label: "Ash · cone 10", description: "Sycamore ash. Warm white over stoneware." },
      { value: "brick", label: "Brick · cone 10", description: "Local iron. Brick red to ox-blood." },
      { value: "iron", label: "Iron · cone 10", description: "Brushed wash on bisque. Slip-resist below." },
      { value: "tenmoku", label: "Tenmoku · cone 10", description: "Black-brown gloss with iron speckle." },
      { value: "bare", label: "Bare · cone 10", description: "Unglazed exterior. Glazed interior only." },
      { value: "discuss", label: "Discuss with the studio" },
    ],
  },

  faq: {
    heading: "Common questions.",
    items: [
      {
        question: "Where is the studio and when is it open?",
        answer:
          "The studio is at 2401 Riopelle Street, Detroit, MI 48207, in the back building. The shop is open Saturdays 9 a.m. to 1 p.m., March through November. We close to the public for the week of every firing — see the kiln calendar above.",
      },
      {
        question: "Do you ship?",
        answer:
          "Yes — within the United States only. Single pieces ship UPS Ground within five business days of payment. Wholesale orders ship freight on the agreed delivery date. International orders are not currently accepted; we are working on it.",
      },
      {
        question: "What does a wholesale order look like?",
        answer:
          "Sixteen-week lead time from confirmed deposit. Minimum order of $1,800. We supply six restaurants and two stores currently; we add one new wholesale account per year. June handles every wholesale inquiry personally.",
      },
      {
        question: "What is wood-firing and why do you do it?",
        answer:
          "We fire a small wood-burning kiln to cone 10 over 46 hours. The wood ash settles on the pieces inside the kiln as the firing proceeds, marking the surface with the path the flame took. No two firings produce identical glaze surfaces. We do it because we like the surface; it is the part of the work that is not ours alone.",
      },
    ],
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${business.name.toUpperCase()} STUDIO · 2401 RIOPELLE ST · DETROIT MI 48207`,
    statement: "Stoneware throughout. Lead-free at all stations. Fired to cone 10 in a wood kiln on the back lot. Loaded Saturday. Open Tuesday.",
    links: [
      { name: "Stockists", href: "#footer" },
      { name: "Trade", href: "#order" },
      { name: "Privacy", href: "#footer" },
      { name: "Press", href: "#footer" },
    ],
  },

  metadata: {
    title: `${business.name.toUpperCase()} — A wood-fired ceramics studio in Detroit`,
    description:
      "Kiln is a small wood-fired ceramics studio in Detroit's Eastern Market. Wholesale plates and serving ware, a Saturday morning shop, and four-hour workshops at the long bench.",
    ogImage: "/opengraph-image",
  },
};
