import bulb from './images/bulb.jpg';
import tri from './images/tri.jpg';
import bear from './images/bear.jpeg';
import ph from './images/ph1.jpeg';
import alpaca from './images/alpaca.jpeg';
import noroomIcon from './images/projects/noroom-icon.png';
import noroomShot from './images/projects/noroom-home.jpg';
import fcspotIcon from './images/projects/fcspot-icon.png';

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor ' +
  'incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud ' +
  'exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure ' +
  'dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ' +
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit ' +
  'anim id est laborum.';

/** Things I've built. Shown under "Hello World" and on the resume. */
export const projects = [
  {
    id: 'noroom',
    name: 'noroom',
    tagline: 'Private rooms that disappear.',
    icon: noroomIcon,
    screenshot: noroomShot,
    role: 'Founder & engineer',
    platforms: 'iOS and web',
    summary:
      'Expiring, accountless, end-to-end encrypted chat rooms. Open a room, pick how long it ' +
      'lasts, from an hour to a week, and share the link. No account, email or phone number. ' +
      'When the timer ends, the room and every message are deleted for everyone.',
    highlights: [
      'Messages, nicknames and room names are encrypted on the device (XChaCha20-Poly1305, keys derived with HKDF-SHA256); the server only ever holds ciphertext.',
      'The room key lives in the link fragment, the part browsers never send to a server, so it never reaches the backend.',
      'One codebase for the iOS app and the web app; invite links open in either, with universal links on iPhone.',
      'Expiry, limits and access enforced in Postgres with row-level security, RPCs and a scheduled cleanup job.',
      'Free tier plus a one-off room pass and a monthly membership.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'Postgres', 'libsodium', 'Vercel'],
    links: [
      { label: 'noroom.app', href: 'https://noroom.app' },
      { label: 'App Store', href: 'https://apps.apple.com/app/noroom/id6828398842' },
    ],
  },
  {
    id: 'fcspot',
    name: 'FCSpot',
    tagline: 'Your soccer club, in one place.',
    icon: fcspotIcon,
    role: 'Founder & engineer',
    platforms: 'iOS, Android in beta',
    summary:
      'An app for running a soccer club: schedule games, see who’s coming, manage the roster ' +
      'and chat with your players, or just ask Spot, the AI club assistant. Simple enough for ' +
      'a Sunday league side, ready for a whole club.',
    highlights: [
      'Events and RSVPs, rosters, club and team chat, scores, invites by link and push notifications.',
      'Spot, an AI club assistant that schedules games, checks RSVPs and messages the club, with the user confirming every change.',
      'Free and Pro plans through in-app subscriptions, with limits enforced in the database (restrictive RLS policies) and in Edge Functions.',
      'Feature-oriented Expo Router app with crash reporting, plus a static marketing site with invite-link fallbacks.',
    ],
    stack: ['React Native', 'Expo Router', 'TypeScript', 'Supabase', 'Edge Functions', 'RevenueCat', 'Sentry'],
    links: [
      { label: 'fcspot.app', href: 'https://fcspot.app' },
      { label: 'App Store', href: 'https://apps.apple.com/app/id6807385393' },
    ],
  },
];

/** The About section, in my own words. */
const ABOUT = [
  'I’m Jesus, a lead software engineer at Optum in the Raleigh-Durham area. I studied ' +
    'computational science at the University of South Carolina Beaufort, interned at Optum in ' +
    '2016 and have been there ever since, working my way from developer to lead on Java, ' +
    'TypeScript and cloud systems on Azure.',
  'Outside work I build my own products, start to finish: the design, the iOS and web apps, ' +
    'the backend, payments and launch. noroom is a private chat app where a room and every ' +
    'message in it disappear when its timer runs out. FCSpot runs a soccer club from one app, ' +
    'with an AI assistant called Spot. Right now I’m most interested in React Native and Go.',
  'If you’d like to work together or just say hello, send me a note with the feedback button ' +
    'up top, or find me on LinkedIn.',
];

/** The Life section. */
const LIFE = [
  'I was born in Lima, Peru, and finished secondary school there. I grew up playing soccer ' +
    'and always liked math and computers. Honestly, I didn’t do great in school, but it made ' +
    'me who I am today.',
  'I spent eight years in Bluffton, South Carolina, where I went to USC Beaufort. I got ' +
    'married in 2015, and today we live in New Hill, North Carolina, with our three kids, ' +
    'Gabriel, Noah and Abigail, and our dog, Hazel.',
  'I still play soccer with friends, and nothing beats watching my kids play the sport I ' +
    'love. The rest of my time goes to cars, video games, a mid-shelf bourbon, a great burger ' +
    'and cheesecake.',
];

/**
 * The home page cards. `row` places it: the first two cards share the
 * top row, the other three the bottom row. `light` evens out the photos'
 * brightness (1 = as shot), measured so each subject's highlights land
 * near the skull's and the alpaca's.
 */
export const sections = [
  { id: 'projects', label: 'Hello World', title: 'Hello World', image: bulb, light: 1.25, row: 'top' },
  { id: 'hobbies', label: 'hobbies', title: 'Hobbies', image: tri, light: 1.35, row: 'top', paragraphs: [LOREM, LOREM, LOREM] },
  { id: 'about', label: 'about', title: 'About', image: bear, light: 0.8, row: 'bottom', paragraphs: ABOUT },
  { id: 'articles', label: 'articles', title: 'Articles', image: ph, row: 'bottom', paragraphs: [LOREM, LOREM, LOREM] },
  { id: 'life', label: 'life', title: 'Life', image: alpaca, row: 'bottom', paragraphs: LIFE },
];

/** The resume's opening paragraph. */
export const resumeSummary =
  'Lead software engineer at Optum in the Raleigh-Durham area, with nearly ten years there, ' +
  'from intern to lead. Builds full-stack and backend systems in Java, Spring Boot, ' +
  'TypeScript, React and Node, on Azure with Kubernetes, Terraform and Kafka. Outside work, ' +
  'designed, built and launched two products end to end: noroom, an end-to-end encrypted ' +
  'chat app for iOS and the web, and FCSpot, a soccer club app with an AI assistant.';

/** Work history, from LinkedIn. Newest first. */
export const experience = [
  {
    company: 'Optum',
    roles: [
      { title: 'Lead Software Engineer', dates: 'Mar 2023 – present', place: 'Raleigh-Durham, NC' },
      { title: 'Senior Software Engineer', dates: 'Nov 2020 – Mar 2023', place: 'Raleigh, NC' },
      { title: 'Software Developer', dates: 'Jun 2017 – Nov 2020', place: 'Raleigh-Durham, NC' },
      { title: 'Software Engineer Intern', dates: 'May – Jul 2016', place: 'Greenville, SC' },
    ],
  },
];

/** Skills from LinkedIn, grouped. */
export const skills = [
  { group: 'Languages', items: ['Java', 'TypeScript', 'JavaScript'] },
  { group: 'Frameworks', items: ['Spring Boot', 'Spring Framework', 'React', 'React Native', 'Node.js'] },
  { group: 'Architecture', items: ['Microservices', 'REST APIs', 'Event-driven systems', 'Systems design'] },
  {
    group: 'Cloud and data',
    items: ['Microsoft Azure', 'Kubernetes', 'OpenShift', 'Terraform', 'Apache Kafka', 'MongoDB', 'Serverless', 'CI/CD'],
  },
  { group: 'AI tools', items: ['Claude Code (AI-assisted development)'] },
];

export const education = [
  {
    school: 'University of South Carolina Beaufort',
    field: 'Computational Science (Engineering), with honors',
    dates: '2014 – 2017',
  },
];

export const socials = [
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/jesuspunlay' },
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/jesuspunlay' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/jesus-punlay-068098110' },
  { name: 'X', icon: 'x', href: 'https://x.com/jesuspunlay' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/channel/jesuspunlay6957' },
  { name: 'GitHub', icon: 'github', href: 'https://github.com/jpunlay' },
];
