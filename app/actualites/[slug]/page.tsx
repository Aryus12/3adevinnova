import { notFound } from 'next/navigation';
import Image from 'next/image';
import { db } from '@/lib/db';
import { Eyebrow, CTA } from '@/components/Blocks';

export const dynamic = 'force-dynamic';

interface News {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  cover_url?: string;
  published_at?: string;
  is_published?: boolean;
  created_at?: string;
}

export default async function NewsDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let x: News | undefined;
  try {
    x = (await db.query('SELECT * FROM news WHERE slug=$1 AND is_published=true', [slug])).rows[0];
  } catch {}
  if (!x) notFound();

  return (
    <>
      <article>
        <header className="pagehero">
          <div className="wrap">
            <Eyebrow>ACTUALITÉ 3ADEV</Eyebrow>
            <h1>{x.title}</h1>
            <p>{x.excerpt}</p>
            <small>{x.published_at ? new Date(x.published_at).toLocaleDateString('fr-FR') : ''}</small>
          </div>
        </header>
        {x.cover_url && (
          <div className="wrap" style={{ marginTop: 40 }}>
            <Image
              src={x.cover_url}
              alt={x.title || 'Actualité'}
              width={1200}
              height={480}
              style={{ width: '100%', height: 'auto', maxHeight: 480, objectFit: 'cover' }}
              loading="lazy"
            />
          </div>
        )}
        <div className="wrap" style={{ maxWidth: 800, padding: '60px 24px', lineHeight: 1.9, whiteSpace: 'pre-wrap' }}>
          {x.content}
        </div>
      </article>
      <CTA />
    </>
  );
}
