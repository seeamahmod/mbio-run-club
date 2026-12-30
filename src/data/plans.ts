export type PlanId = "community" | "club" | "squad";

export type Plan = { id: PlanId; name: string; price: string; per: string; tag?: string; features: string[]; cta: string; dark?: boolean; pitch: string };

export const plans: Plan[] = [
  {
    id: "community",
    name: "Community",
    price: "KSh 0",
    per: "forever",
    features: ["All weekly group runs", "Pace group and captain", "Post run chai on Saturdays"],
    cta: "Join for free",
    pitch: "This is the club. Everything else is decoration.",
  },
  {
    id: "club",
    name: "Club member",
    price: "KSh 1,500",
    per: "per month",
    tag: "Most popular",
    features: ["Everything in Community", "12 week training plans", "Monthly track test with timing", "Club kit at 20% off"],
    cta: "Become a member",
    dark: true,
    pitch: "For people who like a plan on the fridge.",
  },
  {
    id: "squad",
    name: "Race squad",
    price: "KSh 4,000",
    per: "per month",
    features: ["Everything in Club member", "1 to 1 coach check ins", "Race entries handled for you", "Physio sessions twice a month"],
    cta: "Apply for the squad",
    pitch: "For a date in the calendar and someone who asks how it is going.",
  },
];

export type Cell = boolean | string;

export const comparison: { title: string; rows: { label: string; cells: [Cell, Cell, Cell] }[] }[] = [
  {
    title: "Running together",
    rows: [
      { label: "Weekly group runs", cells: ["All four", "All four", "All four"] },
      { label: "A captain in front, a sweeper behind", cells: [true, true, true] },
      { label: "Chai on Saturdays", cells: [true, true, true] },
      { label: "City runs, Dada run and time trial", cells: [true, true, true] },
    ],
  },
  {
    title: "Getting better at it",
    rows: [
      { label: "12 week training plans", cells: ["To read here", "With your dates", "Written for you"] },
      { label: "Track test, written down and compared", cells: [false, "Every month", "Every month"] },
      { label: "Coach check ins", cells: [false, false, "Every two weeks"] },
      { label: "Physio sessions", cells: [false, false, "Two a month"] },
    ],
  },
  {
    title: "The small things",
    rows: [
      { label: "Club kit", cells: ["Full price", "20% off", "20% off"] },
      { label: "Race entries", cells: ["You do it", "You do it", "We do it"] },
      { label: "Leaving", cells: ["Just stop running", "End of any month", "End of any month"] },
    ],
  },
];

export const planById = (id: string | null) => plans.find((p) => p.id === id);
