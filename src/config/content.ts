export const profile = {
  name: "hriday kadam",
  tagline: "entrepreneur, builder & operator.",
  bio: "i like building things, working with ambitious people, exploring new ideas, travelling to new places, and discovering good music.",
  place: "based in india. building globally.",
  email: "hriday@twitterlaunch.com",
};

export const scoreboard = [
  { value: "150M+", label: "organic impressions generated" },
  { value: "20M+", label: "impressions in 3 weeks" },
  { value: "4", label: "YC-backed startup collaborations" },
  { value: "50+", label: "projects built" },
  { value: "1×", label: "IP exit in high school" },
  { value: "3", label: "major media publications" },
] as const;

export const ventures = [
  {
    id: "starline",
    name: "starline",
    href: "https://www.twitterlaunch.com/",
    site: "twitterlaunch.com",
    logo: "/logos/starline.png",
    screen: true,
    summary: "building launch and distribution infrastructure for startups on X.",
  },
  {
    id: "moonmark",
    name: "moonmark",
    href: "https://moonmark.org/",
    site: "moonmark.org",
    logo: "/logos/moonmark.svg",
    summary: "exploring data annotation and AI training data.",
  },
] as const;

export const collaborators = [
  {
    name: "craze",
    href: "https://www.craze.ai/",
    logo: "/logos/craze.svg",
  },
  {
    name: "dench",
    href: "https://www.dench.com/",
    logo: "/logos/dench.png",
  },
  {
    name: "fomo",
    href: null,
    logo: null,
  },
  {
    name: "opengradient",
    href: "https://www.opengradient.ai/",
    logo: "/logos/opengradient.png",
  },
] as const;

export const collaboratorNote =
  "YC-backed startups across growth, distribution, marketing and launch campaigns.";

export const projects = [
  {
    name: "mockcrack",
    detail:
      "AI-powered study tool. Grew to 1000+ users and generated 2000+ study PDFs. IP acquired in high school for a 1× exit.",
  },
  {
    name: "podbite",
    detail: "AI-powered audio and content project. (perplexity cookbook 2026 featured)",
  },
  {
    name: "shhh",
    detail: "Apple Swift Student Challenge project.",
  },
  {
    name: "chatcare",
    detail: "healthcare-focused technology project - NUS featured in Singapore",
  },
] as const;

export const experiments = [
  { name: "snapjuice", note: "NIT R" },
  { name: "mediscribe", note: "IIT B" },
  { name: "polarcut", note: "IIT D" },
] as const;

export const experimentsNote =
  "a collection of experiments across software, AI, and consumer products.";

export const communities = [
  {
    name: "hack club mumbai",
    detail: "chapter lead for 1.5 years.",
    href: "https://hackclub.com/",
    logo: "/logos/hackclub.png",
  },
  {
    name: "founders inc.",
    detail: "the residency, delta ii.",
    href: "https://f.inc/",
    logo: "/logos/founders-inc.png",
    screen: true,
  },
  {
    name: "red bull basement india top 3 out of 23K teams",
    detail: "2026.",
    href: "https://www.redbull.com/in-en/events/red-bull-basement-india-2026",
    logo: "/logos/redbull.png",
  },
  {
    name: "hpair harvard",
    detail: "2026.",
    href: "https://www.hpair.org/",
    logo: "/logos/hpair.png",
  },
  {
    name: "young asians fellowship",
    detail: "2025.",
    href: "https://www.youngasians.org/",
    logo: null,
  },
  {
    name: "perplexity cookbook",
    detail: "2025.",
    href: "https://www.perplexity.ai/",
    logo: "/logos/perplexity.svg",
    invert: true,
  },
] as const;

export const pressIntro = "featured in: ndtv · hindustan times · the economic times";

export const press = [
  {
    outlet: "ndtv",
    date: "aug 8, 2026",
    title:
      "Student Reveals Difference Between US And Indian Startup Founders: 'They Talk To Me Like A Peer'",
    href: "https://www.ndtv.com/offbeat/student-reveals-difference-between-us-and-indian-startup-founders-they-talk-to-me-like-a-peer-11884309",
    logo: "/logos/ndtv.png",
  },
  {
    outlet: "hindustan times",
    date: "aug 8, 2026",
    title:
      "'SF founders talk to me like a peer': Student highlights contrast between US and Indian startup bosses",
    href: "https://www.hindustantimes.com/trending/sf-founders-talk-to-me-like-a-peer-student-highlights-contrast-between-us-and-indian-startup-bosses-101786176515997.html",
    logo: "/logos/hindustan-times.png",
  },
  {
    outlet: "the economic times",
    date: "aug 8, 2026",
    title:
      "Man says US founders talk to him like a peer, Indian founders seem to maintain a 'founder aura'",
    href: "https://economictimes.indiatimes.com/news/new-updates/man-says-us-founders-talk-to-him-like-a-peer-indian-founders-seem-to-maintain-a-founder-aura/articleshow/133053859.cms",
    logo: "/logos/economic-times.png",
  },
] as const;

export const sideQuests = {
  name: "brainrot interactive",
  detail: "experimenting with gaming and interactive experiences.",
  projects: "50+ projects built across MIT App Inventor and other platforms.",
  interests:
    "interested in AI, gaming, internet culture, product design, and things that don't exist yet.",
};

export const beyondWork =
  "travelling, discovering new cities, listening to music, meeting interesting people, and collecting experiences.";

export const blogs: { title: string; href: string; note?: string }[] = [];

export const reads: { title: string; href: string; note?: string }[] = [];

export const blogsEmpty = "blogs coming soon.";

export const readsEmpty = "reads coming soon.";

export const links = [
  {
    id: "x",
    label: "x",
    href: "https://x.com/hridaykadam",
    detail: "@hridaykadam",
    logo: "/logos/x.png",
    invert: true,
  },
  {
    id: "linkedin",
    label: "linkedin",
    href: "https://www.linkedin.com/in/hridaykadam",
    detail: "hridaykadam",
    logo: "/logos/linkedin.png",
  },
  {
    id: "github",
    label: "github",
    href: "https://github.com/HridayKadam",
    detail: "HridayKadam",
    logo: "/logos/github.png",
    invert: true,
  },
  {
    id: "email",
    label: "email",
    href: "mailto:hriday@twitterlaunch.com",
    detail: "hriday@twitterlaunch.com",
    logo: null,
  },
] as const;

export const publicNotes = [
  {
    text: "github bio: “19 // 1x exit // Serial entrepreneur”. the profile lists the company as Redlify, location “Moving to Mars!”, and 53 public repositories.",
    sources: [{ href: "https://github.com/HridayKadam", label: "github.com/HridayKadam" }],
  },
  {
    text: "ndtv, hindustan times, and the economic times covered his aug 7, 2026 x post on aug 8, 2026. ndtv embeds the post from @hridaykadam, and hindustan times credits X/@hridaykadam.",
    sources: [
      {
        href: "https://www.ndtv.com/offbeat/student-reveals-difference-between-us-and-indian-startup-founders-they-talk-to-me-like-a-peer-11884309",
        label: "ndtv",
      },
      {
        href: "https://www.hindustantimes.com/trending/sf-founders-talk-to-me-like-a-peer-student-highlights-contrast-between-us-and-indian-startup-bosses-101786176515997.html",
        label: "hindustan times",
      },
      {
        href: "https://economictimes.indiatimes.com/news/new-updates/man-says-us-founders-talk-to-him-like-a-peer-indian-founders-seem-to-maintain-a-founder-aura/articleshow/133053859.cms",
        label: "the economic times",
      },
    ],
  },
  {
    text: "twitterlaunch.com lists hriday@twitterlaunch.com as a contact.",
    sources: [{ href: "https://www.twitterlaunch.com/", label: "twitterlaunch.com" }],
  },
] as const;

export const siteMeta = {
  title: "hriday kadam · entrepreneur, builder & operator",
  description:
    "hriday kadam is an entrepreneur, builder & operator. currently building starline. based in india. building globally.",
};
