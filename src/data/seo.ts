import { captainPath, captains } from "./captains";
import { faqGroups } from "./faq";
import { groupPath, groups } from "./groups";
import { racePath, races } from "./races";
import { runPath, runs } from "./runs";
import { itemPath, items } from "./shop";
import { stories, storyPath } from "./stories";

export const site = {
  name: "Mbio Run Club",
  lang: "en-KE",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_KE",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique topic, main keyword first. The site name is added in front, 30 to 60 characters together. */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, ItemList). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = "https://schema.org";
const list = (name: string, names: string[]) => ({ "@context": context, "@type": "ItemList", name, itemListElement: names.map((n, i) => ({ "@type": "ListItem", position: i + 1, name: n })) });

const runText: Record<string, string> = {
  "track-session-nyayo": "Tuesday intervals at Nyayo stadium: 8 × 400 m in three groups with a captain. Where to meet, how the evening goes, what to bring and how to get there.",
  "ngong-road-hill-reps": "Thursday at 06:00: 8 km with six hill climbs in Ngong Road Forest. Meeting point, route, headlamp advice and which pace groups the session suits.",
  "karura-forest-long-run": "The Saturday long run in Karura Forest: 12 km on red dirt trails from the Limuru Road gate, four pace groups, a sweeper at the back and chai after.",
  "arboretum-recovery-jog": "An easy Sunday jog in the Nairobi Arboretum: two slow laps, 5 km, then chai. Open to all, with meeting point, entry fee notes and how to get there.",
  "track-ladder-nyayo": "Next week's Tuesday session at Nyayo: a ladder from 200 to 800 metres and back. Distances, rests, timing of the evening and what to bring along.",
  "ngong-road-tempo": "Thursday tempo run off Ngong Road: 8 km with two brisk blocks of ten minutes. Who it suits, how it unfolds and why a headlamp helps at 06:00.",
  "karura-waterfall-loop": "A longer Saturday in Karura Forest: 14 km past the river, the waterfall and the caves, or a 7 km version with the First 5K group. All the details.",
  "arboretum-jog-and-stretch": "Sunday in the Nairobi Arboretum: a slow 4 km jog and twenty minutes of stretching on the grass. Free, friendly and suitable for first timers.",
  "monthly-time-trial": "A timed 3 km on the track on the last Tuesday of the month. Small waves, slowest first, times read out quietly. How it works and who can come.",
  "city-run-at-dawn": "Ten kilometres through central Nairobi before the traffic, on the first Sunday of the month. Route, safety rules, 5 km option and meeting point.",
  "hill-camp-day": "One Saturday a season in the Ngong Hills: a shared bus, a windy grass ridge, 10 to 16 km and lunch from one big pot. What to pack and expect.",
  "dada-run": "A monthly 6 km run for women, led by women, in the Nairobi Arboretum. Easy pace, one group, strength work on the grass and shared rides home.",
};

const groupText: Record<string, string> = {
  fast: "The Fast group runs at 4:30 per km with Captain Wanjiru. Check if it is your pace, what a normal week looks like and when Steady is the better choice.",
  steady: "The Steady group holds 5:00 per km with Captain Otieno, from the first kilometre to the last. Who it suits, a typical week and when to choose another.",
  social: "The Social group runs at 5:40 per km with Captain Akinyi, and everyone has to be able to talk. Who it suits, a typical week and what it sounds like.",
  "first-5k": "The First 5K group runs at 6:30 per km at most, with walking breaks and Captain Baraka. For complete beginners and for people who are coming back.",
};

const captainText: Record<string, string> = {
  wanjiru: "Captain Wanjiru leads the Fast group and the Dada run. A maths teacher who runs in front, then turns round for the last person. Meet her here.",
  otieno: "Captain Otieno leads the Steady group at 5:00 per km with the calm of a metronome. An electrician with two headlamps, one of them for you.",
  akinyi: "Captain Akinyi started the Saturday run with four colleagues and a flask. She leads the Social group and plans every route in Karura Forest.",
  baraka: "Captain Baraka needed eleven weeks to run his first 5K at the age of 46. Now he leads the First 5K group and carries sweets for everyone else.",
  kamau: "Captain Kamau is 71, drove a bus for thirty years and leads the Sunday recovery jog in the Arboretum. He also makes the chai, with ginger.",
  chebet: "Captain Chebet is a physiotherapist and runs the Tuesday track sessions at Nyayo, including the monthly time trial and the famous blue notebook.",
  njoki: "Captain Njoki is 63 and leads the Thursday hill reps and the hill camp. A retired school cook with peeled oranges and no fear of steep roads.",
  kiprono: "Captain Kiprono leads the dawn city run and trains the sweepers who run at the back. A sound engineer who has never needed to be first.",
};

const storyText: Record<string, string> = {
  "eleven-weeks-to-five-kilometres": "Captain Baraka on his first four minutes of running, a useful bush in Karura Forest and the eleven weeks it took him to reach five kilometres.",
  "the-rules-of-the-chai-table": "Milk in the pot, ginger, your own mug and nobody eats before the last runner is in. Captain Kamau explains the four rules of Saturday chai.",
  "running-in-the-long-rains": "Red mud, slippery shoes and when we cancel: Captain Njoki on running in Nairobi's rainy seasons, and why the forest is at its best right after.",
  "what-a-sweeper-does": "The runner at the back has the most important job in the club. Captain Kiprono explains what a sweeper counts, carries, says and never says.",
  "thin-air-in-nairobi": "Why running in Nairobi feels harder at about 1,795 metres, what visitors can do in the first two weeks and which signs should send you to a doctor.",
  "running-with-my-father": "A member takes her retired father to the Sunday jog to be polite. By March he is in a quicker group. A short story about twelve kilometres and talk.",
  "how-slow-is-easy": "Most runners do their easy runs too fast. Captain Akinyi explains the gossip test and how an easy Saturday makes the hard Tuesday work better.",
  "thirty-four-half-marathons": "Thirty-four club runners finished a half marathon in November. Captain Otieno collected what they would do differently, from pacing to new socks.",
  "one-good-pair-of-shoes": "A physiotherapist on choosing your first running shoes: comfort first, how to check a second hand pair and when it is really time for new ones.",
};

const raceText: Record<string, string> = {
  "karibu-5k": "A sample first race in Nairobi: 5 km with one track lap, two park loops and pacers from 25 to 40 minutes. Course, morning schedule and preparation.",
  "chai-mile": "Four laps, four small cups of chai: a silly mile with a serious wave at eight. Course, rules and schedule of this invented Nairobi club race.",
  "red-dirt-15": "Fifteen kilometres of red forest trail with two climbs, or a 7 km version. Course notes, start time and which Saturday run prepares you for it.",
  "marafiki-relay": "Four friends, four pace groups and a wooden spoon for a baton. How the 4 × 3K Marafiki Relay works, who can enter and what the morning looks like.",
  "before-it-wakes-10k": "A sample road race through the centre of Nairobi at sunrise, 10 km or 5 km, with pacers from 45 to 75 minutes and a brass band that tries to wait.",
  "pole-pole-half": "The goal race of our twelve week plan: a slow, friendly half marathon with a time limit of three and a half hours and pacers who like the view.",
  "sunrise-ridge-12": "Twelve kilometres on a windy grass ridge outside Nairobi, up in the dark and down with an appetite. Course, start time and how to prepare for it.",
  "end-of-year-50": "Fifty club members run one kilometre each and the whole club runs the last one. How the End of Year 50 works, from the youngest to the oldest.",
};

const itemText: Record<string, string> = {
  "club-tee": "White club T-shirt with the blue mbio wordmark, light and quick drying. Sizes XS to XXL, KSh 1,800 in this concept shop, 20% less for members.",
  "after-run-hoodie": "A thick cream hoodie for the minutes between the finish and the chai. Loose fit, sizes XS to XXL, front pocket tested with two mandazi.",
  "short-rains-jacket": "A thin khaki running jacket that stops wind and light rain and folds into its own pocket. Sizes XS to XXL, KSh 4,500 in this concept shop.",
  "sun-cap": "A beige six panel cap with a small blue wordmark and an adjustable strap that lets a ponytail through. One size, KSh 1,200 in the concept shop.",
  "red-dirt-socks": "Low cut white running socks with a flat toe seam and a padded heel, named after the colour they turn. Three sizes, KSh 600 for one pair.",
  "trail-bottle": "A clay coloured steel bottle for 500 ml of cold water or hot chai, with a loop for one finger. KSh 1,500 in the Mbio concept kit shop.",
  "market-tote": "A heavy canvas tote with a flat bottom and a big blue wordmark, for dry shirts, muddy shoes and avocados. KSh 900 in the Mbio concept shop.",
  "chai-mug": "A white 300 ml ceramic mug with the blue mbio wordmark. The Saturday chai table has no paper cups, so bring your own. KSh 750, concept shop.",
  "finish-towel": "A small thick cotton towel for faces, car seats and changing rooms with bad doors. 50 × 100 cm, KSh 1,100 in the Mbio concept kit shop.",
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Free running club in Nairobi", description: "Free group runs in Nairobi for every pace, four days a week, with a captain in front and a sweeper behind. Karura on Saturday at 06:00, then chai." },
  { path: "/runs", title: "Weekly group runs in Nairobi", description: "Track at Nyayo, hills off Ngong Road, a long run in Karura Forest and an easy Sunday jog. Two sample weeks, four special runs and how each one goes.", jsonLd: [list("Group runs", runs.map((r) => r.title))] },
  ...runs.map((r) => ({ path: runPath(r), title: r.title, description: runText[r.slug] })),
  { path: "/pace-groups", title: "Four running pace groups", description: "Fast at 4:30, Steady at 5:00, Social at 5:40 and First 5K at 6:30 per km. Compare the four Mbio pace groups side by side and find the one you can talk in.", jsonLd: [list("Pace groups", groups.map((g) => g.name))] },
  ...groups.map((g) => ({ path: groupPath(g), title: `${g.name}, ${g.pace} per km`, description: groupText[g.slug] })),
  { path: "/pace-finder", title: "Pace finder from your 5K or 10K", description: "Type in a recent 5K or 10K time and see which Mbio pace group suits you, with the simple sums behind it and an honest word about what they cannot know." },
  { path: "/training", title: "Half marathon plan in 12 weeks", description: "A free twelve week plan from your first 5K to a half marathon: four runs a week, every kilometre listed, two time trials and a proper taper at the end." },
  { path: "/membership", title: "Membership and what it adds", description: "Running with Mbio is free forever. Club membership at KSh 1,500 and the Race squad at KSh 4,000 a month add plans, coaching and race help. Compare them." },
  { path: "/join", title: "Join the club in three steps", description: "Choose Community, Club member or Race squad, pick a pace group and tell us your first name. A demo form for a concept club: no payment, nothing is sent." },
  { path: "/captains", title: "Meet the eight run captains", description: "A maths teacher, an electrician, a retired bus driver, a school cook: meet the eight captains who lead the Mbio runs, and what each of them always carries.", jsonLd: [list("Captains", captains.map((c) => c.name))] },
  ...captains.map((c) => ({ path: captainPath(c.slug), title: `${c.name}, run captain`, description: captainText[c.slug] })),
  { path: "/stories", title: "Running stories from Nairobi", description: "First kilometres, chai rules, rain, thin air and a father who got faster than his daughter: nine short stories and guides by the people of Mbio Run Club." },
  ...stories.map((s) => ({
    path: storyPath(s),
    title: s.title,
    description: storyText[s.slug],
    jsonLd: [{ "@context": context, "@type": "Article", headline: s.title, description: storyText[s.slug], datePublished: s.iso, author: { "@type": "Person", name: s.author }, publisher: { "@type": "Organization", name: site.name } }],
  })),
  { path: "/races", title: "Race calendar for a sample season", description: "Eight invented club races from a first 5K to a slow half marathon, with month, course and schedule, plus three real Kenyan races worth looking up.", jsonLd: [list("Club races", races.map((r) => r.name))] },
  ...races.map((r) => ({ path: racePath(r), title: `${r.name}, ${r.kind.toLowerCase()}`, description: raceText[r.slug] })),
  { path: "/volunteer", title: "Volunteer as sweeper or chai crew", description: "Six volunteer jobs at Mbio Run Club, from sweeper and chai crew to race marshal. Times, what you do, who it suits and a short demo form to raise a hand." },
  { path: "/shop", title: "Kit shop: tees, caps and mugs", description: "Nine things for before, during and after a run: club tee, hoodie, jacket, cap, socks, bottle, tote, mug and towel. A concept shop, so no payment.", jsonLd: [list("Club kit", items.map((i) => i.name))] },
  ...items.map((i) => ({ path: itemPath(i), title: `${i.name}, club kit`, description: itemText[i.slug] })),
  { path: "/basket", title: "Your basket", description: "Check sizes and numbers of the club kit in your basket and finish a demo order. This is a concept shop: there is no payment and nothing is sent.", noindex: true },
  { path: "/app", title: "The Mbio app, a concept", description: "What a run club app could do before, during and after a Saturday run: check in, group photos and splits. A design idea, with no download and no store page." },
  { path: "/first-run", title: "Your first run, minute by minute", description: "What happens on a first Saturday with Mbio Run Club, from shoes by the door on Friday to chai at 07:30, and the short list of what you need to bring." },
  { path: "/safety", title: "Running safely in Nairobi", description: "Groups, headlamps, traffic, forest manners, altitude and emergency numbers: how Mbio keeps early runs in Nairobi safe, and how we treat each other." },
  {
    path: "/faq",
    title: "Questions from new runners",
    description: "Is it free, is it safe, what if I am last, can I bring my dog, how do I leave? Straight answers about runs, membership, kit and running at altitude.",
    jsonLd: [{ "@context": context, "@type": "FAQPage", mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }],
  },
  { path: "/contact", title: "Contact a captain", description: "Questions before your first run? Write to a captain with our demo form, find the meeting point in Karura Forest and see where the club posts its news." },
  { path: "/privacy", title: "Privacy without small print", description: "This concept website sends nothing, sets no cookies and keeps only your basket in your own browser. Plus your rights under Kenya's Data Protection Act." },
  { path: "/terms", title: "Terms of a concept website", description: "Mbio Run Club is a design concept: runs, people, prices and races are invented, places are real. What that means for training advice, kit and dates." },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
