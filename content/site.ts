// All the site's copy lives here, so you can edit the words without touching the pages.
// Anything with `placeholder: true` is unfinished, and visitors never see it. To publish it,
// replace the text and delete that line. The Past work page and its menu link appear once at
// least one job is finished.

export type Copy = { text: string; placeholder?: boolean };
export type Entry = { title: string; summary: Copy };
export type Service = { problem: string; name: string; summary: string };

const isFinished = (copy: Copy) => !copy.placeholder;

export const site = {
  name: "Bertenshaw Consulting",
  tagline: "Big-company IT experience for local businesses",
  url: "https://bertenshaw.ca",
  description:
    "25 years of IT experience for local businesses, at prices they can afford. Legacy application upgrades, automation, and Android and iOS apps.",
};

export const hero = {
  title: "Big-company IT experience, priced for small business",
  intro:
    "I help local businesses update old software, cut out repetitive work, and build the apps they need.",
};

export const experience = {
  title: "25 years in IT, on every side of a project",
  intro: "That includes work with large companies. Here is what each role means for you.",
  roles: [
    {
      name: "Business analyst",
      benefit: "I learn how your business works before I suggest any software.",
    },
    {
      name: "Developer",
      benefit: "I can build the solution as well as recommend it.",
    },
    {
      name: "Project manager",
      benefit: "I break the work into steps, so you know what is happening and what comes next.",
    },
    {
      name: "Director of product development",
      benefit: "I help you decide what is worth building, and what to leave out.",
    },
  ],
};

export const services: Service[] = [
  {
    problem: "Your old system is holding you back",
    name: "Legacy application upgrades",
    summary:
      "I bring the older software your business depends on up to date, so it is easier to use, maintain and change.",
  },
  {
    problem: "Your team types the same thing twice",
    name: "Automation",
    summary:
      "I connect your systems and hand the copying, checking and re-entering to software.",
  },
  {
    problem: "People need it on their phones",
    name: "Android and iOS apps",
    summary: "I design and build mobile apps for your customers or your staff.",
  },
];

export const closing = {
  title: "What is slowing your business down?",
  intro: "Tell me in a few sentences. That is enough to start.",
};

// Jobs done in the past. Check that you are free to describe a job before you name the
// employer or client.
const allPastWork: Entry[] = [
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

export const pastWork = allPastWork.filter((entry) => isFinished(entry.summary));

export const nav = [
  { href: "/services", label: "Services" },
  ...(pastWork.length > 0 ? [{ href: "/work", label: "Past work" }] : []),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const allAbout: Copy[] = [
  {
    text: "I have 25 years of experience in IT, including work with large companies. I have been a business analyst, a developer, a project manager and a director of product development.",
  },
  {
    text: "I have upgraded legacy applications, built automations, and developed Android and iOS apps. Now I bring that experience to local businesses, at prices they can afford.",
  },
  {
    text: "How you like to work with people, and what they can expect from you.",
    placeholder: true,
  },
];

export const about = allAbout.filter(isFinished);

const allContact: Copy[] = [
  { text: "Tell me what is slow, broken or out of date. A few sentences is enough to start." },
  { text: "How soon you usually reply, and the area you serve.", placeholder: true },
];

export const contact: { intro: Copy[]; email: string } = {
  intro: allContact.filter(isFinished),
  // The public address on the email button.
  email: "David@Bertenshaw.ca",
};
