import type { PhotoName } from "./photos";

export type Race = {
  slug: string;
  name: string;
  month: string;
  day: string;
  distances: string[];
  kind: "Club race" | "Relay" | "Road race" | "Trail race";
  place: string;
  start: string;
  photo: PhotoName;
  alt: string;
  line: string;
  about: string[];
  course: string[];
  schedule: { at: string; text: string }[];
  good: string;
  prepare: { to: string; label: string };
};

/** Invented races for a sample season. No real event uses these names here. */
export const races: Race[] = [
  {
    slug: "karibu-5k",
    name: "Karibu 5K",
    month: "July",
    day: "Sat 18",
    distances: ["5K"],
    kind: "Club race",
    place: "Track and park paths, Nairobi",
    start: "07:00",
    photo: "lane-seven",
    alt: "Lane number seven painted on a blue running track",
    line: "Karibu means welcome. A first race with a finish line, a bib and no reason to be nervous.",
    about: ["Half the field has never pinned on a number before. We start with one lap of the track so everyone can see everyone, then two easy loops outside and back in through the gate for the last 100 metres.", "Pacers run at 25, 30, 35 and 40 minutes. The 40 minute pacer walks twice and brings a speaker."],
    course: ["One lap on the track", "Two loops of 2 km on flat paths", "Home straight with everybody you know"],
    schedule: [{ at: "06:15", text: "Bibs, safety pins, a warm up that is mostly waving" }, { at: "07:00", text: "Start, all together" }, { at: "07:45", text: "Last finisher, loudest noise of the day" }],
    good: "Your first race, or your first since school",
    prepare: { to: "/pace-groups/first-5k", label: "Run with the First 5K group" },
  },
  {
    slug: "chai-mile",
    name: "The Chai Mile",
    month: "July",
    day: "Sun 26",
    distances: ["1 mile"],
    kind: "Club race",
    place: "Running track, Nairobi",
    start: "08:00",
    photo: "blade",
    alt: "Runner on an empty track in golden light",
    line: "Four laps, four cups. One small chai before every lap. Speed matters less than you think.",
    about: ["A mile is 1,609 metres, so it is four laps and nine metres. Before each lap you drink a small cup of lukewarm chai. Running with a full mug is allowed and has never once worked.", "There is a serious version at 08:00 and a costume version at 08:30. They have the same winner more often than is reasonable."],
    course: ["Nine metres to think about your choices", "Lap one: pride", "Laps two and three: chai", "Lap four: silence"],
    schedule: [{ at: "07:30", text: "Chai is made, tested and cooled" }, { at: "08:00", text: "Waves of eight" }, { at: "09:00", text: "Mandazi for everyone who still wants something" }],
    good: "People with a sense of humour and a stomach",
    prepare: { to: "/runs/monthly-time-trial", label: "Practise at the time trial" },
  },
  {
    slug: "red-dirt-15",
    name: "Red Dirt 15",
    month: "August",
    day: "Sat 15",
    distances: ["15K", "7K"],
    kind: "Trail race",
    place: "Forest trails, Nairobi",
    start: "06:45",
    photo: "forest-path",
    alt: "A dirt trail running through a green forest",
    line: "Fifteen kilometres of forest trail. Your socks will never be white again.",
    about: ["The course follows the trails we run every Saturday, with two hills we usually avoid by talking. Paths are narrow in places, so we start in small groups one minute apart.", "If it rains the night before, the race is slower, dirtier and everyone's favourite."],
    course: ["3 km of wide forest road to spread out", "9 km of single trail with roots and two climbs", "3 km back along the shady side"],
    schedule: [{ at: "06:00", text: "Meet, bibs, headlamps back in the bag" }, { at: "06:45", text: "First group off" }, { at: "09:00", text: "Hose, towel, chai" }],
    good: "Saturday regulars who want a number on their chest",
    prepare: { to: "/runs/karura-waterfall-loop", label: "Learn the trails" },
  },
  {
    slug: "marafiki-relay",
    name: "Marafiki Relay",
    month: "September",
    day: "Sun 06",
    distances: ["4 × 3K"],
    kind: "Relay",
    place: "City park, Nairobi",
    start: "07:30",
    photo: "many-legs",
    alt: "Many running legs in white shoes on dark asphalt",
    line: "Marafiki means friends. Four people, four pace groups, one wooden spoon instead of a baton.",
    about: ["Every team needs one runner from each pace group. That is the only rule and it changes everything: the quickest runner cannot win it alone and the slowest one is never spare.", "We do not own batons. We own spoons. If you drop yours you go back for it."],
    course: ["A flat 3 km loop, four times", "Spoon handover under the big tree", "All four cross the last line together"],
    schedule: [{ at: "07:00", text: "Teams without a fourth runner find one here" }, { at: "07:30", text: "First legs off" }, { at: "08:45", text: "Prizes for time, spoon care and singing" }],
    good: "Offices, families, WhatsApp groups that never meet",
    prepare: { to: "/pace-finder", label: "Find out which leg is yours" },
  },
  {
    slug: "before-it-wakes-10k",
    name: "Before It Wakes 10K",
    month: "October",
    day: "Sun 11",
    distances: ["10K", "5K"],
    kind: "Road race",
    place: "City centre, Nairobi",
    start: "06:15",
    photo: "city",
    alt: "Runners fill a wide city road at sunrise",
    line: "Ten kilometres through the centre while the city turns over for five more minutes.",
    about: ["The big sister of our monthly city run, with closed lanes on the main avenue, pacers from 45 to 75 minutes and a brass band that promised to be quiet until 07:00.", "Fast road, two gentle rises, and the light arrives at about halfway."],
    course: ["Out along the avenue", "Through the centre and round the station side", "Long straight home into the sun"],
    schedule: [{ at: "05:30", text: "Bag drop and porridge" }, { at: "06:15", text: "10K start" }, { at: "06:30", text: "5K start" }, { at: "07:45", text: "Band stops being quiet" }],
    good: "A first 10K, or a fast one",
    prepare: { to: "/runs/city-run-at-dawn", label: "Try the monthly city run" },
  },
  {
    slug: "pole-pole-half",
    name: "Pole Pole Half",
    month: "November",
    day: "Sun 08",
    distances: ["Half marathon", "10K"],
    kind: "Road race",
    place: "Quiet roads north of the city",
    start: "06:00",
    photo: "tree-road",
    alt: "A quiet road between old trees in morning sun",
    line: "Pole pole means slowly, slowly. A half marathon with pacers for people who like the view.",
    about: ["The goal race of our twelve week plan. The time limit is three and a half hours, which leaves room for walking, photographs and a short disagreement about the route.", "Pacers go at 1:45, 2:00, 2:15, 2:30 and 3:00. All of them have been told to smile."],
    course: ["5 km rolling, take it easy", "11 km under trees with water every 3 km", "5.1 km gently down to the finish"],
    schedule: [{ at: "05:15", text: "Buses from the city, quiet ones" }, { at: "06:00", text: "Half marathon start" }, { at: "09:30", text: "Last runner, everybody still there" }],
    good: "The end of week twelve",
    prepare: { to: "/training", label: "Start the twelve week plan" },
  },
  {
    slug: "sunrise-ridge-12",
    name: "Sunrise Ridge 12",
    month: "December",
    day: "Sat 05",
    distances: ["12K"],
    kind: "Trail race",
    place: "Hills outside Nairobi",
    start: "06:30",
    photo: "sunrise",
    alt: "Runner stretching on a rock above the plain at sunrise",
    line: "Up in the dark, along in the light, down with an appetite.",
    about: ["Twelve kilometres on grass and stone with more climbing than we like to write on a poster. It is windy, it is wide and the first hour is mostly orange.", "The route is out and back, so you meet everyone twice. Clapping is compulsory in both directions."],
    course: ["2 km steep climb, walking is wise", "8 km along the top, out and back", "2 km down, short steps"],
    schedule: [{ at: "05:00", text: "Shared buses leave the city" }, { at: "06:30", text: "Start on the hill" }, { at: "09:00", text: "Soup" }],
    good: "Thursday hill people",
    prepare: { to: "/runs/ngong-road-hill-reps", label: "Do the hill reps first" },
  },
  {
    slug: "end-of-year-50",
    name: "End of Year 50",
    month: "December",
    day: "Sat 19",
    distances: ["50 × 1K"],
    kind: "Relay",
    place: "Running track, Nairobi",
    start: "06:00",
    photo: "aerial",
    alt: "A crowd of runners on a track seen from above with long shadows",
    line: "Fifty people run one kilometre each. The youngest starts, the oldest finishes.",
    about: ["Not a race, whatever Captain Wanjiru says. Fifty members run one kilometre each, one after another, and the whole club runs the last one together.", "It takes about five hours. Somebody always brings a sofa."],
    course: ["Two and a half laps per person", "Forty-nine handovers", "One last kilometre with everybody"],
    schedule: [{ at: "06:00", text: "First kilometre" }, { at: "08:30", text: "Half way, second breakfast" }, { at: "11:00", text: "All together, then lunch" }],
    good: "Everyone who ran with us at least once",
    prepare: { to: "/volunteer", label: "Help us count" },
  },
];

export const racePath = (r: Race) => `/races/${r.slug}`;
export const raceBySlug = (slug: string) => races.find((r) => r.slug === slug);

/** Real events, named only. Dates and distances belong to their organisers. */
export const realRaces = [
  { name: "Lewa Safari Marathon", when: "Usually in June", text: "Run on a wildlife conservancy north of Mount Kenya." },
  { name: "Nairobi City Marathon", when: "Held in June in 2026", text: "Uses the Nairobi Expressway for part of the route." },
  { name: "Standard Chartered Nairobi Marathon", when: "Usually in October", text: "The big city race of the year, with several distances." },
];
