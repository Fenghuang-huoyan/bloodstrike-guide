export const siteConfig = {
  siteName: 'Blood Strike Guide',
  domain: 'bloodstrike.wiki',
  url: 'https://bloodstrike.wiki',
  gameTitle: 'Blood Strike',
  steamAppId: 3199170,
  steamUrl: 'https://store.steampowered.com/app/3199170/Blood_Strike/',
  supportEmail: 'bloodstrike@global.netease.com',
  social: [
    { href: 'https://www.blood-strike.com/', label: 'Official site' },
    { href: 'https://www.blood-strike.com/news/', label: 'Official news' },
    { href: 'https://discord.gg/bloodstrike', label: 'Discord' },
  ],
  developer: 'NetEase Games',
  publisher: 'NetEase Games',
  tagline: 'Unofficial English fan guide for the free hero-shooter: codes, Strikers, weapons, and modes.',
  locale: 'en',
  themeColor: '#0b0e10',
  contentRoot: 'bloodstrike',
  homeTitle: 'Blood Strike Tactical Workbench — Tokyo Ghoul Collab, 520g Pass Calc & Strikers',
  homeDescription:
    'Blood Strike tactical workbench (Dec 2026): interactive 520 Gold Strike Pass refund calculator, Tokyo Ghoul Collab Valor I & II schedule, 10+ patch-verified Striker kits, and SCAR Lv.100 builds.',
  analytics: {
    gaId: 'G-YZ05QF1DFN',
  },
  art: {
    hero: '/images/official/steam/library-hero.jpg',
    heroAlt:
      'Official Steam library hero for Blood Strike: the BLOOD STRIKE logo over a squad of armed operators in red and black tactical gear',
    header: '/images/official/steam/header.jpg',
    headerAlt:
      'Official Steam header for Blood Strike: the white and red BLOOD STRIKE logo over a dark squad of operators',
    ogImage: '/images/official/steam/library-hero.jpg',
  },
  ads: {
    network: 'adsterra' as const,
    format: 'native-banner' as const,
  },
  disclaimer:
    'bloodstrike.wiki is an unofficial fan-made guide for Blood Strike. It is not affiliated with, endorsed by, or sponsored by NetEase Games, Valve, or Steam. All game content, names, artwork, and trademarks belong to their respective owners. Redeem codes expire and change without notice — verify in-game. This site does not process top-ups or account recovery. Not responsible for bans, expired codes, or purchase decisions. The support address in the footer is NetEase’s contact from the Steam store page. Mail sent there does not reach the people who edit this wiki.',
  nav: [
    { href: '/tokyo-ghoul-collab', label: 'Tokyo Ghoul' },
    { href: '/codes', label: 'Rewards & Codes' },
    { href: '/best-loadouts', label: 'Best Loadouts' },
    { href: '/best-settings', label: 'Best Settings' },
    { href: '/top-up', label: 'Top-Up' },
    { href: '/weapons', label: 'Weapons' },
  ],
  moreNav: [
    { href: '/best-smg', label: 'Best SMG Builds' },
    { href: '/strike-pass', label: '520g Strike Pass' },
    { href: '/strikers', label: 'Strikers' },
    { href: '/modes', label: 'Modes' },
    { href: '/beginner-guide', label: 'Beginner Guide' },
    { href: '/faq', label: 'FAQ' },
    { href: '/about', label: 'About' },
    { href: '/privacy', label: 'Privacy' },
  ],
  footerNav: [
    { href: '/tokyo-ghoul-collab', label: 'Tokyo Ghoul Collab' },
    { href: '/strike-pass', label: '520g Strike Pass' },
    { href: '/best-loadouts', label: 'Best Loadouts' },
    { href: '/best-smg', label: 'Best SMG Builds' },
    { href: '/best-settings', label: 'Best PC & Mobile Settings' },
    { href: '/codes', label: 'Rewards & Codes' },
    { href: '/top-up', label: 'Gold Top-Up' },
    { href: '/strikers', label: 'Strikers' },
    { href: '/weapons', label: 'Weapons' },
    { href: '/beginner-guide', label: 'Beginner guide' },
    { href: '/modes', label: 'Modes' },
    { href: '/faq', label: 'FAQ' },
    { href: '/about', label: 'About' },
    { href: '/privacy', label: 'Privacy' },
  ],
  version: {
    label: 'Updated 15 Dec 2026',
    detail:
      'Verified against Steam AppID 3199170 store data, Dec 15 2026 Version Update (Blood Tide Endless Mode + TPP Switch), Tokyo Ghoul Collab (Dec 4–31), and Crimson Crystal Night Strike Pass (Dec 15–Jan 14).',
  },
  databases: [
    {
      href: 'https://store.steampowered.com/app/3199170/Blood_Strike/',
      label: 'Steam store page',
    },
    {
      href: 'https://www.blood-strike.com/',
      label: 'Official Blood Strike site',
    },
    {
      href: 'https://www.blood-strike.com/news/',
      label: 'Official news',
    },
  ],
} as const;

export type NavItem = { href: string; label: string };
