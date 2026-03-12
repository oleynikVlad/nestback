export const XP_REWARDS: Record<string, number> = {
  read_post: 10,
  like_post: 5,
  like_idea: 3,
  daily_visit: 15,
};

export const LEVEL_THRESHOLDS: {
  level: number;
  minXp: number;
  title: string;
}[] = [
  { level: 1, minXp: 0, title: 'Newcomer' },
  { level: 2, minXp: 100, title: 'Reader' },
  { level: 3, minXp: 300, title: 'Explorer' },
  { level: 4, minXp: 600, title: 'Contributor' },
  { level: 5, minXp: 1000, title: 'Enthusiast' },
  { level: 6, minXp: 1500, title: 'Expert' },
  { level: 7, minXp: 2500, title: 'Master' },
  { level: 8, minXp: 4000, title: 'Legend' },
  { level: 9, minXp: 6000, title: 'Guru' },
  { level: 10, minXp: 10000, title: 'Sage' },
];

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (stats: BadgeStats) => boolean;
}

export interface BadgeStats {
  articlesRead: number;
  likesGiven: number;
  streak: number;
  postsCreated: number;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-read',
    name: 'First Read',
    description: 'Read 1 article',
    icon: '📖',
    condition: (stats) => stats.articlesRead >= 1,
  },
  {
    id: '5-articles',
    name: 'Bookworm',
    description: 'Read 5 articles',
    icon: '📚',
    condition: (stats) => stats.articlesRead >= 5,
  },
  {
    id: '10-likes',
    name: 'Generous',
    description: 'Give 10 likes',
    icon: '❤️',
    condition: (stats) => stats.likesGiven >= 10,
  },
  {
    id: 'streak-3',
    name: 'On Fire',
    description: '3-day visit streak',
    icon: '🔥',
    condition: (stats) => stats.streak >= 3,
  },
  {
    id: 'streak-7',
    name: 'Dedicated',
    description: '7-day visit streak',
    icon: '⭐',
    condition: (stats) => stats.streak >= 7,
  },
  {
    id: 'first-post',
    name: 'Author',
    description: 'Create 1 post',
    icon: '✍️',
    condition: (stats) => stats.postsCreated >= 1,
  },
];
