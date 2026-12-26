export const stats = [
  { value: "5,000+", label: "music tracks managed" },
  { value: "60+", label: "artists and record label clients" },
  { value: "India and worldwide", label: "the markets we serve" },
];

export type Service = { name: string; text: string };

export const services = {
  distribute: {
    title: "Distribute",
    items: [
      { name: "Digital Music Distribution", text: "Singles, EPs and albums delivered to digital platforms with the right audio, artwork, credits and date." },
    ],
  },
  youtube: {
    title: "YouTube",
    items: [
      { name: "YouTube Channel Management", text: "Uploads, playlists, metadata and channel upkeep." },
      { name: "YouTube CMS Management", text: "Assets, ownership and policies kept in order." },
      { name: "YouTube Content ID", text: "Your recordings matched wherever they are reused." },
    ],
  },
  grow: {
    title: "Grow",
    items: [
      { name: "Music Marketing", text: "Release campaigns planned around your audience." },
      { name: "Music SEO", text: "Titles, tags and descriptions people can find." },
    ],
  },
  manage: {
    title: "Manage",
    items: [
      { name: "Music Rights Management", text: "Who owns what, recorded clearly for every track." },
      { name: "Royalty Reporting", text: "Earnings set out in reports you can follow." },
      { name: "Record Label Management", text: "Catalogue and release operations for labels." },
      { name: "Artist Management", text: "Releases and channels planned as one career." },
    ],
  },
} satisfies Record<string, { title: string; items: Service[] }>;

export const allServices = Object.values(services).flatMap((g) => g.items.map((i) => i.name));

export const steps = [
  { title: "Send", text: "Share your master, artwork, credits and preferred date." },
  { title: "Prepare", text: "We check files and metadata, and tell you what needs fixing before it goes out." },
  { title: "Deliver", text: "Your release is sent to digital platforms and set for its date." },
  { title: "Manage", text: "We look after rights, YouTube and royalty reporting once it is live." },
];

export const policies = [
  { title: "Monetise", text: "Leave the video up and collect ad revenue where it is available." },
  { title: "Track", text: "Leave it up and see how it performs." },
  { title: "Block", text: "Stop the video from being viewed." },
];

export const audiences = {
  artists: {
    title: "For artists",
    lead: "You make the music. We handle the work around it.",
    who: "Independent artists, singers, producers and music creators",
    points: [
      "Release singles, EPs and albums under your own name",
      "Have your YouTube channel looked after by a team",
      "Get found through better titles, tags and descriptions",
      "See what you earned in clear royalty reports",
    ],
  },
  labels: {
    title: "For labels",
    lead: "Run a growing catalogue without losing track of it.",
    who: "Record labels and music companies",
    points: [
      "Move your catalogue and new releases through one team",
      "Keep ownership and splits recorded track by track",
      "Manage YouTube CMS assets, claims and policies",
      "Report royalties across every artist you represent",
    ],
  },
};

export const clientTypes = ["Artist or singer", "Music producer", "Record label", "Music company", "Content creator"];
