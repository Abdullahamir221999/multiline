/* =========================================================
    ACCESSORIES

    Shown on /products/accessories. Add an item here and it
    appears on the page — no other change needed.

    Items and prices from Multiline's fuel-station brochure
    and price list (Dec 2026). Images are lifted from that
    brochure and are low-resolution — swap in supplier
    product shots when they arrive.
========================================================= */

export type Accessory = {
  id: string;
  name: string;
  /** One or two plain sentences. */
  description: string;
  /** Display price, e.g. "PKR 15,000". */
  price?: string;
  image?: string;
  /** e.g. "AC adapter", "Mounting". Shown above the name. */
  group?: string;
};

export const ACCESSORIES: Accessory[] = [
  {
    id: "type1-to-type2",
    group: "AC adapter",
    name: "Type 1 to Type 2 adapter",
    description:
      "Lets a Type 1 charging cable plug into a car with a Type 2 inlet.",
    price: "PKR 15,000",
    /* TODO: no photo of this one in the brochure — shares the
       Type 2 to Type 1 image until a product shot arrives. */
    image: "/images/accessories/adapter-type2-type1.png",
  },
  {
    id: "type2-to-type1",
    group: "AC adapter",
    name: "Type 2 to Type 1 adapter",
    description:
      "Lets a Japanese-import car with a Type 1 inlet charge from a standard Type 2 charger.",
    price: "PKR 15,000",
    image: "/images/accessories/adapter-type2-type1.png",
  },
  {
    id: "type1-to-tesla",
    group: "AC adapter",
    name: "Type 1 to Tesla adapter",
    description:
      "Lets a Tesla charge from a Type 1 cable or charger.",
    price: "PKR 15,000",
    image: "/images/accessories/adapter-type1-tesla.png",
  },
  {
    id: "ccs-to-chademo",
    group: "DC adapter",
    name: "CCS to CHAdeMO adapter",
    description:
      "Lets a CHAdeMO vehicle fast-charge from a CCS DC charger.",
    price: "PKR 250,000",
    image: "/images/accessories/adapter-ccs-chademo.png",
  },
  {
    id: "floor-stand",
    group: "Mounting",
    name: "Floor-mounted stand",
    description:
      "A freestanding pedestal for wallbox chargers, for sites without a suitable wall — car parks, driveways and forecourts.",
    price: "PKR 35,000",
    image: "/images/accessories/floor-stand.jpg",
  },
];
