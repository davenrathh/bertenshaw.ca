// All the site's copy lives here, so you can edit the words without touching the pages.
// Anything with `placeholder: true` is undecided. It shows a visible "Placeholder" tag on
// the site until you replace the text and delete that line.

export type Copy = { text: string; placeholder?: boolean };
export type Entry = { title: string; summary: Copy };

export const site = {
  name: "Bertenshaw Consulting",
  tagline: "Senior IT architect for local businesses",
  url: "https://bertenshaw.ca",
  description:
    "A senior IT architect for local businesses, at prices local businesses can afford. Legacy application upgrades, automation, and Android and iOS apps.",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Past work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const hero: { title: string; intro: Copy } = {
  title: "A senior IT architect for local businesses",
  intro: {
    text: "Get senior-level help with your software, at prices local businesses can afford.",
  },
};

export const services: Entry[] = [
  {
    title: "Legacy application upgrades",
    summary: {
      text: "Bring the older software your business depends on up to date, so it is easier to maintain and change.",
    },
  },
  {
    title: "Automation",
    summary: {
      text: "Hand repetitive work, such as copying data between systems, to software so your team can spend its time elsewhere.",
    },
  },
  {
    title: "Android and iOS apps",
    summary: {
      text: "Get a mobile app designed and built for your customers or your staff, on Android and iOS.",
    },
  },
];

// Jobs done in the past. Check that you are free to describe a job before you name the
// employer or client.
export const pastWork: Entry[] = [
  {
    title: "Upgrading legacy applications",
    summary: {
      text: "One job: what the old application did, what you changed, and what improved.",
      placeholder: true,
    },
  },
  {
    title: "Building automations",
    summary: {
      text: "One job: what people did by hand before, what you automated, and what it saved.",
      placeholder: true,
    },
  },
  {
    title: "Developing Android and iOS apps",
    summary: {
      text: "One job: what the app does, who uses it, and which parts you built.",
      placeholder: true,
    },
  },
];

export const about: Copy[] = [
  {
    text: "I'm a senior IT architect with 25 years in IT, including work with large companies. I'm here to help local businesses at prices they can afford. I have upgraded legacy applications, built automations, and developed Android and iOS apps.",
  },
  {
    text: "Your background: the roles you have held, and what you are best at.",
    placeholder: true,
  },
  {
    text: "How you like to work with people, and what they can expect from you.",
    placeholder: true,
  },
];

export const contact: { intro: Copy; email: string | null } = {
  intro: { text: "What to send you, and how soon you usually reply.", placeholder: true },
  // The public address on the email button. Set it to null to hide the button.
  email: "David@Bertenshaw.ca",
};
