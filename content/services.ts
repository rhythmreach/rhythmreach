export type Service = {
  slug: string;
  name: string;
  /** One line, used on cards. */
  text: string;
  /** Opening paragraph on the Services page. */
  detail: string;
  points: string[];
};

export type ServiceGroup = { id: string; title: string; lead: string; items: Service[] };

export const serviceGroups = {
  distribute: {
    id: "distribute",
    title: "Distribute",
    lead: "Get finished music in front of listeners, with the details right the first time.",
    items: [
      {
        slug: "music-distribution",
        name: "Digital Music Distribution",
        text: "Singles, EPs and albums delivered to digital platforms with the right audio, artwork, credits and date.",
        detail: "We take a finished recording and deliver it to digital platforms. Before anything goes out, we check the parts that most often hold a release back.",
        points: ["Singles, EPs, albums and back catalogue", "Audio and artwork checked before delivery", "Artist, writer and composer credits entered in full", "Release date planned with you"],
      },
    ],
  },
  youtube: {
    id: "youtube",
    title: "YouTube",
    lead: "Run your channel well, and know where else your music appears.",
    items: [
      {
        slug: "youtube-channel-management",
        name: "YouTube Channel Management",
        text: "Uploads, playlists, metadata and channel upkeep.",
        detail: "A channel needs steady attention between releases as well as on release day. We look after the routine work so you can keep making music.",
        points: ["Uploads and scheduling", "Titles, descriptions and tags", "Playlists, end screens and channel layout", "Regular review of what viewers watch"],
      },
      {
        slug: "youtube-cms-management",
        name: "YouTube CMS Management",
        text: "Assets, ownership and policies kept in order.",
        detail: "YouTube's content management system records what you own and what should happen when it is used. We keep those records accurate as your catalogue grows.",
        points: ["Sound recording and video assets set up", "Ownership kept up to date", "Conflicts and claims followed up", "Policies applied track by track"],
      },
      {
        slug: "youtube-content-id",
        name: "YouTube Content ID",
        text: "Your recordings matched wherever they are reused.",
        detail: "Content ID compares uploaded videos with your recordings. When there is a match, the policy you chose is applied: monetise, track or block.",
        points: ["Eligibility checked before a track is submitted", "Reference files prepared", "A policy agreed for each track", "Disputes reviewed with you"],
      },
    ],
  },
  grow: {
    id: "grow",
    title: "Grow",
    lead: "Help the right people find the music, and give them a reason to stay.",
    items: [
      {
        slug: "music-marketing",
        name: "Music Marketing",
        text: "Release campaigns planned around your audience.",
        detail: "A good campaign starts before release day. We plan what to share, where and when, based on who already listens to you.",
        points: ["Release plan and content calendar", "Campaign ideas for social and video", "Artwork and copy guidance", "Results reviewed after the campaign"],
      },
      {
        slug: "music-seo",
        name: "Music SEO",
        text: "Titles, tags and descriptions people can find.",
        detail: "Listeners search by song, artist, lyric, mood and occasion. We write the text around your music so it matches the way they look for it.",
        points: ["Search research for songs and channels", "Titles and descriptions written clearly", "Tags and playlists organised", "Older uploads improved as well as new ones"],
      },
    ],
  },
  manage: {
    id: "manage",
    title: "Manage",
    lead: "Keep ownership, earnings and people organised as the catalogue gets bigger.",
    items: [
      {
        slug: "music-rights-management",
        name: "Music Rights Management",
        text: "Who owns what, recorded clearly for every track.",
        detail: "Every track can have several owners. We record who holds which share, so credits and claims rest on the same information.",
        points: ["Ownership and splits recorded per track", "Recording and song details kept together", "Missing information followed up", "Unauthorised use reviewed with you"],
      },
      {
        slug: "royalty-reporting",
        name: "Royalty Reporting",
        text: "Earnings set out in reports you can follow.",
        detail: "Platform statements are long and hard to compare. We turn them into reports that show what earned, and where.",
        points: ["Earnings by track and by release", "Earnings by platform", "Artist and label shares set out", "Questions answered by our team"],
      },
      {
        slug: "record-label-management",
        name: "Record Label Management",
        text: "Catalogue and release operations for labels.",
        detail: "Labels juggle many artists and dates at once. We help run the catalogue, the release schedule and the reporting behind it.",
        points: ["Catalogue organised and kept current", "Release schedule across artists", "YouTube and rights handled together", "Reporting for each artist"],
      },
      {
        slug: "artist-management",
        name: "Artist Management",
        text: "Releases and channels planned as one career.",
        detail: "We help artists look past the next single, so releases, channels and promotion support each other.",
        points: ["Release planning across the year", "Artist profiles and channels kept consistent", "One point of contact for every service", "Regular reviews of progress"],
      },
    ],
  },
} satisfies Record<string, ServiceGroup>;

export const groupList: ServiceGroup[] = Object.values(serviceGroups);
export const serviceList = groupList.flatMap((g) => g.items);
