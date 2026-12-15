import type { ComponentType } from "react";
import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  TsIcon,
  ReactIcon,
  NextjsIcon,
  TailwindIcon,
  NodeIcon,
  ApiIcon,
  MongoIcon,
  AuthIcon,
  GitIcon,
  VscodeIcon,
  NpmIcon,
} from "@/components/TechIcons";

/**
 * Projects — single source of truth for the Featured Projects section
 * and the /projects/[id] details pages.
 *
 * Details below are verified against each project's real repository,
 * README, and deployed site. Live URLs are only set when verified.
 */

export type ProjectTech = {
  name: string;
  className: string;
  Icon: ComponentType<{ className?: string }>;
};

export interface Project {
  id: string;
  title: string;
  /** Short label shown above the title, e.g. "Fitness · Workout Planner". */
  eyebrow: string;
  description: string;
  longDescription: string;
  /** Screenshot in `public/projects/`. Empty shows a gradient placeholder. */
  image: string;
  imageAlt: string;
  /** Gradient classes used for accents and placeholders. */
  accent: string;
  technologies: ProjectTech[];
  liveUrl?: string;
  githubUrl: string;
  featured?: boolean;
  status: string;
  /** Detail-page-only content */
  overview: string;
  features: string[];
  challenges: string[];
  improvements: string[];
}

const tech = {
  next: { name: "Next.js", className: "text-zinc-900 dark:text-white", Icon: NextjsIcon },
  react: { name: "React", className: "text-cyan-500", Icon: ReactIcon },
  ts: { name: "TypeScript", className: "text-blue-600", Icon: TsIcon },
  tailwind: { name: "Tailwind CSS", className: "text-cyan-600", Icon: TailwindIcon },
  daisyui: { name: "DaisyUI", className: "text-emerald-500", Icon: NpmIcon },
  html: { name: "HTML5", className: "text-orange-600", Icon: HtmlIcon },
  css: { name: "CSS3", className: "text-blue-500", Icon: CssIcon },
  js: { name: "JavaScript", className: "text-amber-500", Icon: JsIcon },
  api: { name: "REST API", className: "text-violet-500", Icon: ApiIcon },
  mongo: { name: "MongoDB", className: "text-green-600", Icon: MongoIcon },
  auth: { name: "Better Auth", className: "text-indigo-500", Icon: AuthIcon },
  node: { name: "Node.js", className: "text-green-500", Icon: NodeIcon },
  git: { name: "Git", className: "text-orange-500", Icon: GitIcon },
  vscode: { name: "VS Code", className: "text-blue-500", Icon: VscodeIcon },
} satisfies Record<string, ProjectTech>;


/** Real screenshot of the live site (generated from the deployed URL). */
const shot = (url: string) =>
  `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;

export const projects: Project[] = [
  {
    id: "gashisab",
    title: "GasHisab",
    eyebrow: "SaaS · LPG Dealer Management",
    description:
      "A Bangladesh-focused LPG dealer management SaaS — customer, stock, sales and due hisab, refill workflow, dashboard analytics, and a Bangla AI assistant that understands dealer commands.",
    longDescription:
      "Complete digital hisab for LPG dealers: stock, sales, customer dues, refill tracking, reports — plus a Bangla AI assistant.",
    image: shot("https://gashisab-web.sabbirbai811.workers.dev/"),
    imageAlt: "GasHisab LPG dealer management dashboard preview",
    accent: "from-violet-500 via-fuchsia-500 to-orange-400",
    technologies: [tech.next, tech.react, tech.ts, tech.tailwind, tech.node, tech.mongo, tech.api],
    liveUrl: "https://gashisab-web.sabbirbai811.workers.dev/",
    githubUrl: "https://github.com/Sabbirromanbai/GasHisab-client",
    featured: true,
    status: "Live SaaS product",
    overview:
      "GasHisab is a SaaS built for LPG dealers in Bangladesh. It replaces the paper khata with customer management, cylinder stock tracking, sales and due hisab, a refill workflow for empties going to the plant, and profit reports — designed so non-technical dealers can use it without training. A Bangla AI assistant inside the dashboard understands spoken/typed commands and helps enter hisab.",
    features: [
      "Customer, stock, sales and due (baki) hisab in one dashboard.",
      "Refill workflow tracking empty cylinders to the plant and back.",
      "Bangla AI assistant — say or type in Bangla, it helps enter the hisab.",
      "Daily sales, expense and profit reports.",
      "Subscription billing with a free first month for new dealers.",
      "Simple Bangla-friendly UI usable without training.",
    ],
    challenges: [
      "Modelling the real LPG refill workflow (empties to plant) instead of normal purchase/sale.",
      "Keeping money exact with integer poisha and never overwriting historical prices.",
      "Making the UI simple enough for non-technical dealers while keeping full accounting power.",
    ],
    improvements: [
      "Multi-godown (warehouse) support.",
      "WhatsApp reminders for customer dues.",
    ],
  },
  {
    id: "chamber-serial-lite",
    title: "Doctor's Chamber — Chamber Serial Lite",
    eyebrow: "SaaS · Patient Serial Queue",
    description:
      "A live patient serial queue app for doctor chambers in Bangladesh — patients scan a per-chamber QR code and watch their serial live, no login needed.",
    longDescription:
      "Per-chamber QR, live serial view for patients without login, and a role-based dashboard for chamber staff.",
    image: shot("https://chamber-serial-lite.sabbirbai811.workers.dev"),
    imageAlt: "Chamber Serial Lite patient serial queue preview",
    accent: "from-cyan-400 via-sky-500 to-violet-500",
    technologies: [tech.next, tech.react, tech.ts, tech.tailwind, tech.api],
    liveUrl: "https://chamber-serial-lite.sabbirbai811.workers.dev",
    githubUrl: "https://github.com/Sabbirromanbai/chamber-serial-lite",
    featured: true,
    status: "Live SaaS product",
    overview:
      "Chamber Serial Lite helps doctor chambers in Bangladesh manage patient serials digitally. Each chamber gets its own QR code; patients scan it and see their live serial position from their phone without any login, while reception staff manage the queue from a role-based dashboard.",
    features: [
      "Per-chamber QR code — patients view live serial without login.",
      "Role-based dashboard: Super Admin, Owner, Staff/Receptionist, Doctor view.",
      "Live queue updates so patients know when their turn is near.",
      "Subscription billing with automatic expiry blocking and days-left banner.",
      "Manual bKash/Nagad/Rocket payment claims with admin approval.",
    ],
    challenges: [
      "Keeping the patient view login-free yet scoped to the right chamber via QR.",
      "Enforcing four different roles securely on the server side.",
    ],
    improvements: [
      "SMS/WhatsApp serial notifications for patients.",
      "Appointment booking alongside walk-in serials.",
    ],
  },
  {
    id: "haatbazaar",
    title: "HaatBazaar",
    eyebrow: "E-commerce · Online Bazaar",
    description:
      "A complete Bangladeshi e-commerce web app — product catalogue with search, filters and flash sale, cart drawer, and checkout with Cash on Delivery and bKash.",
    longDescription:
      "Bangladesh's online bazaar: 6 categories, flash sale, cart and checkout with COD/bKash, order lookup by phone number.",
    image: shot("https://haatbazaar.vercel.app"),
    imageAlt: "HaatBazaar homepage — Bangladesh's online bazaar",
    accent: "from-emerald-500 via-green-500 to-amber-400",
    technologies: [tech.next, tech.react, tech.ts, tech.tailwind, tech.mongo, tech.api],
    liveUrl: "https://haatbazaar.vercel.app",
    githubUrl: "https://github.com/Sabbirromanbai/haatbazaar",
    featured: true,
    status: "Live project",
    overview:
      "HaatBazaar is an original Bangladeshi e-commerce web app built with Next.js, TypeScript, Tailwind CSS and MongoDB. Prices are in Taka, with Cash on Delivery and bKash checkout, free delivery above ৳2,500, and a mobile-first premium green/amber design.",
    features: [
      "Homepage with hero, category menu, live-countdown Flash Sale and product grid.",
      "Search, category filter, and price/rating/discount sorting.",
      "Product detail pages with related products.",
      "Add to Cart and Buy Now on every card, slide-in cart drawer with free-delivery progress bar.",
      "Checkout with name, phone, address and COD or bKash — orders saved to MongoDB.",
      "Order lookup by phone number.",
      "Animations respecting prefers-reduced-motion; mobile-first responsive.",
    ],
    challenges: [
      "Server-side delivery-fee calculation and Bangladeshi phone validation at checkout.",
      "Keeping the shop browsable with a seed catalogue fallback when MongoDB is unreachable.",
    ],
    improvements: [
      "Admin panel for products and orders.",
      "Customer accounts with order history.",
    ],
  },
  {
    id: "pizzabari",
    title: "Pizzabari (PizzaHub)",
    eyebrow: "Food Ordering Platform",
    description:
      "A full-stack pizza ordering and delivery platform with 3 role-based dashboards (Customer, Vendor, Admin), authentication with role-based access control, and Stripe payments.",
    longDescription:
      "Three role-based dashboards — Customer, Vendor, and Admin — with authentication, role-based access control, and Stripe payments.",
    image: shot("https://assignment-9-client-nine.vercel.app"),
    imageAlt: "Pizzabari pizza ordering platform preview",
    accent: "from-orange-500 via-red-500 to-rose-500",
    technologies: [tech.next, tech.react, tech.ts, tech.tailwind, tech.node, tech.mongo, tech.auth, tech.api],
    liveUrl: "https://assignment-9-client-nine.vercel.app",
    githubUrl: "https://github.com/Sabbirromanbai/Assignment-9-client",
    featured: true,
    status: "Live project",
    overview:
      "Pizzabari is a full-stack pizza ordering and delivery platform. It provides 3 role-based dashboards (Customer, Vendor, Admin), authentication with role-based access control, and Stripe payments.",
    features: [
      "Separate role-based dashboards for customers, vendors, and admins.",
      "Authentication with role-based access control.",
      "Stripe payments.",
    ],
    challenges: [
      "Serving three different user roles with different permissions from one platform.",
    ],
    improvements: [
      "Add a verified screenshot and a fuller case study to this page.",
    ],
  },
  {
    id: "goodtogether",
    title: "GoodTogether",
    eyebrow: "Community Event Platform",
    description:
      "A community social service event platform where people can create, discover, join and manage events, with Google sign-in and protected routes.",
    longDescription:
      "Create, discover, join, and manage community social service events, with Google sign-in and protected routes.",
    image: shot("https://a-client-beta.vercel.app"),
    imageAlt: "GoodTogether community event platform preview",
    accent: "from-teal-400 via-emerald-500 to-green-500",
    technologies: [tech.next, tech.react, tech.ts, tech.tailwind, tech.node, tech.mongo, tech.auth, tech.api],
    liveUrl: "https://a-client-beta.vercel.app",
    githubUrl: "https://github.com/Sabbirromanbai/A-client",
    featured: true,
    status: "Live project",
    overview:
      "GoodTogether is a community social service event platform where people can create, discover, join and manage events. It uses Google sign-in and protected routes.",
    features: [
      "Create, discover, join, and manage community events.",
      "Google sign-in.",
      "Protected routes for signed-in users.",
    ],
    challenges: [
      "Keeping event discovery open while protecting event management behind sign-in.",
    ],
    improvements: [
      "Add a verified screenshot and a fuller case study to this page.",
    ],
  },
  {
    id: "bazardor",
    title: "BazarDor",
    eyebrow: "Assignment 7 · Market Price Tracker",
    description:
      "A Bangla web app for tracking daily market prices of essential products in Bangladesh.",
    longDescription:
      "Browse daily product prices across categories, compare today's price with the previous one, and explore product details with a Bangla interface.",
    image: shot("https://assignment-7-ten-chi.vercel.app/"),
    imageAlt: "BazarDor homepage showing daily Bangladeshi market price categories",
    accent: "from-emerald-400 via-green-500 to-teal-500",
    technologies: [tech.next, tech.react, tech.js, tech.tailwind, tech.mongo, tech.auth, tech.api],
    liveUrl: "https://assignment-7-ten-chi.vercel.app/",
    githubUrl: "https://github.com/Sabbirromanbai/Assignment-7",
    featured: true,
    status: "Live project",
    overview:
      "BazarDor helps users check the daily prices of essential market products in Bangladesh. Users can explore product categories, compare price changes, view product details, and access their profile through secure authentication. The interface is fully in Bangla with Bangla number formatting.",
    features: [
      "View daily prices of essential market products.",
      "Browse products by category.",
      "Compare today's prices with previous prices.",
      "User registration and login with email and password.",
      "Google and GitHub social authentication.",
      "User profile page with GitHub avatar.",
      "Dynamic product and category data from an API.",
      "Bangla interface with Bangla number formatting.",
      "Responsive design for mobile, tablet, and desktop.",
    ],
    challenges: [
      "Configuring Better Auth with MongoDB, including Google and GitHub social login environment setup.",
      "Formatting numbers and prices in Bangla consistently across the interface.",
      "Mapping dynamic API product data to category-based browsing and detail views.",
    ],
    improvements: [
      "Add price history charts so users can see trends per product.",
      "Add an admin panel for updating product prices.",
      "Introduce saved favourites and price change notifications.",
    ],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export const projectIds = projects.map((project) => project.id);
