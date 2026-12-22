import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { CONTACT, pageMetadata } from '@/lib/site';

const PATH = '/merci/';

export const metadata = {
  ...pageMetadata({
    title: 'Demande bien reçue : merci',
    description: 'Nous avons bien reçu votre demande d’estimation. Nous vous répondons dès que possible, merci de ne pas renvoyer le formulaire.',
    path: PATH,
  }),
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <section className="section" aria-labelledby="page-title">
      <div className="wrap">
        <div data-enter style={{ display: 'grid', gap: 'var(--s5)', maxWidth: '44rem' }}>
          <Breadcrumb items={[{ name: 'Merci', path: PATH }]} />
          <h1 id="page-title" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}>
            Merci, <em>nous avons bien reçu</em> votre demande
          </h1>
          <p className="lede">
            Nous l’étudions et nous revenons vers vous dès que possible, par téléphone ou par courriel, à partir des
            coordonnées que vous avez indiquées.
          </p>
          <div className="prose">
            <p>
              <strong>Merci de ne pas envoyer plusieurs demandes pour le même objet.</strong> Un envoi unique suffit :
              les demandes en double risquent de faire classer nos réponses dans vos courriers indésirables.
            </p>
            <p>
              Pensez à vérifier votre dossier « spams » ou « courrier indésirable » dans les prochains jours. Si vous
              avez oublié des photographies, vous pourrez les joindre en répondant à notre message.
            </p>
            {CONTACT.phone && (
              <p>
                Une urgence ? Appelez-nous au{' '}
                <a className="ulink" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>
                .
              </p>
            )}
          </div>
          <p>
            <Link href="/" className="ulink">
              Retour à l’accueil
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
