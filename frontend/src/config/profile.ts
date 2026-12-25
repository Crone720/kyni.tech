import type { AboutSection, DecorationsConfig, MusicConfig, ProfileLink, ThemeStyle } from '../types/bio';

export interface StaticProfileConfig {
  discordUserId: string;
  displayName: string;
  username: string;
  pronouns: string | null;
  glyphs: string[];
  tagline: string | null;
  bio: string;
  location: string | null;
  bannerUrl: string | null;
  backgroundUrl: string;
  theme: ThemeStyle;
  avatarDecoration: string | null;
  music: MusicConfig;
  about: AboutSection | null;
  links: ProfileLink[];
  decorations: DecorationsConfig;
}

export const STATIC_PROFILE: StaticProfileConfig = {
  discordUserId: '1071204110398922792',
  displayName: "'temakyni ;;;",
  username: '._.mahira',
  pronouns: null,
  glyphs: [],
  tagline: null,
  bio: '',
  location: null,
  bannerUrl: 'https://i.pinimg.com/736x/ba/bd/46/babd46953b35d53c10ef3dda4799d64c.jpg',
  backgroundUrl: 'https://i.pinimg.com/736x/85/63/1f/85631f2dd801b2e0788c795dbea7d6e1.jpg',
  theme: 'halloween',
  avatarDecoration: 'silver-thorns',
  music: {
    title: 'Nausicaä',
    artist: 'aquakey ft. benjamingotbenz',
    audio_url: './assets/music/nausicaa.mp3',
    cover_url: './assets/music/cover.jpg',
    lrc_url: './assets/music/lyrics.lrc',
  },
  about: {
    role: 'FullStack-Developer',
    languages: 'Python + TypeScript',
    summary:
      'Создаю Discord- и Telegram-ботов, Telegram Mini Apps, парсеры, веб-автоматизации и CI/CD.',
    extra:
      'Настраиваю Nginx, разбираюсь в Linux. Увлекаюсь дизайном и оформлением Discord (Figma).',
    availability: 'Ищу проекты, которым нужно что-либо разработать (за плату).',
    stack: [
      'FastAPI',
      'React 19',
      'Vite',
      'Axios',
      'Tailwind CSS',
      'PostgreSQL',
      'MySQL',
      'Selenium',
      'Playwright',
      'Nginx',
      'Linux',
      'CI/CD',
      'Figma',
    ],
  },
  links: [
    {
      id: 'soundcloud',
      label: 'SoundCloud',
      handle: 'temakyni',
      url: 'https://soundcloud.com/temakyni',
      icon: 'soundcloud',
      verified: false,
      source: 'manual',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'Crone720',
      url: 'https://github.com/Crone720',
      icon: 'github',
      verified: false,
      source: 'manual',
    },
  ],
  decorations: {
    enabled: true,
    roses: true,
    filigree: true,
    thorns: true,
  },
};
