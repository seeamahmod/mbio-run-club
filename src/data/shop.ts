import type { PhotoName } from "./photos";

export type Item = {
  slug: string;
  name: string;
  price: number;
  photo: PhotoName;
  alt: string;
  kind: "Wear" | "Carry";
  sizes: string[];
  line: string;
  about: string[];
  details: { label: string; value: string }[];
};

const clothes = ["XS", "S", "M", "L", "XL", "XXL"];

export const items: Item[] = [
  {
    slug: "club-tee",
    name: "Club tee",
    price: 1800,
    photo: "kit-tee",
    alt: "White T-shirt with a blue mbio wordmark on a hanger",
    kind: "Wear",
    sizes: clothes,
    line: "White on Saturday morning. Red dirt by Saturday noon.",
    about: ["The shirt you see most at the gate. It is light, dries on the way home and has the wordmark across the chest so that photographers know who to send the pictures to.", "Cut a little longer at the back, because nobody wants to think about their shirt on a hill."],
    details: [{ label: "Fabric", value: "Quick drying knit, 140 g" }, { label: "Fit", value: "Regular" }, { label: "Wash", value: "30 degrees, inside out" }],
  },
  {
    slug: "after-run-hoodie",
    name: "After run hoodie",
    price: 3900,
    photo: "kit-hoodie",
    alt: "Cream hoodie with a black mbio wordmark on a hanger",
    kind: "Wear",
    sizes: clothes,
    line: "For the eleven minutes between the last sprint and the first chai.",
    about: ["Nairobi mornings are cooler than visitors expect. This one is thick, soft and big enough to go over everything, including your opinion about your own time.", "The front pocket fits two mandazi. We measured."],
    details: [{ label: "Fabric", value: "Brushed cotton blend, 380 g" }, { label: "Fit", value: "Loose, take your size" }, { label: "Wash", value: "30 degrees, line dry" }],
  },
  {
    slug: "short-rains-jacket",
    name: "Short rains jacket",
    price: 4500,
    photo: "kit-jacket",
    alt: "Khaki windbreaker laid flat",
    kind: "Wear",
    sizes: clothes,
    line: "Keeps out wind, drizzle and most excuses.",
    about: ["A thin jacket in the colour of a dry season path. It stops wind on the ridge and a light shower. In a proper downpour you will be wet, like everyone else.", "It folds into its own pocket and weighs about as much as a mango."],
    details: [{ label: "Fabric", value: "Light woven shell, water repellent" }, { label: "Fit", value: "Room for one layer" }, { label: "Extras", value: "Folds into the pocket" }],
  },
  {
    slug: "sun-cap",
    name: "Sun cap",
    price: 1200,
    photo: "kit-cap",
    alt: "Beige cap with a small blue mbio wordmark",
    kind: "Wear",
    sizes: ["One size"],
    line: "Hides sun, sweat and Friday's hair.",
    about: ["Six panels, a curved brim and a strap at the back that lets a ponytail or a proud braid through.", "Njoki has had hers since the beginning. It was the same colour as yours once."],
    details: [{ label: "Fabric", value: "Cotton twill" }, { label: "Size", value: "Adjustable, 54 to 61 cm" }, { label: "Wash", value: "By hand, reluctantly" }],
  },
  {
    slug: "red-dirt-socks",
    name: "Red dirt socks",
    price: 600,
    photo: "kit-socks",
    alt: "Pair of white running socks on a dark rock",
    kind: "Wear",
    sizes: ["36 to 39", "40 to 43", "44 to 47"],
    line: "Sold white. Named after what happens next.",
    about: ["Low cut, flat seam at the toes and a bit of padding under the heel. We recommend two pairs, one for running and one to show your mother.", "The red never really washes out. Members call it seniority."],
    details: [{ label: "Fabric", value: "Cotton and nylon blend" }, { label: "Height", value: "Below the ankle bone" }, { label: "In the pack", value: "One pair" }],
  },
  {
    slug: "trail-bottle",
    name: "Trail bottle",
    price: 1500,
    photo: "kit-bottle",
    alt: "Clay coloured steel bottle with a small white mbio wordmark",
    kind: "Carry",
    sizes: ["500 ml"],
    line: "Cold water at kilometre nine. That is the whole product.",
    about: ["Steel, double walled, with a loop for one finger. It is a bottle for the bag and the car, not for the hand on a long run.", "Also does chai. Kamau pretends not to know."],
    details: [{ label: "Material", value: "Stainless steel" }, { label: "Holds", value: "500 ml" }, { label: "Wash", value: "Bottle brush, no machine" }],
  },
  {
    slug: "market-tote",
    name: "Market tote",
    price: 900,
    photo: "kit-tote",
    alt: "Cream canvas tote bag with a large blue mbio wordmark next to a plant",
    kind: "Carry",
    sizes: ["One size"],
    line: "Dry shirt in, muddy shoes in, avocados on top.",
    about: ["Heavy canvas with a flat bottom that stands up by itself in the back of a matatu, which is more than most of us can do after a long run.", "Handles are long enough for the shoulder."],
    details: [{ label: "Fabric", value: "Cotton canvas, 400 g" }, { label: "Size", value: "42 × 36 × 14 cm" }, { label: "Wash", value: "Cold, and only when you must" }],
  },
  {
    slug: "chai-mug",
    name: "Chai mug",
    price: 750,
    photo: "kit-mug",
    alt: "White mug with a blue mbio wordmark in morning light",
    kind: "Carry",
    sizes: ["300 ml"],
    line: "Rule three of the chai table, in ceramic.",
    about: ["We do not use paper cups on Saturdays, so you will need one of these or a very understanding friend.", "It holds 300 ml, or one honest conversation."],
    details: [{ label: "Material", value: "Glazed ceramic" }, { label: "Holds", value: "300 ml" }, { label: "Wash", value: "Machine is fine" }],
  },
  {
    slug: "finish-towel",
    name: "Finish towel",
    price: 1100,
    photo: "kit-towel",
    alt: "Rolled cream towel in soft window light",
    kind: "Carry",
    sizes: ["50 × 100 cm"],
    line: "Small enough for the bag, big enough for your dignity.",
    about: ["For faces, for car seats and for changing behind a door that does not close. Thick cotton that gets softer every time it is washed.", "Comes rolled. You will never roll it like that again."],
    details: [{ label: "Fabric", value: "Cotton terry, 500 g" }, { label: "Size", value: "50 × 100 cm" }, { label: "Wash", value: "40 degrees" }],
  },
];

export const itemPath = (i: Item) => `/shop/${i.slug}`;
export const itemBySlug = (slug: string) => items.find((i) => i.slug === slug);
export const ksh = (n: number) => `KSh ${n.toLocaleString("en-US")}`;
export const memberPrice = (n: number) => Math.round(n * 0.8);
