export const mainNav = [
  { to: "/runs", label: "Weekly runs" },
  { to: "/pace-groups", label: "Pace groups" },
  { to: "/training", label: "Training" },
  { to: "/membership", label: "Membership" },
  { to: "/stories", label: "Stories" },
] as const;

/** Second list in the mobile menu. */
export const moreNav = [
  { to: "/first-run", label: "Your first run" },
  { to: "/pace-finder", label: "Pace finder" },
  { to: "/captains", label: "Captains" },
  { to: "/races", label: "Race calendar" },
  { to: "/shop", label: "Kit shop" },
  { to: "/volunteer", label: "Volunteer" },
  { to: "/app", label: "The Mbio app" },
  { to: "/safety", label: "Safety" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  {
    title: "Club",
    links: [
      { to: "/runs", label: "Weekly runs" },
      { to: "/pace-groups", label: "Pace groups" },
      { to: "/training", label: "Training" },
      { to: "/membership", label: "Membership" },
    ],
  },
  {
    title: "Community",
    links: [
      { to: "/stories", label: "Stories" },
      { to: "/races", label: "Race calendar" },
      { to: "/volunteer", label: "Volunteer" },
      { to: "/shop", label: "Kit shop" },
    ],
  },
  {
    title: "Follow",
    links: [
      { to: "/contact#follow", label: "Instagram" },
      { to: "/contact#follow", label: "Strava club" },
      { to: "/contact#follow", label: "TikTok" },
      { to: "/contact#follow", label: "WhatsApp" },
    ],
  },
] as const;

export const contact = { email: "jambo@mbiorun.ke", phone: "+254 712 604 318", place: "Karura Forest, Limuru Road gate, Nairobi" };
