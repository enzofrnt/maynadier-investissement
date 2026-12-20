import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { InlineLink } from '@/components/TextLink';

const headingClass = 'mt-11 mb-3 text-[30px]';

export function LegalPage() {
  return (
    <Layout
      title="Mentions légales et données personnelles, MAYNADIER Patrimoine"
      description="Éditeur, hébergeur, statuts réglementés et protection des données du site MAYNADIER Patrimoine."
    >
      <PageHeader title="Mentions légales et données personnelles" />
      <main className="mx-auto w-[calc(100%-28px)] max-w-190 pt-18 pb-16 md:w-[calc(100%-96px)] md:pb-15 [&_p+p]:mt-3.5">
        <h2 className={headingClass}>Éditeur du site</h2>
        <p>
          Théo Maynadier, entrepreneur individuel (EI), 7 impasse des Horticulteurs, 31200 Toulouse.
          SIREN : 909 071 185, RSAC de Toulouse. TVA intracommunautaire : FR76909071185. Téléphone :
          06 75 89 26 91. Adresse électronique : theo@maynadier.fr. Directeur de la publication :
          Théo Maynadier. Les statuts réglementés et les numéros d’inscription figurent en bas de
          chaque page.
        </p>
        <h2 className={headingClass}>Hébergeur</h2>
        <p>[à compléter une fois l’hébergeur choisi : nom, adresse et téléphone]</p>
        <h2 className={headingClass}>Réclamation et médiation</h2>
        <p>
          Pour toute réclamation, écrivez d’abord au cabinet. [à compléter : délais de réponse et
          coordonnées des médiateurs compétents]
        </p>
        <h2 className={headingClass}>Vos données</h2>
        <p>
          Ce site ne mesure pas votre visite et ne dépose pas de cookie lui-même. Les publications
          LinkedIn ne se chargent qu’avec votre accord : LinkedIn peut alors déposer ses propres
          cookies. Votre navigateur garde ce choix, et vous pouvez le retirer sur la page « À la
          page ». Les chiffres saisis dans les simulateurs restent dans votre navigateur.
        </p>
        <p>
          Certaines images et la police des titres viennent de sites extérieurs : Google Fonts,
          Unsplash et Finzzle groupe. Votre navigateur leur transmet votre adresse IP au moment de
          l’affichage. Les vidéos YouTube ne se chargent que si vous cliquez. La prise de
          rendez-vous se fait sur Calendly, selon ses propres règles.
        </p>
        <p>
          Vous pouvez demander à voir, corriger ou supprimer les données que le cabinet détient sur
          vous en écrivant à theo@maynadier.fr. Vous pouvez aussi saisir la CNIL, sur{' '}
          <InlineLink to="https://www.cnil.fr">cnil.fr</InlineLink>.
        </p>
        <h2 className={headingClass}>Contenus</h2>
        <p>
          Les informations de ce site sont générales. Elles ne sont ni un conseil personnalisé ni
          une offre. Investir comporte des risques, dont celui de perdre tout ou partie de la somme
          placée. Les performances passées ne préjugent pas des performances futures.
        </p>
        <p>
          Les avis cités viennent de Google. Ils ont été publiés en juin 2023 et sont choisis parmi
          dix avis. Un extrait est signalé comme tel. [à compléter : crédits photographiques]
        </p>
      </main>
    </Layout>
  );
}
