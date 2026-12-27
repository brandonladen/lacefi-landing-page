// Product copy: the hero screenshot and each product's section.
import type { IconName } from '../components/icons';
import { links } from './site';

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const shots = {
  sleuthbox: { src: '/assets/shots/sleuthbox-case.webp', width: 1600, height: 1093 },
  numberDuel: { src: '/assets/shots/numberduel-home.webp', width: 1600, height: 1093 },
  academy: { src: '/assets/shots/academy-lesson.webp', width: 1280, height: 631 },
  socialLead: { src: '/assets/shots/social-lead-home.webp', width: 1600, height: 880 },
  socialLeadComments: { src: '/assets/shots/social-lead-comments.webp', width: 1200, height: 800 },
};

export const heroShot = {
  url: 'social-lead.lacefi.co.ke',
  ...shots.socialLead,
  alt: 'The Lacefi Social Lead home page: Someone just asked for what you sell',
};

export interface Feature {
  id: string;
  title: string;
  icon: IconName;
  body: string;
  facts: string[];
  cta: { href: string; label: string; icon: IconName };
  frame: Shot & { url: string; night?: boolean };
  flip?: boolean;
}

export const business: Feature[] = [
  {
    id: 'social-lead', title: 'Lacefi Social Lead', icon: 'chat',
    body: 'People ask to buy in the comments under other sellers\' posts: "Bei?", "Iko size 42?", "Mnadeliver Rongai?". Social Lead reads those public comments, keeps only real buyers and shows them to you with a reply already written. You send it yourself, from your own account.',
    facts: [
      'Each buyer marked Hot or Warm, with the reason and the product they want',
      'Replies in English, Swahili or Sheng, with your price and WhatsApp number',
      'New searches every few hours and a 7am email of who to reply to first',
      '3-day free trial, no card needed. Pay by M-Pesa or card',
    ],
    cta: { href: links.socialLeadSignup, label: 'Start free trial', icon: 'chat' },
    frame: { url: 'social-lead.lacefi.co.ke', ...shots.socialLeadComments, alt: 'Example comments such as Bei? and Mnadeliver Rongai?, what each means, and its Hot or Warm label' },
  },
];

export const learning: Feature[] = [
  {
    id: 'academy', title: 'LaceFi Academy', icon: 'brackets',
    body: 'A beginner course in building websites, from your first HTML tag to JavaScript. Each lesson explains one idea with a real example, then you answer a short quiz and build it yourself. Assignments are checked automatically as you go.',
    facts: ['91 lessons: HTML, CSS and JavaScript', 'A quiz and an assignment in every lesson', 'Ends with a portfolio site, graded by a teacher'],
    cta: { href: links.academy, label: 'Open Academy', icon: 'cap' },
    frame: { url: 'edu.lacefi.co.ke/webdev/courses/what-is-css', ...shots.academy, alt: 'The What is CSS? lesson in LaceFi Academy, with an explanation and a code example' },
  },
  {
    id: 'sleuthbox', title: 'Sleuthbox', icon: 'magnifier', flip: true,
    body: 'There has been a crime and the database knows who did it. Read the briefing, then query the evidence tables one SELECT at a time until the trail points to a name. More than 22 original cases, from a blackout at an observatory to who broke the living-room TV.',
    facts: ['Real SQL in the browser', 'Easy, medium and hard cases', 'Walkthrough for first-timers'],
    cta: { href: links.sleuthbox, label: 'Play Sleuthbox', icon: 'database' },
    frame: { url: 'lacefi-sleuthbox.vercel.app', night: true, ...shots.sleuthbox, alt: 'The Blackout at the Observatory case: briefing, SQL console and table list' },
  },
  {
    id: 'numberduel', title: 'Number Duel', icon: 'duel',
    body: "Two players, one room. Each of you locks in a secret number from 0 to 100, then you take turns guessing the other's. Every miss gets a higher or lower hint and costs 10 of your 100 points, so the fewer guesses you need, the more you keep.",
    facts: ['Play a friend with a room ID', 'No sign-up', 'A hint after every guess'],
    cta: { href: links.numberDuel, label: 'Start a duel', icon: 'play' },
    frame: { url: 'numberduel.lacefi.co.ke', night: true, ...shots.numberDuel, alt: 'The Number Duel start screen asking for your name and a room ID' },
  },
];

// Social Lead video ads, hosted on Cloudflare R2 (media.lacefi.co.ke).
// Each ad has a 4:5 cut for wide screens and a 9:16 cut for phones.
const media = 'https://media.lacefi.co.ke/video-ads';
export const socialLeadAds = ['24s', '33s'].map((len) => ({
  label: `${len.replace('s', '')} seconds`,
  feed: { src: `${media}/lacefi-kevin-pays-${len}-feed-4x5.mp4`, poster: `/assets/ads/kevin-pays-${len}-feed-4x5.webp`, width: 1080, height: 1350 },
  vertical: { src: `${media}/lacefi-kevin-pays-${len}-vertical-9x16.mp4`, poster: `/assets/ads/kevin-pays-${len}-vertical-9x16.webp`, width: 1080, height: 1920 },
}));
