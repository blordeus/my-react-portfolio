// Every project on the site, in display order.
//
// To add one:
//   1. Copy a block below and give it a new id (lowercase, with dashes).
//   2. Run: yarn screenshots
//      That saves the thumbnail as public/projects/<id>.webp.
//   The card finds its thumbnail from the id, so there is no image link to paste.
//
// Fields:
//   id        required, also the thumbnail's file name
//   title     required
//   category  required, one of the ids in "categories"
//   stack     required, list of tools
//   summary   optional, one sentence about the result
//   liveUrl   optional, leave it out and the card has no "View live" link
//   sourceUrl optional, leave it out and the card has no "Source code" link
//   noImage   optional, set to true to show the title instead of a thumbnail

export const categories = [
  { id: 'all', label: 'All projects' },
  { id: 'web-apps', label: 'Web applications' },
  { id: 'client-sites', label: 'Client websites' },
  { id: 'landing-pages', label: 'Landing pages' },
];

export const projects = [
  {
    id: 'photosnap',
    title: 'Photosnap: Multi-Page Website',
    category: 'landing-pages',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://photosnap-multipage-website-swart.vercel.app',
    sourceUrl: 'https://github.com/blordeus/photosnap-multipage-website',
  },
  {
    id: 'link-sharing-app',
    title: 'Link Sharing App',
    category: 'web-apps',
    stack: ['Next.js', 'Supabase', 'Full Stack'],
    summary: 'Full-stack app with user authentication, file uploads, and drag-and-drop UI',
    liveUrl: 'https://linksharing-app-five.vercel.app',
    sourceUrl: 'https://github.com/blordeus/linksharing-app',
  },
  {
    id: 'kanban-task-management',
    title: 'Kanban Task Management',
    category: 'web-apps',
    stack: ['React', 'Next.js', 'Drag & Drop'],
    liveUrl: 'https://kanban-task-management-psi.vercel.app/',
    sourceUrl: 'https://github.com/blordeus/kanban-task-management',
  },
  {
    id: 'personal-blog',
    title: 'Personal Blog',
    category: 'web-apps',
    stack: ['React', 'Next.js', 'MDX'],
    liveUrl: 'https://personal-blog-three-sandy.vercel.app/',
    sourceUrl: 'https://github.com/blordeus/personal-blog',
  },
  {
    id: 'product-feedback-app',
    title: 'Product Feedback App',
    category: 'web-apps',
    stack: ['React', 'Next.js', 'Full Stack'],
    liveUrl: 'https://product-feedback-app-drab-three.vercel.app/',
    sourceUrl: 'https://github.com/blordeus/product-feedback-app',
  },
  {
    id: 'healthy-recipe-finder',
    title: 'Healthy Recipe Finder',
    category: 'web-apps',
    stack: ['React', 'Next.js', 'Recipe API'],
    liveUrl: 'https://healthy-recipe-finder-delta.vercel.app/',
    sourceUrl: 'https://github.com/blordeus/healthy-recipe-finder',
  },
  {
    id: 'bookmark-manager',
    title: 'Bookmark Manager',
    category: 'web-apps',
    stack: ['React', 'Next.js', 'Local Storage'],
    liveUrl: 'https://bookmark-manager-cyan.vercel.app/',
    sourceUrl: 'https://github.com/blordeus/bookmark-manager',
  },
  {
    id: 'shortly',
    title: 'Shortly: URL Shortener',
    category: 'web-apps',
    stack: ['React', 'Next.js', 'API Integration'],
    liveUrl: 'https://shortly-peach.vercel.app/',
    sourceUrl: 'https://github.com/blordeus/shortly',
  },
  {
    id: 'myteam',
    title: 'myteam: Multi-Page Website',
    category: 'web-apps',
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    liveUrl: 'https://myteam-multipage-website-kappa.vercel.app/',
    sourceUrl: 'https://github.com/blordeus/myteam-multipage-website',
  },
  {
    id: 'soul-system-streaming',
    title: 'Soul System Streaming',
    category: 'web-apps',
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    liveUrl: 'https://soul-system-streaming.vercel.app/',
    sourceUrl: 'https://github.com/blordeus/soul-system-streaming',
  },
  {
    id: 'character-counter',
    title: 'Character Counter App',
    category: 'web-apps',
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    liveUrl: 'https://blordeus.github.io/character-counter-app/',
    sourceUrl: 'https://github.com/blordeus/character-counter-app',
  },
  {
    id: 'ecommerce-product-page',
    title: 'E-commerce Product Page',
    category: 'web-apps',
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    liveUrl: 'https://blordeus.github.io/ecommerce-product-page/',
    sourceUrl: 'https://github.com/blordeus/ecommerce-product-page',
  },
  {
    id: 'project-tracking',
    title: 'Project Tracking Landing Page',
    category: 'landing-pages',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://blordeus.github.io/project-tracking-intro-component/',
    sourceUrl: 'https://github.com/blordeus/project-tracking-intro-component',
  },
  {
    id: 'creative-agency',
    title: 'Creative Branding Landing Page',
    category: 'landing-pages',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://blordeus.github.io/creative-agency-site/',
    sourceUrl: 'https://github.com/blordeus/creative-agency-site',
  },
  {
    id: 'fylo',
    title: 'Fylo Landing Page',
    category: 'landing-pages',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://blordeus.github.io/fylo-dark-theme-landing-page/',
    sourceUrl: 'https://github.com/blordeus/fylo-dark-theme-landing-page',
  },
  {
    id: 'huddle',
    title: 'Huddle Landing Page',
    category: 'landing-pages',
    stack: ['HTML', 'CSS'],
    liveUrl: 'https://blordeus.github.io/huddle-landing-page/',
    sourceUrl: 'https://github.com/blordeus/huddle-landing-page',
  },
  {
    id: 'broward-house',
    title: 'Broward House',
    category: 'client-sites',
    stack: ['WordPress'],
    summary: 'Redesigned website achieving 85% performance score (industry avg: 70%)',
    liveUrl: 'https://www.browardhouse.org/',
  },
  {
    id: 'cedar',
    title: 'CEDAR',
    category: 'client-sites',
    stack: ['Wix'],
    summary: 'Led web redesign that improved user experience and site navigation',
    // learnwithcedar.com redirected to a gambling site on 2027-01-01, so there is no liveUrl.
    noImage: true,
  },
  {
    id: 'brookins-goldens',
    title: 'Brookins Goldens',
    category: 'client-sites',
    stack: ['Squarespace'],
    summary: 'Improved site speed by 40%, increasing client inquiries',
    liveUrl: 'https://brookinsgoldens.com/',
  },
  {
    id: 'riverside-church',
    title: 'Riverside Church',
    category: 'client-sites',
    stack: ['WordPress'],
    summary: 'Managed website updates and created social content, growing online community',
    liveUrl: 'https://954church.com/',
  },
  {
    id: 'to-do-app',
    title: 'To-Do App',
    category: 'web-apps',
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    liveUrl: 'https://blordeus.github.io/to-do-app/',
    sourceUrl: 'https://github.com/blordeus/to-do-app',
  },
  {
    id: 'password-generator',
    title: 'Password Generator',
    category: 'web-apps',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://blordeus.github.io/password-generator-app/',
    sourceUrl: 'https://github.com/blordeus/password-generator-app',
  },
  {
    id: 'newsletter-sign-up',
    title: 'Newsletter Sign-Up Form',
    category: 'web-apps',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://blordeus.github.io/newsletter-sign-up-with-success-message-main/',
    sourceUrl: 'https://github.com/blordeus/newsletter-sign-up-with-success-message-main',
  },
  {
    id: 'ping-coming-soon',
    title: 'Ping Coming Soon Page',
    category: 'landing-pages',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://blordeus.github.io/ping-coming-soon-page-master/',
    sourceUrl: 'https://github.com/blordeus/ping-coming-soon-page-master',
  },
  {
    id: 'notifications-page',
    title: 'Notifications Page',
    category: 'web-apps',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://blordeus.github.io/notifications-page-main/',
    sourceUrl: 'https://github.com/blordeus/notifications-page-main',
  },
  {
    id: 'expenses-chart',
    title: 'Expenses Chart',
    category: 'web-apps',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://blordeus.github.io/expenses-chart-component-main/',
    sourceUrl: 'https://github.com/blordeus/expenses-chart-component-main',
  },
];
