export type Question = { q: string; a: string };

/** The five questions of the home page, in the design's order. */
export const homeFaq: Question[] = [
  { q: "Is Mbio Run Club really free to join?", a: "Yes. Every weekly group run is free forever. Club and Race squad memberships only add training plans, coaching and race support." },
  { q: "I have never run 5K. Can I join?", a: "Yes, please. The First 5K group runs at 6:30 per km at most, with walking breaks, and a sweeper stays behind the last runner. Captain Baraka started the same way." },
  { q: "Is Karura Forest safe at 06:00?", a: "We run in groups, never alone, on the main trails, with a captain in front and a sweeper behind. It can still be dark at 06:00, so bring a headlamp. The forest opens at about that time and rangers work there during the day." },
  { q: "Where do I park or get a matatu?", a: "There is paid parking inside the Limuru Road gate. Matatus towards Ruaka use Limuru Road and stop close by. Routes change, so ask for the Karura gate before you get on." },
  { q: "What should I wear on a hill session?", a: "Shoes with some grip, a light layer you can tie round your waist and a headlamp for the start. You will be cold for ten minutes and warm for fifty." },
];

export const faqGroups: { id: string; title: string; items: Question[] }[] = [
  { id: "new", title: "New here", items: homeFaq },
  {
    id: "runs",
    title: "The runs",
    items: [
      { q: "Do I have to sign up for a run?", a: "No. Saving a spot helps the captains plan the groups, but if you simply turn up, you are in." },
      { q: "What happens when it rains?", a: "We run. In a thunderstorm or when a trail is flooded, the captains move or cancel the run and post it in the group chat." },
      { q: "Can I bring my dog?", a: "Please leave dogs at home on group runs. Forty runners and one lead do not mix, and parks have their own rules about animals." },
      { q: "Can children come?", a: "From 14, together with a parent or guardian who runs in the same group. Sundays in the Arboretum are best for that." },
      { q: "What if I am the last one?", a: "Then you have company. The sweeper runs behind you all the way and chai waits for the last runner. That is the whole point of the club." },
      { q: "Do I pay to enter the forest or the stadium?", a: "The run itself is free. Karura, the Arboretum and the Nyayo track have their own small entry fees, which you pay to them, not to us. Prices change, so check on the day." },
    ],
  },
  {
    id: "money",
    title: "Membership and kit",
    items: [
      { q: "Can I stop my membership?", a: "At the end of any month, with a message. You keep every free run and your place at the chai table." },
      { q: "What does the Race squad do about race entries?", a: "You tell us the race, we follow the entry dates and fill in the forms with you. The entry fee itself is the race's and is not part of the membership." },
      { q: "Can I buy kit without being a member?", a: "Yes. Everybody can. Club and Race squad members take 20% off." },
      { q: "Is this a real club?", a: "No. Mbio Run Club is a design concept. The runs, people, numbers and prices are invented, and forms on this site send nothing." },
    ],
  },
  {
    id: "body",
    title: "Legs and lungs",
    items: [
      { q: "I come from the coast. Why am I so tired?", a: "Nairobi lies at about 1,795 metres. The air is thinner and the same pace costs more, especially in your first weeks. Run slower, drink water and give it time." },
      { q: "How do I choose a pace group?", a: "Take the one where you can speak in whole sentences. The pace finder gives you a first guess from a recent 5K or 10K." },
      { q: "Should I see a doctor before I start?", a: "If you have a heart or lung condition, are pregnant, feel pain in your chest or have not exercised for years: yes, first. Our captains are friendly, but they are not doctors." },
    ],
  },
];
