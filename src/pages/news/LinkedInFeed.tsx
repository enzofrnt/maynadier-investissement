import { useState } from 'react';

import { Block } from '@/components/Block';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { RadioPills, type RadioOption } from '@/components/RadioPills';

import type { LinkedInPost, PostKind } from './linkedin';
import { useLinkedInConsent } from './useLinkedInConsent';

type Filter = 'all' | PostKind;

const FILTERS: RadioOption<Filter>[] = [
  { value: 'all', label: 'Tout' },
  { value: 'post', label: 'Mes publications' },
  { value: 'share', label: 'Mes partages' },
];

interface LinkedInFeedProps {
  posts: LinkedInPost[];
  automaticFeedUrl: string | null;
}

export function LinkedInFeed({ posts, automaticFeedUrl }: LinkedInFeedProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [accepted, setAccepted] = useLinkedInConsent();
  const hasBothKinds = new Set(posts.map((post) => post.kind)).size > 1;

  return (
    <Container>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-grand">Les dernières publications</h2>
        {hasBothKinds && !automaticFeedUrl && (
          <div role="radiogroup" aria-label="Filtrer les publications">
            <RadioPills name="filtre" options={FILTERS} value={filter} onChange={setFilter} />
          </div>
        )}
      </div>

      {accepted ? (
        <>
          {automaticFeedUrl ? (
            <iframe
              src={automaticFeedUrl}
              title="Publications LinkedIn de Théo Maynadier"
              loading="lazy"
              className="h-275 w-full rounded-carte"
            />
          ) : (
            <div className="grid items-start justify-items-center gap-6 md:grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))]">
              {posts
                .filter((post) => filter === 'all' || post.kind === filter)
                .map((post) => (
                  <iframe
                    key={post.id}
                    src={post.embedUrl}
                    title={post.kind === 'post' ? 'Publication LinkedIn' : 'Partage LinkedIn'}
                    loading="lazy"
                    allowFullScreen
                    className="h-170 w-full max-w-140 rounded-carte bg-gris"
                  />
                ))}
            </div>
          )}
          <button
            type="button"
            className="mt-1.75 inline-flex min-h-11 items-center text-[14px] font-bold underline decoration-2 underline-offset-[6px] hover:decoration-cuivre"
            onClick={() => {
              setAccepted(false);
            }}
          >
            Ne plus charger LinkedIn
          </button>
        </>
      ) : (
        <Block
          as="div"
          className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 px-5 py-7 md:px-12 md:py-11"
        >
          <p className="max-w-[48ch] text-[18px]">
            Les publications s’affichent depuis LinkedIn, qui peut alors déposer des cookies et voir
            votre visite.
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              setAccepted(true);
            }}
          >
            Afficher les publications
          </Button>
        </Block>
      )}
    </Container>
  );
}
