import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { Eyebrow, CTA } from '@/components/Blocks';

export const dynamic = 'force-dynamic';

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let x: any;

  try {
    x = (
      await db.query(
        'SELECT * FROM projects WHERE slug = $1 AND is_published = true',
        [slug]
      )
    ).rows[0];
  } catch (error) {
    console.error('Erreur lors du chargement du projet :', error);
  }

  if (!x) {
    notFound();
  }

  const projectUrl = x.project_url?.trim();

  return (
    <>
      <article>
        <header className="pagehero">
          <div className="wrap">
            <Eyebrow>{x.category || 'RÉALISATION'}</Eyebrow>

            <h1>{x.title}</h1>

            <p>{x.summary}</p>
          </div>
        </header>

        {x.image_url && (
          <div className="wrap" style={{ marginTop: 40 }}>
            <img
              src={x.image_url}
              alt={x.title}
              style={{
                width: '100%',
                maxHeight: 520,
                objectFit: 'cover',
              }}
            />
          </div>
        )}

        <div
          className="wrap"
          style={{
            maxWidth: 800,
            padding: '60px 24px',
            lineHeight: 1.9,
            whiteSpace: 'pre-wrap',
          }}
        >
          {x.description}

          <p>
            <b>Technologies :</b> {x.technologies}
          </p>

          {projectUrl && (
            <p>
              <a
                className="button"
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Découvrir le projet ↗
              </a>
            </p>
          )}
        </div>
      </article>

      <CTA />
    </>
  );
}