import { useSearchParams } from 'react-router';

import { ButtonLink } from '@/components/Button';
import { Container } from '@/components/Container';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { Print } from '@/components/Print';
import { CONTACT } from '@/config/site';
import { useHydrated } from '@/lib/useHydrated';

import { buildFeed } from './linkedin';
import { LinkedInFeed } from './LinkedInFeed';
import { AUTOMATIC_FEED_URL, MY_POSTS, MY_SHARES, PREVIEW_POST, PREVIEW_SHARE } from './posts';

export function NewsPage() {
  const [searchParams] = useSearchParams();
  const preview = useHydrated() && searchParams.has('apercu');
  const posts = preview
    ? buildFeed([PREVIEW_POST], [PREVIEW_SHARE])
    : buildFeed(MY_POSTS, MY_SHARES);
  const automaticFeedUrl = preview ? null : AUTOMATIC_FEED_URL;

  return (
    <Layout
      title="À la page, l’actualité du patrimoine, MAYNADIER Patrimoine"
      description="L’actualité du patrimoine lue et expliquée par Théo Maynadier : ses publications et les articles qu’il partage."
    >
      <PageHeader
        title={
          <>
            <span className="mb-[0.14em] block text-[1.75em] leading-[0.95] font-bold tracking-[-0.04em] whitespace-nowrap text-cuivre">
              À la page
            </span>{' '}
            L’actualité du patrimoine, lue pour vous.
          </>
        }
        intro="Une loi, un taux, un nouveau placement : ce qui change, et ce que cela change pour vous."
        actions={
          <ButtonLink to={CONTACT.linkedinPostsUrl} className="mt-7.5">
            Suivre sur LinkedIn
          </ButtonLink>
        }
        aside={
          <Print
            src="/photos/scene.jpg"
            alt="Théo Maynadier sur scène, micro en main"
            caption="Expliquer, en public aussi."
            className="mx-auto mb-8.5 w-[82%] rotate-2 md:mt-10 md:mb-14 md:w-[min(390px,80%)]"
            imageClass="aspect-[1/0.95]"
          />
        }
      />
      <main>
        {posts.length > 0 || automaticFeedUrl ? (
          <LinkedInFeed posts={posts} automaticFeedUrl={automaticFeedUrl} />
        ) : (
          <AboutPosts />
        )}
      </main>
    </Layout>
  );
}

/** Affiché tant qu'aucune publication n'est renseignée dans posts.ts. */
function AboutPosts() {
  return (
    <Container
      spacing="pt-16 pb-8 md:pt-26 md:pb-12"
      className="grid gap-7 md:grid-cols-[1fr_1.2fr] md:gap-16"
    >
      <h2 className="text-grand">Ce que je publie sur LinkedIn</h2>
      <div className="space-y-4.5 text-[18px] *:max-w-[50ch]">
        <p>
          <strong>Mes publications.</strong> Un sujet à la fois, expliqué avec des mots simples,
          limites comprises.
        </p>
        <p>
          <strong>Mes partages.</strong> Des articles et des avis de confrères que j’ai lus, avec ce
          que j’en retiens.
        </p>
        <p>
          <ButtonLink to={CONTACT.linkedinPostsUrl} variant="secondary">
            Lire mes publications
          </ButtonLink>
        </p>
      </div>
    </Container>
  );
}
