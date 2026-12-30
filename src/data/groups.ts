import type { PhotoName } from "./photos";

export type Dot = "orange" | "blue" | "green";
export type GroupSlug = "fast" | "steady" | "social" | "first-5k";

export type Group = {
  slug: GroupSlug;
  name: string;
  pace: string;
  /** Seconds per kilometre */
  seconds: number;
  dot: Dot;
  captain: string;
  captainSlug: string;
  photo: PhotoName;
  alt: string;
  line: string;
  about: string[];
  yours: string[];
  notYours: string;
  week: { day: string; text: string }[];
  sound: string;
};

/** Pace groups in the order and with the dot colours of the design. */
export const groups: Group[] = [
  {
    slug: "fast",
    name: "Fast group",
    pace: "4:30",
    seconds: 270,
    dot: "orange",
    captain: "Captain Wanjiru",
    captainSlug: "wanjiru",
    photo: "fast",
    alt: "Captain Wanjiru sprinting on a red running track in an orange vest",
    line: "Quick feet, short sentences.",
    about: [
      "The Fast group is for runners who can hold 4:30 per kilometre for ten kilometres and still remember their own phone number. It is the smallest group and the one that argues most about shoes.",
      "Fast does not mean lonely. The group runs two by two, waits at every turning, and jogs back to the last runner after each effort. Captain Wanjiru calls it collecting the luggage.",
    ],
    yours: ["You run 5K in about 18:20 or quicker", "You run four or more times a week", "You can take a corner without discussing it first"],
    notYours: "If you have to race to stay in it, take Steady for a month. You will come back stronger, and with friends.",
    week: [
      { day: "Tuesday", text: "8 × 400 m at Nyayo, at 5K race effort, with a proper rest" },
      { day: "Saturday", text: "12 km in Karura, first group through the gate" },
      { day: "On your own", text: "One easy run, slower than you want it to be" },
    ],
    sound: "Breathing, mostly.",
  },
  {
    slug: "steady",
    name: "Steady group",
    pace: "5:00",
    seconds: 300,
    dot: "blue",
    captain: "Captain Otieno",
    captainSlug: "otieno",
    photo: "steady",
    alt: "Captain Otieno running up a forest road in a blue vest",
    line: "Same pace at the start, same pace at the end.",
    about: [
      "Steady runs 5:00 per kilometre and is proud of it. Captain Otieno starts his watch at the gate and the first kilometre is never faster than the last one.",
      "This is where most half marathon plans live. The effort is honest work: you can talk, but you choose your words.",
    ],
    yours: ["You run 5K in about 20:20", "You have a 10K or a half marathon in your diary", "You like a plan more than a surprise"],
    notYours: "If you finish a run with nothing left to say, Social is kinder to your legs and much better informed.",
    week: [
      { day: "Tuesday", text: "Track intervals at Nyayo, second group off the line" },
      { day: "Saturday", text: "12 km on the red trails in one hour, door to chai" },
      { day: "Sunday", text: "The Arboretum jog, if the calves agree" },
    ],
    sound: "Short jokes, delivered on the exhale.",
  },
  {
    slug: "social",
    name: "Social group",
    pace: "5:40",
    seconds: 340,
    dot: "blue",
    captain: "Captain Akinyi",
    captainSlug: "akinyi",
    photo: "social",
    alt: "Captain Akinyi and a friend laughing while they run on a red dirt trail",
    line: "If you cannot gossip, you are going too fast.",
    about: [
      "Social is the biggest group and the loudest. The pace is 5:40 per kilometre and the rule is simple: you must be able to finish a story while running.",
      "Do not be fooled by the name. This group ran more half marathons last season than the other three together. They just talked all the way round.",
    ],
    yours: ["You run 5K in about 23 minutes", "You want to go further before you go faster", "You have news"],
    notYours: "If 5:40 leaves you breathless, start with First 5K. If it leaves you bored, say hello to Captain Otieno.",
    week: [
      { day: "Tuesday", text: "Intervals at Nyayo, with longer rests and better stories" },
      { day: "Thursday", text: "Hill reps on Ngong Road, walking down is allowed" },
      { day: "Saturday", text: "12 km in Karura, the main event" },
    ],
    sound: "A minibus on the way to a wedding.",
  },
  {
    slug: "first-5k",
    name: "First 5K group",
    pace: "6:30",
    seconds: 390,
    dot: "green",
    captain: "Captain Baraka",
    captainSlug: "baraka",
    photo: "first",
    alt: "Captain Baraka smiling on a jog through a park in a blue shirt",
    line: "Walking is a pace too.",
    about: [
      "Everyone in this group remembers the first time they ran to the end of the road and thought about calling a taxi. Captain Baraka does as well, because he was 46.",
      "We run at 6:30 per kilometre at most, with walking breaks until you no longer need them. Nobody has ever been left in the forest.",
    ],
    yours: ["You have never run 5K, or not since school", "You are coming back after a baby, a break or a desk job", "You want company more than a medal"],
    notYours: "Once 5K feels like a warm up, Captain Akinyi has a place for you on the next trail.",
    week: [
      { day: "Thursday", text: "Ngong Road, two or three gentle climbs, the rest is a walk with a view" },
      { day: "Saturday", text: "A short 5 to 6 km version of the Karura loop" },
      { day: "Sunday", text: "5 km easy in the Arboretum, then chai" },
    ],
    sound: "Laughing, then breathing, then laughing.",
  },
];

export const groupBySlug = (slug: string) => groups.find((g) => g.slug === slug);
export const groupPath = (g: Group) => `/pace-groups/${g.slug}`;
export const dots: Record<Dot, string> = { orange: "bg-orange", blue: "bg-blue", green: "bg-green" };
