import type { Question } from "./faq";

/** Your first run, minute by minute. */
export const firstRun = [
  { at: "Friday, 21:00", title: "Put things by the door", text: "Shoes, water, a headlamp, a dry shirt, bus fare. Tomorrow at 05:10 you will not be able to find any of them." },
  { at: "Saturday, 05:50", title: "Look for the blue square", text: "We stand outside the Limuru Road gate with a blue sign. Say it is your first time. Somebody will write your name on your hand if you like." },
  { at: "05:55", title: "Pay the forest, not us", text: "Karura has a small entry fee, normally paid by phone. The run costs nothing. If the payment page is slow, everybody waits, it is a tradition." },
  { at: "06:00", title: "Meet your captain", text: "Four groups, four captains. Not sure? Take the slower one. You can always move up next week, and nobody has ever regretted the first kilometre." },
  { at: "06:10", title: "Run, talk, walk, repeat", text: "The First 5K group does 5 to 6 km with walking breaks. The sweeper stays behind you the whole way and knows the short way back." },
  { at: "07:20", title: "Finish", text: "People you met an hour ago will clap. It is a bit much. You get used to it." },
  { at: "07:30", title: "Chai", text: "Ginger, milk, sugar, mandazi. This is where you find out who drives home past your street." },
];

export const firstRunBring = [
  { item: "Shoes you have worn before", need: "Yes" },
  { item: "Water", need: "Yes" },
  { item: "Headlamp or phone light", need: "Yes, the start can be dark" },
  { item: "Phone, for the forest fee", need: "Yes" },
  { item: "Running watch", need: "No" },
  { item: "Special clothes", need: "No" },
  { item: "Experience", need: "No" },
];

export const safety = [
  {
    id: "group",
    title: "Nobody alone",
    text: "Every group has a captain in front and a sweeper behind. We count at the start, at each junction and at the end. If the number is wrong, everybody stops.",
    points: ["Tell your captain if you leave early", "Stay between the captain and the sweeper", "City and evening runs are done in pairs"],
  },
  {
    id: "light",
    title: "Dark starts",
    text: "In Nairobi the sun comes up between about 06:10 and 06:45, all year. A 06:00 start means some minutes of darkness, more of them in February than in November.",
    points: ["Headlamp for every run before 06:45", "Something bright or reflective", "One earphone at most, none on roads"],
  },
  {
    id: "road",
    title: "Roads and traffic",
    text: "Our weekly runs avoid busy roads where they can. Where we cross one, the captain stops the whole group and we go over together.",
    points: ["Red means red, also on a Sunday", "Run facing traffic if there is no pavement", "Leave space for people walking to work, they were here first"],
  },
  {
    id: "forest",
    title: "Forest manners",
    text: "Karura, the Arboretum and Ngong Road Forest belong to everyone, and some of the residents have tails. Trails are shared with walkers and bikes.",
    points: ["Keep to marked trails and learn the junction numbers", "Do not feed the monkeys, they have a plan", "Take your rubbish home"],
  },
  {
    id: "body",
    title: "Heat, height and hearts",
    text: "The city is at about 1,795 metres. New arrivals tire sooner, and the sun is strong by nine. Our captains know basic first aid. They are not doctors.",
    points: ["Stop if you feel chest pain, dizziness or real trouble breathing", "Drink before you are thirsty on long runs", "Ask a doctor first if you have a health condition"],
  },
  {
    id: "call",
    title: "If something happens",
    text: "Stop, stay together, send two people for help and call. In Kenya the emergency numbers are 999 and 112. In the forest, the number on the nearest junction post tells helpers where you are.",
    points: ["Save 999 and 112, and the number of a local ambulance service, because one line is not always enough", "Say the junction number, not \"near the tree\"", "Stay with the person until help is there"],
  },
];

export const behaviour = [
  "Everybody is welcome here: every pace, body, tribe, faith and football team.",
  "No comments about bodies. Not even kind ones.",
  "Ask before you post a photo of somebody.",
  "If something feels wrong, tell any captain. You will be believed and it will be handled quietly.",
];

export type Role = { id: string; title: string; time: string; text: string; fit: string };

export const roles: Role[] = [
  { id: "sweeper", title: "Sweeper", time: "Saturdays, 05:45 to 07:45", text: "Run at the back, count heads, be excellent company. The most loved job in the club.", fit: "You can run 6 km and are never in a hurry" },
  { id: "chai", title: "Chai crew", time: "Saturdays, 06:30 to 08:30", text: "Boil, stir, pour, defend the mandazi. Kamau trains you, which takes one morning and one burnt finger.", fit: "You like people and fire" },
  { id: "photographer", title: "Photographer", time: "Any run, about 2 hours", text: "Stand at the good corner, catch both feet off the ground, share the pictures by ten.", fit: "You own a camera or a clever phone" },
  { id: "timekeeper", title: "Timekeeper", time: "Last Tuesday, 18:00 to 20:00", text: "One stopwatch, one clipboard, forty names. Read results in a normal voice.", fit: "You are calm when others shout" },
  { id: "marshal", title: "Race marshal", time: "Club races, half a day", text: "Point left. Say well done. Point left again. A whistle is provided and needs discipline.", fit: "You own a hat" },
  { id: "driver", title: "Hill camp driver", time: "Once a season", text: "Take six runners and a cooking pot up to the ridge and bring all seven back.", fit: "You drive like your mother is in the car" },
];

export const appFeatures = [
  { n: "01", title: "Auto check in at the start", text: "No sign up sheets. Tap your phone on the captain’s card." },
  { n: "02", title: "Group photos by 10:00", text: "Our volunteer photographers shoot every Saturday run." },
  { n: "03", title: "Strava and Garmin sync", text: "Your run lands in the club leaderboard automatically." },
];

export const appScreens = [
  { title: "Before", text: "Four runs, four groups, one button. The app shows where to meet, who leads and how many people are coming. If a trail floods at 05:15, you read it before you are in your shoes." },
  { title: "During", text: "Nothing. The phone stays in your pocket. It counts kilometres and leaves the talking to Captain Akinyi." },
  { title: "After", text: "Distance, time, splits for each part of the run and the photo where you look best. Splits are shown in blocks of four kilometres, so one bad hill does not ruin the picture." },
];

export const appPrivacy: Question[] = [
  { q: "Can I download it?", a: "No. The app is part of this design concept. There is no store page, no waiting list and no beta. If somebody sends you a download link, it is not from us." },
  { q: "What would it know about me?", a: "In the concept: your first name, your pace group and the runs you save. Your live position would never be shown to other members." },
  { q: "Would I need it to join?", a: "No. You turn up at 05:50 and say your name. That system has worked since 2021." },
  { q: "Why show Strava and Garmin?", a: "Because many runners use them, and a real app would need to work with both. Mbio is not connected to either company." },
];

export const subjects = ["My first run", "Membership", "Race squad", "Kit shop", "Volunteering", "Something else"] as const;

export const channels = [
  { name: "Instagram", what: "Photos from Saturday, mostly of people who did not know they were being photographed." },
  { name: "Strava club", what: "Where the leaderboard lives. Kudos are free, use them." },
  { name: "TikTok", what: "Kiprono at the back of the group, interviewing people who cannot breathe." },
  { name: "WhatsApp", what: "The group chat. One message at 05:15 when it rains, forty at 09:00 about lost gloves." },
];
