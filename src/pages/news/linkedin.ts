export type PostKind = 'post' | 'share';

export interface LinkedInPost {
  kind: PostKind;
  id: string;
  embedUrl: string;
}

const POST_ID = /(activity|share|ugcPost)(?:-|:|%3A)(\d{15,})/i;
const URN_TYPES: Record<string, string> = {
  activity: 'activity',
  share: 'share',
  ugcpost: 'ugcPost',
};

/** Un lien de post contient son type et son numéro. Renvoie null si le lien n'est pas reconnu. */
export function parsePost(kind: PostKind, link: string): LinkedInPost | null {
  const [, type, id] = POST_ID.exec(link) ?? [];
  const urnType = type && URN_TYPES[type.toLowerCase()];
  if (!urnType || !id) return null;
  return {
    kind,
    id,
    embedUrl: `https://www.linkedin.com/embed/feed/update/urn:li:${urnType}:${id}`,
  };
}

/** Les numéros LinkedIn augmentent avec le temps : le plus grand est le plus récent. */
export const newestFirst = (a: LinkedInPost, b: LinkedInPost) =>
  b.id.length - a.id.length || b.id.localeCompare(a.id);

export function buildFeed(posts: readonly string[], shares: readonly string[]) {
  return [
    ...posts.map((link) => parsePost('post', link)),
    ...shares.map((link) => parsePost('share', link)),
  ]
    .filter((post) => post !== null)
    .sort(newestFirst);
}
