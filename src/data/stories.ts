import type { PhotoName } from "./photos";

export type Story = {
  slug: string;
  title: string;
  topic: "Beginners" | "Running" | "Club life" | "Nairobi";
  date: string;
  /** For JSON-LD */
  iso: string;
  minutes: number;
  author: string;
  /** Only captains have a page of their own */
  authorSlug?: string;
  photo: PhotoName;
  alt: string;
  excerpt: string;
  sections: { title?: string; text: string[] }[];
  quote: string;
  link: { to: string; label: string };
};

export const topics = ["Beginners", "Running", "Club life", "Nairobi"] as const;

export const stories: Story[] = [
  {
    slug: "eleven-weeks-to-five-kilometres",
    title: "Eleven weeks to five kilometres",
    topic: "Beginners",
    date: "8 June 2026",
    iso: "2026-06-08",
    minutes: 4,
    author: "Captain Baraka",
    authorSlug: "baraka",
    photo: "first",
    alt: "Captain Baraka smiling while he jogs through a green park",
    excerpt: "My daughter signed me up. I went to tell them it was a mistake. That was the first run.",
    sections: [
      { text: ["The first time I ran with Mbio, I lasted four minutes. I know because I looked at my watch after what felt like twenty. Captain Akinyi looked at hers and said: good, now we walk. Nobody had told me walking was allowed. I would have started years earlier."] },
      { title: "One minute, two minutes", text: ["For three weeks I ran one minute and walked two. It felt silly. Then it felt like something I could do on a Thursday after a bad meeting. In week five I ran eight minutes in a row and called my brother.", "The trick was boring: three times a week, never two days in a row, always slower than my pride wanted."] },
      { title: "The bush by the second junction", text: ["In week seven I hid behind a bush, pretending to tie my shoes. The sweeper that day was a young man called Kiprono. He sat down next to me and tied his shoes too, for about five minutes. Then we walked back and he told no one until I did, just now."] },
      { title: "Week eleven", text: ["I ran five kilometres in 41 minutes and 12 seconds. There was no ribbon. There was chai, and eleven people shouting a name I recognised as mine.", "If you are reading this in your office shoes: come on Sunday. Bring nothing. I will be the one at the back with sweets."] },
    ],
    quote: "Nobody had told me walking was allowed. I would have started years earlier.",
    link: { to: "/first-run", label: "What happens on your first run" },
  },
  {
    slug: "the-rules-of-the-chai-table",
    title: "The rules of the chai table",
    topic: "Club life",
    date: "1 June 2026",
    iso: "2026-06-01",
    minutes: 3,
    author: "Captain Kamau",
    authorSlug: "kamau",
    photo: "chai",
    alt: "Five runners laughing with enamel mugs of chai at a forest gate",
    excerpt: "Ginger, patience and a strict ban on opening the mandazi before the last runner is in.",
    sections: [
      { text: ["People think the run is the difficult part of Saturday. The difficult part is keeping forty hungry runners away from a basket of warm mandazi for eleven minutes. I drove a bus for thirty years. I am qualified."] },
      { title: "Rule one: we wait", text: ["Nobody pours before the last runner is in. This is older than the club kit and more important. In the rain we wait under the roof. In the cold we wait and complain."] },
      { title: "Rule two: milk in the pot", text: ["Tea leaves, water, milk and sugar boil together, with ginger. There are other ways of making chai and people are free to do them at home."] },
      { title: "Rule three: bring your own mug", text: ["We stopped using paper cups in 2024. Most people now own the white club mug, usually with a chipped edge. If you forget yours, you drink from the lid of the flask, and that is a punishment as well as a cup."] },
      { title: "Rule four: talk to somebody new", text: ["Two people you know, one you do not. That is the recipe. The rest is only water and leaves."] },
    ],
    quote: "In the rain we wait under the roof. In the cold we wait and complain.",
    link: { to: "/shop/chai-mug", label: "The mug from rule three" },
  },
  {
    slug: "running-in-the-long-rains",
    title: "How to run in the long rains",
    topic: "Nairobi",
    date: "20 April 2026",
    iso: "2026-04-20",
    minutes: 4,
    author: "Captain Njoki",
    authorSlug: "njoki",
    photo: "raindrops",
    alt: "Raindrops on a window with warm city lights behind it",
    excerpt: "Red mud, wet socks and why the week after a downpour is the best week of the year in the forest.",
    sections: [
      { text: ["The long rains usually arrive around March and stay into May. The short ones come back towards the end of the year. In between, people ask me whether the hill session is on. The hill does not go indoors, so neither do we."] },
      { title: "Shoes first", text: ["On wet red soil a smooth road shoe turns into a pair of plates. You want a sole with some teeth. If you have only one pair, run on the wider forest roads and leave the narrow paths for July.", "Afterwards: newspaper in the shoes, never the oven. Somebody asked. Somebody had already done it."] },
      { title: "When we do not run", text: ["We run in rain. We do not run in lightning, and we do not cross water we cannot see the bottom of. The captains decide at 05:15 and write one word in the group: yes, later or bed."] },
      { title: "The good part", text: ["After a night of rain the dust is gone, the trees smell of pepper and there are no cyclists. You will be dirty to the knee. Children will look at you with respect."] },
    ],
    quote: "The hill does not go indoors, so neither do we.",
    link: { to: "/runs/ngong-road-hill-reps", label: "Thursday hill reps" },
  },
  {
    slug: "what-a-sweeper-does",
    title: "What a sweeper does all morning",
    topic: "Club life",
    date: "18 May 2026",
    iso: "2026-05-18",
    minutes: 3,
    author: "Captain Kiprono",
    authorSlug: "kiprono",
    photo: "behind",
    alt: "Three runners seen from behind at dusk",
    excerpt: "The most important runner in the club has the worst time in the results. It is me, most weeks.",
    sections: [
      { text: ["Every Mbio group has two people with a job. The captain goes in front and knows the route. The sweeper goes at the back and knows everything else."] },
      { title: "The job", text: ["Count the group at the start. Count it at every junction. Stay behind the last person, whoever that is today, and make it look like the pace you wanted.", "Carry a phone, a small light, a bandage and the kind of sweets that survive heat."] },
      { title: "What you say", text: ["You never say come on. You never say nearly there, because you do not know and they do not believe you. You ask about their job. People can run another kilometre on the subject of their boss."] },
      { title: "What you get", text: ["Extra mandazi. The start of every sunrise and the end of every story. And once in a while someone who was always last is not last any more, and turns round to look for you."] },
    ],
    quote: "People can run another kilometre on the subject of their boss.",
    link: { to: "/volunteer", label: "Become a sweeper" },
  },
  {
    slug: "thin-air-in-nairobi",
    title: "Thin air: why Nairobi feels harder",
    topic: "Nairobi",
    date: "4 May 2026",
    iso: "2026-05-04",
    minutes: 4,
    author: "Captain Chebet",
    authorSlug: "chebet",
    photo: "skyline",
    alt: "Sunrise over the plain and the city, seen from a rocky hill",
    excerpt: "At about 1,795 metres your watch tells the truth and your lungs disagree. A short guide for visitors.",
    sections: [
      { text: ["Every month somebody arrives from Mombasa or Amsterdam, runs the first kilometre at their usual pace and spends the second one looking at the sky. It is not your fitness. It is the height."] },
      { title: "What changes", text: ["Nairobi lies at about 1,795 metres above the sea. Air pressure is lower, so each breath brings in less oxygen, and running at your usual pace is harder work. Longer efforts feel it most."] },
      { title: "What to do", text: ["Forget pace for the first two weeks. Run by talking: if you can finish this sentence out loud, you are fine. Take the easy group on Saturday, even if your ego packed racing shoes.", "Drink more than usual and expect to sleep badly for a night or two. A headache that gets worse, or real trouble breathing while resting, is a reason to see a doctor, not to run it off."] },
      { title: "And when you go home", text: ["Some runners feel light at sea level for a while. Others only feel hot. Bodies are different, so please do not book a race around it."] },
    ],
    quote: "It is not your fitness. It is the height.",
    link: { to: "/pace-finder", label: "Find your pace group" },
  },
  {
    slug: "running-with-my-father",
    title: "Running with my father, who is faster",
    topic: "Club life",
    date: "23 March 2026",
    iso: "2026-03-23",
    minutes: 3,
    author: "Amani W., member",
    photo: "pair",
    alt: "A daughter and her father in running caps, looking ahead",
    excerpt: "I invited him to be polite. He bought a cap. Now he sends me the weather forecast at 04:50.",
    sections: [
      { text: ["My father retired in January and by February he had repaired everything in the house, including things that worked. So I took him to the Sunday jog."] },
      { title: "The first Sunday", text: ["He wore a belt. He told Captain Kamau that running was for people without a car. They did two laps, talking about football from 1987, and he asked when the next one was."] },
      { title: "The problem", text: ["The problem is that he is good. He has long legs and no phone. In March he joined the Steady group and I still run with Social, so now we arrive together and he waits for me at the end with two mugs and a face."] },
      { title: "The point", text: ["We used to talk on the phone, about the car. Now we have twelve kilometres every week and somewhere around the ninth one he says things he has never said. I would run slower for that. Luckily I do not have to try."] },
    ],
    quote: "He waits for me at the end with two mugs and a face.",
    link: { to: "/pace-groups", label: "Four groups, one gate" },
  },
  {
    slug: "how-slow-is-easy",
    title: "How slow is easy? Slower than that",
    topic: "Running",
    date: "9 March 2026",
    iso: "2026-03-09",
    minutes: 4,
    author: "Captain Akinyi",
    authorSlug: "akinyi",
    photo: "social",
    alt: "Two friends laughing as they run on a red dirt trail",
    excerpt: "The most common mistake at Mbio is not shoes, food or sleep. It is running every run a little too fast.",
    sections: [
      { text: ["Ask ten new runners how the easy run was. Nine say good. Then look at their faces. Easy should not have a face."] },
      { title: "The gossip test", text: ["Tell the person beside you what happened at work. If you can do it with commas, the pace is easy. If the story comes out in single words, it is not, no matter what the watch says."] },
      { title: "Why it matters", text: ["Easy running builds the part of you that lasts. It also leaves something in the legs for Tuesday, when we really do want you to run fast. People who race every Thursday are tired on Saturday and injured by June."] },
      { title: "How to do it", text: ["Start with someone slower than you. Leave the headphones. Breathe through your nose for a minute now and then, and slow down when it stops working. In Karura, let the hill choose the pace and do not take it personally."] },
    ],
    quote: "Easy should not have a face.",
    link: { to: "/pace-groups/social", label: "The Social group" },
  },
  {
    slug: "thirty-four-half-marathons",
    title: "What 34 first half marathons taught us",
    topic: "Running",
    date: "16 February 2026",
    iso: "2026-02-16",
    minutes: 5,
    author: "Captain Otieno",
    authorSlug: "otieno",
    photo: "high-five",
    alt: "Two runners jumping and clapping hands on a forest trail",
    excerpt: "Thirty-four people from the club finished a half in November. I collected their mistakes so you can make new ones.",
    sections: [
      { text: ["In November thirty-four people from the twelve week plan ran 21.1 kilometres. All of them finished. Afterwards I asked each one the same question: what would you do differently? Here are the answers that came more than once."] },
      { title: "Eleven people: start slower", text: ["The first three kilometres are full of music and lies. If your plan is 5:40 per kilometre, run 5:50 until you are bored. You finish in about two hours either way, but one way hurts less."] },
      { title: "Eight people: new things on race day", text: ["New socks. New gel. New shorts, a sad story. Everything you wear and eat should have done at least one long Saturday with you."] },
      { title: "Seven people: drink earlier", text: ["Take a little at each table from the start, not a litre at kilometre fifteen. And walk while you drink. Those ten seconds are cheap."] },
      { title: "One person: tell nobody", text: ["He told his whole village and they all came. He said it was terrible. He also said he has never run so fast."] },
    ],
    quote: "The first three kilometres are full of music and lies.",
    link: { to: "/training", label: "The twelve week plan" },
  },
  {
    slug: "one-good-pair-of-shoes",
    title: "One good pair of shoes",
    topic: "Beginners",
    date: "26 January 2026",
    iso: "2026-01-26",
    minutes: 3,
    author: "Captain Chebet",
    authorSlug: "chebet",
    photo: "laces",
    alt: "Hands tying the laces of a running shoe on a track",
    excerpt: "You need one thing to start running and the shops would like it to be nine. A physiotherapist answers.",
    sections: [
      { text: ["I get two questions at the track: does this hurt because of my shoes, and which ones should I buy? The first answer is maybe. The second is the pair you forget about."] },
      { title: "Comfort wins", text: ["Try them on in the afternoon, when feet are a little bigger. A thumb of space in front of the longest toe. Then run up and down outside the shop. If something rubs now, it will not get better by kilometre nine."] },
      { title: "Second hand is fine, with a look", text: ["Plenty of us started in second hand pairs from the market. Press the sole with your thumb: if it feels like wood, leave it. If one heel is worn at an angle, that is somebody else's running and you do not need it."] },
      { title: "When to change", text: ["When the tread is flat or your legs ache after runs that used to be easy. People quote numbers between 500 and 800 kilometres. Your shoes have not read them, so look at the shoes."] },
    ],
    quote: "The best pair is the one you forget about.",
    link: { to: "/first-run", label: "What else you need: nearly nothing" },
  },
];

export const storyPath = (s: Story) => `/stories/${s.slug}`;
export const storyBySlug = (slug: string) => stories.find((s) => s.slug === slug);
