import { ButtonLink } from '@/components/Button';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PATHS } from '@/config/site';

export function NotFoundPage() {
  return (
    <Layout title="Page introuvable, MAYNADIER Patrimoine" description="Cette page n’existe pas.">
      <PageHeader
        title="Cette page n’existe pas"
        intro="L’adresse a peut-être changé."
        actions={
          <ButtonLink to={PATHS.home} className="mt-7.5">
            Revenir à l’accueil
          </ButtonLink>
        }
      />
    </Layout>
  );
}
