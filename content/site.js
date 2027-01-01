// All the wording on the site, except projects (see projects.js).

export const site = {
  name: 'Bryan Lordeus',
  role: 'Digital marketer and front-end developer',
  url: 'https://www.bryanlordeus.com',
  email: 'imaginedbybryan@gmail.com',
  // Shown in Google results and link previews.
  description:
    'Digital marketer and front-end developer in South Florida. I build the campaigns and the sites that run them.',
};

// href "#work" jumps to the section with id="work".
export const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  headline: 'I build the campaigns and the sites that run them.',
  intro:
    "I'm Bryan Lordeus, a digital marketer and front-end developer helping businesses communicate their stories.",
  availability: 'Open to freelance work and full-time roles.',
};

export const work = {
  title: 'Web development',
};

export const creativeWork = {
  title: 'Marketing and social media',
  text: 'Social campaigns, brand systems, and design work. The full creative portfolio is on Behance.',
  linkLabel: 'View on Behance',
  href: 'https://www.behance.net/bryanlordeus',
};

export const about = {
  title: 'I turn stories into digital experiences.',
  paragraphs: [
    'As a developer with marketing experience, I provide the content, strategy, and technical foundation necessary for brands to grow. I plan campaigns and build the sites that run them.',
    "Over the past 8 years, I've helped churches, coaches, and small businesses grow their online presence through strategic content, social media management, and custom websites.",
    'Open to freelance projects and full-time marketing or digital asset management roles.',
    'Based in South Florida. Open to remote opportunities.',
  ],
};

export const services = {
  title: 'What I do',
  items: [
    {
      title: 'Web development',
      text: 'React and Next.js sites that load fast and hold up on mobile; translating designs into fast, responsive web experiences.',
      tools: ['React', 'Next.js', 'Tailwind'],
    },
    {
      title: 'UI/UX design',
      text: 'Transforming wireframes in Figma to interfaces that turn visitors into customers.',
      tools: ['Figma', 'Prototyping', 'Design systems'],
    },
    {
      title: 'Digital marketing',
      text: 'Social calendars, email sequences, and campaign strategy for businesses in need of strategy and results.',
      tools: ['Social media', 'Branding', 'Strategy'],
    },
  ],
};

export const contact = {
  title: "Let's talk.",
  text: 'Freelance work, full-time roles, or a question about something I built. I respond within a day.',
};

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/blordeus' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bryanlordeus/' },
  { label: 'Instagram', href: 'https://instagram.com/imaginedbybryan' },
  { label: 'Twitter', href: 'https://twitter.com/bryancreates' },
  { label: 'Carrd', href: 'https://bryanlordeus.carrd.co/' },
];
