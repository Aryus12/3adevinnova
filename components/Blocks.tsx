
import Link from 'next/link';

export function Eyebrow({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="eyebrow">
      <i />
      {children}
    </div>
  );
}

export function PageHero({
  tag,
  title,
  lead,
}: {
  tag: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="pagehero">
      <div className="wrap">
        <Eyebrow>{tag}</Eyebrow>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta wrap">
      <div>
        <Eyebrow>ET SI ON CONSTRUISAIT ENSEMBLE ?</Eyebrow>
        <h2>
          Votre prochaine grande idée
          <br />
          <em>commence ici.</em>
        </h2>
        <p>
          Parlons de vos enjeux et imaginons la solution qui fera la différence.
        </p>
      </div>

      <Link className="button light" href="/contact">
        Démarrer une conversation ↗
      </Link>
    </section>
  );
}

export function Card({
  item,
  kind,
}: {
  item: any;
  kind: string;
}) {
  const projectUrl = item.project_url?.trim();

  // Déterminer la destination du bouton
  const href =
    kind === 'Réalisation'
      ? projectUrl || `/realisations/${item.slug}`
      : kind === 'Actualité'
        ? `/actualites/${item.slug}`
        : undefined;

  // Vérifier que l'URL externe est valide
  const isExternal =
    kind === 'Réalisation' &&
    typeof projectUrl === 'string' &&
    /^https?:\/\//i.test(projectUrl);

  return (
    <article className="contentcard">

      {/* Image du projet */}
      {item.image_url || item.cover_url ? (
        <div
          className="cardimage"
          style={{
            backgroundImage: `url(${item.image_url || item.cover_url})`,
          }}
        />
      ) : (
        <div className="cardvisual">
          <span>3A</span>
          <b>{kind}</b>
        </div>
      )}

      <div className="cardbody">

        {/* Informations */}
        <div className="cardmeta">
          {item.category || item.department || kind}

          <span>
            {item.published_at
              ? new Date(item.published_at).toLocaleDateString('fr-FR')
              : ''}
          </span>
        </div>

        {/* Titre */}
        <h3>
          {href ? (
            isExternal ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.title || item.name}
              </a>
            ) : (
              <Link href={href}>
                {item.title || item.name}
              </Link>
            )
          ) : (
            item.title || item.name
          )}
        </h3>

        {/* Description */}
        <p>
          {item.summary ||
            item.excerpt ||
            item.quote ||
            item.description}
        </p>

        {/* Bouton Découvrir */}
        {href &&
          (isExternal ? (
            <a
              className="underlink"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Découvrir ↗
            </a>
          ) : (
            <Link className="underlink" href={href}>
              Découvrir ↗
            </Link>
          ))}

      </div>
    </article>
  );
}
