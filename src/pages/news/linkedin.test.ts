import { describe, expect, it } from 'vitest';

import { buildFeed, parsePost } from './linkedin';
import { PREVIEW_POST, PREVIEW_SHARE } from './posts';

describe('parsePost', () => {
  it('retrouve le numéro dans un lien copié depuis LinkedIn', () => {
    expect(parsePost('post', PREVIEW_POST)?.embedUrl).toBe(
      'https://www.linkedin.com/embed/feed/update/urn:li:activity:7042158242784841728',
    );
  });

  it('accepte les adresses de type ugcPost', () => {
    const link = 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7042158242784841728/';
    expect(parsePost('post', link)?.embedUrl).toContain('urn:li:ugcPost:7042158242784841728');
  });

  it('refuse un lien sans numéro', () => {
    expect(parsePost('post', 'https://www.linkedin.com/in/quelquun/')).toBeNull();
  });
});

describe('buildFeed', () => {
  it('place le post le plus récent en premier et écarte les liens inconnus', () => {
    const feed = buildFeed([PREVIEW_POST, 'inconnu'], [PREVIEW_SHARE]);
    expect(feed.map((post) => post.kind)).toEqual(['share', 'post']);
  });
});
