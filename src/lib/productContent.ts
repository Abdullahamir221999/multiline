import type { CatalogProduct } from "@/lib/products";

/* =========================================================
    PRODUCT PAGE CONTENT

    7kW / 11kW specs are from the Jensonn datasheets (V1.0);
    the 22kW page is the Smappee EV Wall. Where a figure appears on a
    page it should match the PDF a visitor can download two
    sections later.

    Copy still needs Multiline's approval, but the technical
    claims are now sourced rather than assumed.
========================================================= */

export type Feature = {
  title: string;
  body: string;
  /** Optional — without one the tile renders as a text card. */
  image?: string;
};

export type Highlight = {
  label: string;
  value: string;
};

export type Capability = {
  title: string;
  body: string;
};

export type SpecRow = {
  label: string;
  value: string;
};

export type ProductDocument = {
  label: string;
  file: string;
  size?: string;
};

export type ProductPage = {
  slug: string;
  productSlugs: string[];
  category: "AC" | "DC";

  eyebrow: string;
  title: string;
  lede: string;

  introHeading: string;
  introBody: string;

  features: Feature[];
  highlights: Highlight[];

  capabilitiesHeading: string;
  capabilities: Capability[];

  /** Full table, straight off the datasheet. */
  specs: SpecRow[];

  documents: ProductDocument[];

  /** Optional link out to the manufacturer's own site. */
  externalLink?: { label: string; href: string };

  /** Optional story section between the intro and the features. */
  spotlight?: Spotlight;
};

export type Spotlight = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  points: { title: string; body: string }[];
  /** Short standout line under the points. */
  claim?: string;
  image: string;
  imageAlt: string;
  ctaLead: string;
  ctaLabel: string;
  /** Pre-filled WhatsApp message. */
  ctaMessage: string;
};

/* ---------------------------------------------------------
    PROTECTION

    Identical across the three Jensonn units, so it's written
    once. Every figure here is on the datasheets.
--------------------------------------------------------- */

const JENSONN_PROTECTION: Capability[] = [
  {
    title: "Protected against unstable supply",
    body: "Cuts out above 265V and below 175V, with over-current protection at 110% of rated output. Built for a grid that doesn't always behave.",
  },
  {
    title: "Lightning and earth protection",
    body: "Surge protection, ground fault protection and relay bonding detection are built into the unit rather than left to the distribution board.",
  },
  {
    title: "IP65 enclosure",
    body: "Sealed against dust and water jets, so it holds up on an outdoor wall.",
  },
  {
    title: "Thermal cut-off",
    body: "Monitors its own temperature and stops at 80°C, resuming at 60°C. Rated for ambient temperatures from -25°C to +50°C.",
  },
];

const JENSONN_SPECS_COMMON: SpecRow[] = [
  { label: "Operating frequency", value: "50 Hz" },
  { label: "Enclosure rating", value: "IP65" },
  { label: "Operating temperature", value: "-25°C to +50°C" },
  { label: "Storage temperature", value: "-40°C to +60°C" },
  { label: "Cooling", value: "Natural" },
  { label: "Over-voltage protection", value: "≥ 265V" },
  { label: "Under-voltage protection", value: "≤ 175V" },
  { label: "Over-current protection", value: "≥ 110% rated output" },
  { label: "Over-temperature", value: "80°C cut-off, 60°C recovery" },
  { label: "Installation", value: "Wall-mounted or pedestal" },
  { label: "Standards", value: "IEC 61851-1, IEC 62196-2" },
];

export const PRODUCT_PAGES: ProductPage[] = [
  /* =====================================================
      7 kW
  ===================================================== */
  {
    slug: "7kw-home-charger",
    productSlugs: ["7kw-home-charger"],
    category: "AC",

    eyebrow: "AC Home Charger",
    title: "7kW Home Charger",
    lede: "Single-phase charging that runs on the supply almost every Pakistani home already has. Plug in overnight, drive on a full battery.",

    introHeading: "The one that fits your house as it is.",
    introBody:
      "Most homes in Pakistan run on a single-phase 230V connection, and this charger is built for exactly that — no supply upgrade, no new connection from the utility, no waiting. At 32A it delivers around four times the speed of a standard wall socket, which is enough to refill a typical EV between the time you park and the time you leave.",

    features: [
      {
        title: "No supply upgrade needed",
        body: "Runs on the single-phase 230V connection already at your property. Our engineers confirm your load can carry it before installation.",
        image: "/images/products/features/7kw-install-outdoor.jpg",
      },
      {
        title: "Card or app, your choice",
        body: "Start a session with the RFID card or over Bluetooth and Wi-Fi. The indicator light shows status at a glance from across the driveway.",
        image: "/images/products/features/7kw-rfid.png",
      },
      {
        title: "Wall or pedestal",
        body: "At 360 × 195 × 95 mm it sits flat against a garage or boundary wall, or on a floor pedestal where there's no wall to use.",
        image: "/images/products/features/7kw-install-flatlay.jpg",
      },
    ],

    highlights: [
      { label: "Output", value: "7.4 kW" },
      { label: "Supply", value: "Single-phase 230V" },
      { label: "Current", value: "32 A" },
      { label: "Protection", value: "IP65" },
    ],

    capabilitiesHeading: "Built for the way power works here.",
    capabilities: JENSONN_PROTECTION,

    specs: [
      { label: "Rated output", value: "7.4 kW" },
      { label: "Operating voltage", value: "230 Vac ± 15%" },
      { label: "Rated current", value: "32 A" },
      { label: "Connector", value: "Type 2" },
      { label: "Leakage protection", value: "Type A" },
      { label: "Communication", value: "Bluetooth / Wi-Fi" },
      { label: "Interface", value: "Indicator light + RFID reader" },
      { label: "Dimensions", value: "360 × 195 × 95 mm" },
      ...JENSONN_SPECS_COMMON,
    ],

    documents: [
      {
        label: "7kW product specification",
        file: "/docs/jensonn-7kw-specification.pdf",
        size: "PDF",
      },
    ],
  },

  /* =====================================================
      11 kW
  ===================================================== */
  {
    slug: "11kw-home-charger",
    productSlugs: ["11kw-home-charger"],
    category: "AC",

    eyebrow: "AC Home Charger",
    title: "11kW Home Charger",
    lede: "Three-phase charging for homes and offices with a 400V connection. Roughly half the charging time of a single-phase unit, with a screen and 4G on board.",

    introHeading: "When the supply allows, this is the one.",
    introBody:
      "If your property has a three-phase 400V connection — common in larger homes, offices and commercial buildings — the 11kW charger delivers the full AC charging speed most electric vehicles are designed to accept. Anything faster is wasted on the car; anything slower leaves capability on the table. It draws 16A per phase, so the supply requirement is modest for the output.",

    features: [
      {
        title: "Matches most EVs exactly",
        body: "The majority of electric cars cap their onboard AC charging at 11kW. This meets that ceiling without paying for headroom the vehicle can't use.",
        image: "/images/products/features/7kw-install-outdoor.jpg",
      },
      {
        title: "4.3-inch display",
        body: "Live voltage, current, power and session energy on the unit itself — not buried in an app you have to open to check whether it's charging.",
        image: "/images/products/features/7kw-rfid.png",
      },
      {
        title: "Connected three ways",
        body: "Bluetooth, Wi-Fi and 4G, so the charger stays reachable even where home internet doesn't reach the garage.",
        image: "/images/products/features/7kw-install-flatlay.jpg",
      },
    ],

    highlights: [
      { label: "Output", value: "11 kW" },
      { label: "Supply", value: "Three-phase 400V" },
      { label: "Current", value: "16 A" },
      { label: "Display", value: "4.3 inch" },
    ],

    capabilitiesHeading: "Built for the way power works here.",
    capabilities: JENSONN_PROTECTION,

    specs: [
      { label: "Rated output", value: "11 kW" },
      { label: "Operating voltage", value: "400 Vac ± 15%" },
      { label: "Rated current", value: "16 A" },
      { label: "Connector", value: "Type 2" },
      { label: "Leakage protection", value: "Type A / A+DC 6mA" },
      { label: "Communication", value: "Bluetooth / Wi-Fi / 4G" },
      { label: "Interface", value: "4.3\" display + RFID reader" },
      { label: "Dimensions", value: "186 × 354 × 111 mm" },
      ...JENSONN_SPECS_COMMON,
    ],

    documents: [
      {
        label: "11kW product specification",
        file: "/docs/jensonn-11kw-specification.pdf",
        size: "PDF",
      },
    ],
  },

  /* =====================================================
      22 kW
  ===================================================== */
  {
    /* Slug kept so existing links, the nav and the finder
       still resolve. This page is now Smappee only. */
    slug: "22kw-smart-charger",
    productSlugs: ["22kw-smart-charger"],
    category: "AC",

    eyebrow: "AC Charger · Made in Belgium",
    title: "Smappee EV Wall 22kW",
    lede: "100% European made — developed and manufactured in Belgium. 22kW AC charging with certified metering and smart load management.",

    introHeading: "European engineering, installed by Multiline.",
    introBody:
      "The Smappee EV Wall is developed and manufactured in Belgium. On a three-phase 400V supply at 32A it delivers 22kW, with MID-certified energy metering, dynamic load management and OCPP 1.6J — suited to homes, offices and sites that bill for charging. Multiline supplies, installs and supports it nationwide.",

    externalLink: {
      label: "Visit Smappee's website",
      href: "https://www.smappee.com/eu/products/ev-wall",
    },

    /* Copy from Multiline (Hamza, 10 Dec 2026), tightened. */
    spotlight: {
      eyebrow: "Solar-smart charging",
      heading: "Net billing changed the maths. Charge on your own solar.",
      paragraphs: [
        "Under net billing, surplus solar sold to the grid earns a fraction of what you pay for grid power. Every unit you use yourself is now worth far more than one you export.",
        "Your EV is the biggest place to use it — but a standard charger draws a fixed load whether your panels are producing or not. On a cloudy afternoon, that's grid power at full tariff.",
        "Add the Smappee Infinity kit and the EV Wall follows your solar. Infinity measures your production and your home's consumption in real time, and the charger raises or lowers its power to match — so your car charges on surplus solar, not the grid.",
      ],
      points: [
        {
          title: "More solar used on-site",
          body: "Your generation goes into your car instead of being exported at the low buyback rate.",
        },
        {
          title: "Less grid dependence",
          body: "Charging follows the sun, not a fixed schedule.",
        },
        {
          title: "Built for net billing",
          body: "Designed to maximise self-consumption.",
        },
      ],
      claim:
        "Smappee is currently the only EV charging system available in Pakistan that automatically scales its charging power to your live solar surplus.",
      image: "/images/products/features/smappee-solar-diagram.png",
      imageAlt:
        "Diagram: Smappee Infinity clamps measure grid and solar power, and the Smappee EV Wall charges the car with the solar surplus",
      ctaLead: "Planning solar, or already have it?",
      ctaLabel: "Ask about a solar-charging setup",
      ctaMessage:
        "Hi Multiline, I'm interested in a Smappee solar-charging setup (EV Wall + Infinity kit).",
    },

    features: [
      {
        title: "Made in Belgium",
        body: "Developed and manufactured in Belgium by Smappee, built to European standards.",
        image: "/images/products/features/smappee-ev-wall-car.webp",
      },
      {
        title: "Smart load management",
        body: "Supports dynamic load management, sharing the available supply between the car and the rest of the building.",
        image: "/images/products/features/smappee-plug.webp",
      },
      {
        title: "Certified metering",
        body: "A MID-certified energy meter records every session accurately — useful where charging is billed or shared.",
        image: "/images/products/smappee-ev-wall-hero.jpg",
      },
    ],

    highlights: [
      { label: "Output", value: "22 kW" },
      { label: "Made in", value: "Belgium" },
      { label: "Metering", value: "MID certified" },
      { label: "Protection", value: "IP54 / IK10" },
    ],

    capabilitiesHeading: "Built for connected charging.",
    capabilities: [
      {
        title: "Residual current protection built in",
        body: "A 6 mA DC residual current monitor and a 30 mA type A RCD sit inside the unit rather than being left to the distribution board.",
      },
      {
        title: "IP54 and IK10",
        body: "Protected against dust and splashing water, and rated for heavy impacts — suited to garages, car parks and outdoor walls.",
      },
      {
        title: "Open charging protocol",
        body: "OCPP 1.6J over Ethernet, so the charger works with charge-point management platforms, not only Smappee's own.",
      },
      {
        title: "Controlled access",
        body: "Sessions start by RFID card or QR code, with an RGB LED showing the charger's status at a glance.",
      },
    ],

    specs: [
      { label: "Rated output", value: "22 kW" },
      { label: "Operating voltage", value: "230 V / 400 V" },
      { label: "Rated current", value: "32 A" },
      { label: "Connector", value: "Type 2 cable or socket" },
      { label: "Enclosure rating", value: "IP54 / IK10" },
      { label: "Interface", value: "RGB LED + RFID / QR" },
      { label: "Communication", value: "Ethernet 100BASE-T" },
      { label: "Protocol", value: "OCPP 1.6J, ready for 2.0.1" },
      { label: "Metering", value: "MID certified, class B" },
      { label: "Residual current", value: "6 mA DC RCM + 30 mA RCD type A" },
      { label: "Operating temperature", value: "-25°C to +50°C" },
      { label: "Dimensions", value: "300 × 300 × 110 mm" },
      { label: "Origin", value: "Developed and manufactured in Belgium" },
    ],

    documents: [
      {
        label: "Technical specifications — cable version",
        file: "/docs/smappee-ev-wall-cable-specification.pdf",
        size: "PDF · 0.6 MB",
      },
      {
        label: "Technical specifications — socket version",
        file: "/docs/smappee-ev-wall-socket-specification.pdf",
        size: "PDF · 0.5 MB",
      },
      {
        label: "Quick install guide",
        file: "/docs/smappee-ev-wall-quick-install-guide.pdf",
        size: "PDF · 7.6 MB",
      },
      {
        label: "Install and operate guide",
        file: "/docs/smappee-ev-wall-install-guide.pdf",
        size: "PDF · 3.2 MB",
      },
    ],
  },

  /* =====================================================
      DC — WALL-MOUNTED (20 / 40 kW)
  ===================================================== */
  {
    slug: "dc-wall-chargers",
    productSlugs: ["20kw-dc-fast-charger", "40kw-dc-fast-charger"],
    category: "DC",

    eyebrow: "DC Charging · Wall-mounted",
    title: "Wall-mounted DC chargers",
    lede: "20kW and 40kW DC charging in a compact wall-mounted unit — for workplaces, showrooms, restaurants and small fleets where cars stop for an hour or two.",

    introHeading: "DC speed without a forecourt.",
    introBody:
      "A wall-mounted DC charger feeds the battery directly, so a car gains a useful charge in the time it takes to have lunch or a meeting. It mounts on an existing wall, with no plinth or civil works, which keeps the installation simple. Multiline assesses the supply, installs the unit and supports it nationwide.",

    features: [
      {
        title: "20kW or 40kW",
        body: "Two outputs in the same wall-mounted body — matched to how long vehicles stay and what the site's supply can carry.",
        image: "/images/products/features/dc-wall-lifestyle.jpg",
      },
      {
        title: "Mounts on any solid wall",
        body: "No foundation or civil works. The unit fixes to a wall beside the parking bay, with cabling routed from the distribution board.",
        image: "/images/products/features/dc-wall-installation.jpg",
      },
      {
        title: "Card or app control",
        body: "Sessions start by RFID card, and the display shows charging power, energy delivered and session status.",
        image: "/images/products/features/dc-wall-product.jpg",
      },
    ],

    highlights: [
      { label: "Output", value: "20 / 40 kW" },
      { label: "Supply", value: "Three-phase 400V" },
      { label: "Connector", value: "CCS2" },
      { label: "Best for", value: "Workplaces" },
    ],

    capabilitiesHeading: "Commercial charging, kept simple.",
    capabilities: [
      {
        title: "Site and load assessment",
        body: "We confirm what the site's supply can carry before specifying a unit, and quote any upgrade as part of the same job.",
      },
      {
        title: "Wall installation",
        body: "Mounting, cable routing, protection and commissioning handled by our own engineering team.",
      },
      {
        title: "CCS2 standard",
        body: "The DC connector used across the electric vehicles sold in Pakistan.",
      },
      {
        title: "Ongoing support",
        body: "Multiline has supported charging installations nationwide since 2014.",
      },
    ],

    /* TODO: no DC datasheet supplied yet — catalogue figures. */
    specs: [
      { label: "Output", value: "20 kW / 40 kW" },
      { label: "Supply", value: "Three-phase 400V" },
      { label: "Connector", value: "CCS2" },
      { label: "Installation", value: "Wall-mounted" },
      { label: "Access", value: "RFID card" },
      { label: "Application", value: "Workplace, retail, small fleet" },
    ],

    documents: [],
  },

  /* =====================================================
      DC — FLOOR-STANDING (60 / 80 / 120 / 180 kW)
      Slug kept from the old single DC page so existing
      links still land somewhere sensible.
  ===================================================== */
  {
    slug: "dc-fast-charging",
    productSlugs: [
      "60kw-dc-fast-charger",
      "80kw-dc-fast-charger",
      "120kw-dc-fast-charger",
      "180kw-dc-fast-charger",
    ],
    category: "DC",

    eyebrow: "DC Fast Charging · Floor-standing",
    title: "DC fast charging stations",
    lede: "Floor-standing DC chargers from 60kW to 180kW — for fleets, fuel stations, highways and public charging points where a useful charge has to happen inside a short stop.",

    introHeading: "Charging measured in minutes, not hours.",
    introBody:
      "DC charging bypasses the vehicle's onboard converter and feeds the battery directly, which is why it's faster by an order of magnitude. At this scale it's infrastructure rather than an appliance: the unit is one part of a project that includes the supply, the civil work and the siting. Multiline handles all of it.",

    features: [
      {
        title: "60kW to 180kW",
        body: "Output matched to how long vehicles actually stop — a hotel car park and a highway forecourt need very different units.",
        image: "/images/products/features/dc-floor-top.jpg",
      },
      {
        title: "Two cars at once",
        body: "Dual connectors let two vehicles charge from one unit, which matters where bays are busy and space is tight.",
        image: "/images/products/features/dc-floor-dual.jpg",
      },
      {
        title: "Full project delivery",
        body: "Supply assessment, civil works, installation and commissioning — handled as one piece of work with one point of contact.",
        image: "/images/products/features/dc-wall-installation.jpg",
      },
    ],

    highlights: [
      { label: "Output", value: "60–180 kW" },
      { label: "Supply", value: "Three-phase 400V" },
      { label: "Connector", value: "CCS2" },
      { label: "Application", value: "Public & fleet" },
    ],

    capabilitiesHeading: "Delivered as a project, not a product.",
    capabilities: [
      {
        title: "Site and load assessment",
        body: "We establish what the site's supply can carry before specifying a unit, and quote any upgrade as part of the same job.",
      },
      {
        title: "Civil and electrical works",
        body: "Foundations, cable routing, protection and commissioning handled by our own engineering team.",
      },
      {
        title: "CCS2 standard",
        body: "The DC connector used across the electric vehicles sold in Pakistan.",
      },
      {
        title: "Ongoing support",
        body: "Commercial sites can't wait on a fault. Multiline has supported charging installations nationwide since 2014.",
      },
    ],

    /* TODO: no DC datasheet supplied yet — catalogue figures. */
    specs: [
      { label: "Output range", value: "60 / 80 / 120 / 180 kW" },
      { label: "Supply", value: "Three-phase 400V" },
      { label: "Connector", value: "CCS2, dual outlet" },
      { label: "Installation", value: "Floor-standing" },
      { label: "Access", value: "RFID card" },
      { label: "Application", value: "Fleet, forecourt, public" },
    ],

    documents: [],
  },
];

export const getProductPage = (slug: string): ProductPage | undefined =>
  PRODUCT_PAGES.find((page) => page.slug === slug);

export const getOtherPages = (slug: string): ProductPage[] =>
  PRODUCT_PAGES.filter((page) => page.slug !== slug);

export type { CatalogProduct };