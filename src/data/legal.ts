export type LegalPage = { path: string; title: string; lead: string; sections: { title: string; text: string[] }[] };

export const legalPages: LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy",
    lead: "Short, because there is little to say: this website collects nothing about you.",
    sections: [
      { title: "What this site is", text: ["Mbio Run Club is a design concept. There is no real club, no member list and no office with a filing cabinet. This page describes what the website does, and what a real club like this would promise."] },
      { title: "Forms", text: ["Every form checks your answers in your own browser and shows a result on the page. Nothing is sent, stored or read by anybody. Reload the page and it is gone."] },
      { title: "The basket", text: ["The kit shop remembers your basket in your browser's local storage, on your own device, so it survives a reload. It contains item names, sizes and numbers. You can empty it on the basket page or by clearing your browser data."] },
      { title: "Cookies and trackers", text: ["None. No analytics, no advertising, no fonts or scripts from other companies. Our host may keep short technical logs, as every web server does."] },
      { title: "Your rights in Kenya", text: ["Kenya's Data Protection Act, 2019 gives people the right to know how their data is used, to see it, to have wrong data corrected and to object. If something is not handled properly, you can complain to the Office of the Data Protection Commissioner. A real club would answer you first, and quickly."] },
    ],
  },
  {
    path: "/terms",
    title: "Terms",
    lead: "The rules of a club that does not exist, written so that you could still read them before breakfast.",
    sections: [
      { title: "Concept website", text: ["The runs, dates, people, prices, races, statistics and the app shown here are invented. You cannot join, buy, book or race through this site, and nobody will be at the gate at 05:50 because of it."] },
      { title: "Real places", text: ["Karura Forest, the Nairobi Arboretum, Ngong Road Forest, the Ngong Hills and Nyayo National Stadium are real. They are not connected with this site. Opening hours, fees and rules are theirs and change, so please check with them before you go."] },
      { title: "Prices", text: ["Memberships and kit are shown in Kenyan shillings as an example. There is no payment page and no order is ever placed."] },
      { title: "Training and health", text: ["Training plans, paces and tips are general information and not medical or coaching advice. If you have a health condition, are pregnant or have not exercised for a long time, talk to a doctor first. Stop if you feel pain, dizziness or trouble breathing."] },
      { title: "Names", text: ["Strava, Garmin, Instagram, TikTok and WhatsApp belong to their owners. They are mentioned to explain an idea, not because we work together."] },
    ],
  },
];
