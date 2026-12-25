export type ThemeStyle = 'halloween' | 'winter' | 'none';

export interface ProfileLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: string;
  verified: boolean;
  source: 'manual' | 'discord';
}

export interface ProfileBadge {
  id: string;
  label: string;
  description: string;
  icon: string;
  icon_url?: string | null;
  size: 'sm' | 'md' | 'lg';
  order: number;
  source: 'manual' | 'discord';
}

export interface DecorationsConfig {
  enabled: boolean;
  roses: boolean;
  filigree: boolean;
  thorns: boolean;
}

export interface MusicConfig {
  title: string;
  artist: string;
  audio_url: string;
  cover_url: string;
  lrc_url: string | null;
}

export interface AboutSection {
  role: string;
  languages: string | null;
  summary: string;
  extra: string | null;
  availability?: string | null;
  stack: string[];
}

export interface ProfileData {
  user_id: string | null;
  username: string;
  global_name: string;
  pronouns: string | null;
  glyphs: string[];
  tagline: string | null;
  bio: string;
  about?: AboutSection | null;
  location: string | null;
  avatar_url: string | null;
  banner_url: string | null;
  background_url: string | null;
  theme: ThemeStyle;
  music: MusicConfig;
  accent_color: string | null;
  avatar_decoration: string | null;
  avatar_decoration_url: string | null;
  badges: ProfileBadge[];
  links: ProfileLink[];
  decorations: DecorationsConfig;
}

export type PresenceStatus = 'online' | 'idle' | 'dnd' | 'offline' | 'unavailable';

export interface ActivityTimestamps {
  start: number | null;
  end: number | null;
}

export interface ActivityAssets {
  large_image: string | null;
  large_text: string | null;
  small_image: string | null;
  small_text: string | null;
}

export interface ActivityItem {
  name: string;
  type: number;
  type_label: string;
  details: string | null;
  state: string | null;
  application_id: string | null;
  timestamps: ActivityTimestamps | null;
  assets: ActivityAssets | null;
}

export interface ActivityResponse {
  status: PresenceStatus;
  custom_status: string | null;
  source: 'lanyard';
  source_available: boolean;
  source_note: string | null;
  activities: ActivityItem[];
  updated_at: string;
}

export interface LrcLine {
  time: number;
  text: string;
  isBreak: boolean;
}

export interface ParsedLrc {
  title?: string;
  artist?: string;
  album?: string;
  offsetMs: number;
  lines: LrcLine[];
}
