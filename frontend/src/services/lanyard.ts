import { STATIC_PROFILE } from '../config/profile';
import type {
  ActivityAssets,
  ActivityItem,
  ActivityResponse,
  PresenceStatus,
  ProfileBadge,
  ProfileData,
} from '../types/bio';

const DISCORD_CDN = 'https://cdn.discordapp.com';
const DISCORD_API = 'https://discord.com/api/v10';
export const LANYARD_REST_URL = `https://api.lanyard.rest/v1/users/${STATIC_PROFILE.discordUserId}`;
export const LANYARD_WS_URL = 'wss://api.lanyard.rest/socket';

const ACTIVITY_TYPE_LABELS: Record<number, string> = {
  0: 'Играет в',
  1: 'Стримит',
  2: 'Слушает',
  3: 'Смотрит',
  4: 'Статус',
  5: 'Соревнуется в',
};

const VALID_STATUSES = new Set<PresenceStatus>(['online', 'idle', 'dnd', 'offline']);

const DISCORD_PUBLIC_FLAGS: Array<[number, string, string, string, string, string]> = [
  [1 << 0, 'discord-staff', 'Сотрудник Discord', 'Официальный сотрудник Discord', 'staff', './assets/badges/discord-staff.svg'],
  [1 << 1, 'discord-partner', 'Партнёр Discord', 'Владелец партнёрского сервера', 'crown', './assets/badges/partnered-server-owner.svg'],
  [1 << 2, 'hypesquad-events', 'HypeSquad Events', 'Участник событий HypeSquad', 'star', './assets/badges/hypesquad-events.svg'],
  [1 << 3, 'bug-hunter-1', 'Охотник за багами', 'Discord Bug Hunter 1 уровня', 'moth', './assets/badges/bug-hunter-level-1.svg'],
  [1 << 6, 'hypesquad-bravery', 'HypeSquad Bravery', 'Дом HypeSquad Bravery', 'crest', './assets/badges/hypesquad-bravery.svg'],
  [1 << 7, 'hypesquad-brilliance', 'HypeSquad Brilliance', 'Дом HypeSquad Brilliance', 'crest', './assets/badges/hypesquad-brilliance.svg'],
  [1 << 8, 'hypesquad-balance', 'HypeSquad Balance', 'Дом HypeSquad Balance', 'crest', './assets/badges/hypesquad-balance.svg'],
  [1 << 9, 'early-supporter', 'Ранний сторонник', 'Ранний подписчик Discord', 'rose', './assets/badges/early-supporter.svg'],
  [1 << 14, 'bug-hunter-2', 'Охотник за багами II', 'Discord Bug Hunter 2 уровня', 'moth', './assets/badges/bug-hunter-level-2.svg'],
  [1 << 17, 'verified-dev', 'Разработчик ботов', 'Ранний верифицированный разработчик', 'sigil', './assets/badges/early-verified-bot-developer.svg'],
  [1 << 18, 'certified-mod', 'Выпускник модерации', 'Программа модераторов Discord', 'cross', './assets/badges/moderator-programs-alumni.svg'],
  [1 << 22, 'active-dev', 'Активный разработчик', 'Активный разработчик Discord', 'sigil', './assets/badges/active-developer.svg'],
];

const KNOWN_GAME_ICONS: Record<string, string> = {
  'dota 2': `${DISCORD_CDN}/app-icons/356875988589740042/6b4b3fa4c83555d3008de69d33a60588.png?size=256`,
  roblox: `${DISCORD_CDN}/app-icons/363445589247131668/f2b60e350a2097289b3b0b877495e55f.png?size=256`,
  minecraft: `${DISCORD_CDN}/app-icons/356875570916753438/166fbad351ecdd02d11a3b464748f66b.png?size=256`,
};

const appIconCache = new Map<string, string | null>();

export interface LanyardDiscordUser {
  id: string;
  username: string;
  global_name?: string | null;
  display_name?: string | null;
  avatar?: string | null;
  avatar_decoration_data?: { asset?: string | null } | null;
  public_flags?: number;
}

export interface LanyardRawActivity {
  name?: string;
  type?: number;
  details?: string | null;
  state?: string | null;
  application_id?: string | null;
  emoji?: { name?: string | null; id?: string | null } | null;
  timestamps?: { start?: number | null; end?: number | null } | null;
  assets?: {
    large_image?: string | null;
    large_text?: string | null;
    small_image?: string | null;
    small_text?: string | null;
  } | null;
}

export interface LanyardPayload {
  discord_user?: LanyardDiscordUser;
  discord_status?: string;
  activities?: LanyardRawActivity[];
}

function resolveAssetImage(appId: string | null, imageKey: string | null | undefined): string | null {
  if (!imageKey) return null;
  if (imageKey.startsWith('mp:external/')) {
    const idx = imageKey.indexOf('https/');
    if (idx !== -1) {
      return `https://${imageKey.slice(idx + 'https/'.length)}`;
    }
    return `https://media.discordapp.net/external/${imageKey.slice('mp:external/'.length)}`;
  }
  if (imageKey.startsWith('spotify:')) {
    return `https://i.scdn.co/image/${imageKey.slice('spotify:'.length)}`;
  }
  if (imageKey.startsWith('http://') || imageKey.startsWith('https://')) {
    return imageKey;
  }
  if (appId) {
    return `${DISCORD_CDN}/app-assets/${appId}/${imageKey}.png`;
  }
  return null;
}

async function lookupAppIconById(appId: string): Promise<string | null> {
  if (appIconCache.has(appId)) {
    return appIconCache.get(appId) ?? null;
  }
  try {
    const res = await fetch(`${DISCORD_API}/applications/${appId}/rpc`);
    if (res.ok) {
      const data = (await res.json()) as { icon?: string | null; cover_image?: string | null };
      const hash = data.icon || data.cover_image;
      if (hash) {
        const url = `${DISCORD_CDN}/app-icons/${appId}/${hash}.png?size=256`;
        appIconCache.set(appId, url);
        return url;
      }
    }
  } catch {
  }
  appIconCache.set(appId, null);
  return null;
}

function parseDiscordBadges(user?: LanyardDiscordUser): ProfileBadge[] {
  if (!user) return [];
  const flags = user.public_flags ?? 0;
  const badges: ProfileBadge[] = [];

  DISCORD_PUBLIC_FLAGS.forEach(([bit, id, label, description, icon, icon_url], idx) => {
    if (flags & bit) {
      badges.push({
        id,
        label,
        description,
        icon,
        icon_url,
        size: 'md',
        order: 10 + idx,
        source: 'discord',
      });
    }
  });

  if (user.avatar?.startsWith('a_') || user.avatar_decoration_data?.asset) {
    badges.push({
      id: 'discord-nitro',
      label: 'Discord Nitro',
      description: 'Подписчик Discord Nitro',
      icon: 'nitro',
      icon_url: './assets/badges/discord-nitro.svg',
      size: 'md',
      order: 25,
      source: 'discord',
    });
  }

  return badges.sort((a, b) => a.order - b.order);
}

export function buildProfileFromLanyard(data?: LanyardPayload | null): ProfileData {
  const user = data?.discord_user;
  const avatarUrl =
    user?.id && user?.avatar
      ? `${DISCORD_CDN}/avatars/${user.id}/${user.avatar}.${
          user.avatar.startsWith('a_') ? 'gif' : 'png'
        }?size=512`
      : null;

  const decorationAsset = user?.avatar_decoration_data?.asset;
  const avatarDecorationUrl = decorationAsset
    ? `${DISCORD_CDN}/avatar-decoration-presets/${decorationAsset}.png?size=256`
    : null;

  return {
    user_id: user?.id ?? STATIC_PROFILE.discordUserId,
    username: user?.username ?? STATIC_PROFILE.username,
    global_name:
      STATIC_PROFILE.displayName || user?.global_name || user?.display_name || STATIC_PROFILE.username,
    pronouns: STATIC_PROFILE.pronouns,
    glyphs: STATIC_PROFILE.glyphs,
    tagline: STATIC_PROFILE.tagline,
    bio: STATIC_PROFILE.bio,
    about: STATIC_PROFILE.about,
    location: STATIC_PROFILE.location,
    avatar_url: avatarUrl,
    banner_url: STATIC_PROFILE.bannerUrl,
    background_url: STATIC_PROFILE.backgroundUrl,
    theme: STATIC_PROFILE.theme,
    music: STATIC_PROFILE.music,
    accent_color: null,
    avatar_decoration: STATIC_PROFILE.avatarDecoration,
    avatar_decoration_url: avatarDecorationUrl,
    badges: parseDiscordBadges(user),
    links: STATIC_PROFILE.links,
    decorations: STATIC_PROFILE.decorations,
  };
}

export async function buildActivityFromLanyard(data: LanyardPayload): Promise<ActivityResponse> {
  const rawStatus = (data.discord_status ?? 'offline').toLowerCase() as PresenceStatus;
  const status: PresenceStatus = VALID_STATUSES.has(rawStatus) ? rawStatus : 'offline';

  let customStatus: string | null = null;
  const items: ActivityItem[] = [];

  for (const raw of data.activities ?? []) {
    const actType = Number(raw.type ?? 0);
    if (actType === 4) {
      const parts: string[] = [];
      if (raw.emoji?.name && !raw.emoji?.id) parts.push(raw.emoji.name);
      if (raw.state) parts.push(raw.state);
      const text = parts.join(' ').trim();
      if (text) customStatus = text;
      continue;
    }

    const name = (raw.name ?? '').trim();
    if (!name) continue;

    const appId = raw.application_id ? String(raw.application_id) : null;
    const largeImage = resolveAssetImage(appId, raw.assets?.large_image);
    const smallImage = resolveAssetImage(appId, raw.assets?.small_image);

    let resolvedLarge = largeImage;
    if (!resolvedLarge) {
      if (appId) {
        resolvedLarge = await lookupAppIconById(appId);
      }
      if (!resolvedLarge) {
        resolvedLarge = KNOWN_GAME_ICONS[name.toLowerCase()] ?? null;
      }
    }

    const assets: ActivityAssets | null =
      resolvedLarge || smallImage
        ? {
            large_image: resolvedLarge,
            large_text: raw.assets?.large_text ?? name,
            small_image: smallImage,
            small_text: raw.assets?.small_text ?? null,
          }
        : null;

    items.push({
      name,
      type: actType,
      type_label: ACTIVITY_TYPE_LABELS[actType] ?? 'Active',
      details: raw.details ?? null,
      state: raw.state ?? null,
      application_id: appId,
      timestamps:
        raw.timestamps?.start || raw.timestamps?.end
          ? {
              start: raw.timestamps.start ?? null,
              end: raw.timestamps.end ?? null,
            }
          : null,
      assets,
    });
  }

  return {
    status,
    custom_status: customStatus,
    source: 'lanyard',
    source_available: true,
    source_note: null,
    activities: items,
    updated_at: new Date().toISOString(),
  };
}

export async function fetchLanyardSnapshot(): Promise<LanyardPayload | null> {
  const res = await fetch(LANYARD_REST_URL, { cache: 'no-store' });
  if (!res.ok) return null;
  const json = (await res.json()) as { success?: boolean; data?: LanyardPayload };
  if (!json.success || !json.data) return null;
  return json.data;
}
