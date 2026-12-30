import type { PhotoName } from "./photos";

export type Captain = {
  slug: string;
  name: string;
  role: string;
  photo: PhotoName;
  alt: string;
  line: string;
  story: string[];
  facts: { label: string; value: string }[];
  advice: string;
  runs: string[];
};

/** First the four pace group captains of the design, then the captains behind the other runs. */
export const captains: Captain[] = [
  {
    slug: "wanjiru",
    name: "Captain Wanjiru",
    role: "Fast group, 4:30",
    photo: "fast",
    alt: "Captain Wanjiru sprinting on a red running track",
    line: "Runs like she is late. She is never late.",
    story: [
      "Wanjiru teaches mathematics in Kasarani and marks homework in kilometres per hour. She came to a Tuesday session in 2022 to watch her brother, borrowed his shoes and beat him.",
      "She leads the Fast group and the Dada run. On Saturdays she runs in front, then turns round and comes back for whoever is last. Every time.",
    ],
    facts: [
      { label: "Captain since", value: "2023" },
      { label: "Favourite distance", value: "10K" },
      { label: "Always carries", value: "A whistle and a pen" },
    ],
    advice: "Start slower than your friends. Finish by explaining it to them.",
    runs: ["track-session-nyayo", "dada-run"],
  },
  {
    slug: "otieno",
    name: "Captain Otieno",
    role: "Steady group, 5:00",
    photo: "steady",
    alt: "Captain Otieno running up a road between trees",
    line: "A metronome with a moustache on public holidays.",
    story: [
      "Otieno is an electrician, which explains the headlamp collection. He runs every kilometre within three seconds of the one before and finds this relaxing.",
      "New runners like to stand behind him, because he blocks the wind and never changes his mind.",
    ],
    facts: [
      { label: "Captain since", value: "2022" },
      { label: "Favourite distance", value: "Half marathon" },
      { label: "Always carries", value: "Two headlamps, one for you" },
    ],
    advice: "If the first kilometre feels too easy, it is right.",
    runs: ["ngong-road-tempo", "karura-forest-long-run"],
  },
  {
    slug: "akinyi",
    name: "Captain Akinyi",
    role: "Social group, 5:40",
    photo: "social",
    alt: "Captain Akinyi and a friend laughing on a red dirt trail",
    line: "Knows everyone, and what they did on Friday.",
    story: [
      "Akinyi started Mbio's Saturday run with four colleagues and a flask in 2021. One of the four has moved to Kisumu and still sends voice notes at 06:00.",
      "She plans the Karura routes, buys the mandazi and can hold a conversation uphill, which some people find unfair.",
    ],
    facts: [
      { label: "Captain since", value: "Day one" },
      { label: "Favourite distance", value: "Whatever ends in chai" },
      { label: "Always carries", value: "News" },
    ],
    advice: "Ask the person next to you a long question. You will both forget the hill.",
    runs: ["karura-forest-long-run", "karura-waterfall-loop"],
  },
  {
    slug: "baraka",
    name: "Captain Baraka",
    role: "First 5K group, 6:30",
    photo: "first",
    alt: "Captain Baraka smiling on a jog through a park",
    line: "Was the slowest runner in the club. Now he runs it.",
    story: [
      "Baraka was 46 and out of breath from tying his shoes when his daughter signed him up. It took him eleven weeks to run 5K. He counts all eleven.",
      "He leads the First 5K group because he remembers exactly what it feels like, including which bush by the second junction is good to hide behind.",
    ],
    facts: [
      { label: "Captain since", value: "2024" },
      { label: "Favourite distance", value: "The first five" },
      { label: "Always carries", value: "Sweets" },
    ],
    advice: "Walk before you need to. Then you never need to stop.",
    runs: ["arboretum-jog-and-stretch", "ngong-road-hill-reps"],
  },
  {
    slug: "kamau",
    name: "Captain Kamau",
    role: "Sunday recovery and chai",
    photo: "captain-kamau",
    alt: "Captain Kamau laughing in an orange running jacket",
    line: "71 years old, one speed, no complaints.",
    story: [
      "Kamau drove a bus for thirty years and says running is the same job with fewer passengers. He joined the Sunday jog for his knees and stayed for the arguments about football.",
      "He makes the chai. There is ginger in it, and he will not say how much.",
    ],
    facts: [
      { label: "Captain since", value: "2023" },
      { label: "Favourite distance", value: "Two laps" },
      { label: "Always carries", value: "The big flask" },
    ],
    advice: "Pole pole. The tree is not going anywhere.",
    runs: ["arboretum-recovery-jog"],
  },
  {
    slug: "chebet",
    name: "Captain Chebet",
    role: "Track sessions",
    photo: "captain-chebet",
    alt: "Captain Chebet running in a light blue top against a clear sky",
    line: "Can hear a bad warm up from the car park.",
    story: [
      "Chebet is a physiotherapist by day, so she has seen what happens when people skip the easy parts. Her Tuesday sessions are short, clear and always end five minutes early.",
      "She writes every time trial result into the same blue notebook. Ask nicely and she will show you your first one.",
    ],
    facts: [
      { label: "Captain since", value: "2023" },
      { label: "Favourite distance", value: "800 metres" },
      { label: "Always carries", value: "The blue notebook" },
    ],
    advice: "The rest between two laps is part of the session. So rest.",
    runs: ["track-session-nyayo", "track-ladder-nyayo", "monthly-time-trial"],
  },
  {
    slug: "njoki",
    name: "Captain Njoki",
    role: "Hills",
    photo: "captain-njoki",
    alt: "Captain Njoki outdoors with short grey hair and a small running backpack",
    line: "63, retired, and at the top already.",
    story: [
      "Njoki ran a school kitchen for 26 years and treats a hill like a queue: no pushing, everybody gets there. She started running at 58 because the hospital stairs annoyed her.",
      "Thursday mornings belong to her. So does the hill camp, including the cooking pot.",
    ],
    facts: [
      { label: "Captain since", value: "2024" },
      { label: "Favourite distance", value: "Up" },
      { label: "Always carries", value: "Oranges, already peeled" },
    ],
    advice: "Look three metres ahead. The top is none of your business yet.",
    runs: ["ngong-road-hill-reps", "hill-camp-day"],
  },
  {
    slug: "kiprono",
    name: "Captain Kiprono",
    role: "City runs and sweepers",
    photo: "captain-kiprono",
    alt: "Captain Kiprono smiling in sports sunglasses and a dark red vest under a blue sky",
    line: "Runs last on purpose.",
    story: [
      "Kiprono is a sound engineer, so his Fridays end when our Saturdays start. He trains the sweepers: the people who run at the back, know the way and never look at their watch.",
      "He also leads the city run, where he greets every watchman by name. We checked. It is really their names.",
    ],
    facts: [
      { label: "Captain since", value: "2025" },
      { label: "Favourite distance", value: "Before breakfast" },
      { label: "Always carries", value: "Sunglasses, also at 06:15" },
    ],
    advice: "Nobody remembers who was first at the chai. They remember who waited.",
    runs: ["city-run-at-dawn"],
  },
];

export const captainPath = (slug: string) => `/captains/${slug}`;
export const captainBySlug = (slug: string) => captains.find((c) => c.slug === slug);
