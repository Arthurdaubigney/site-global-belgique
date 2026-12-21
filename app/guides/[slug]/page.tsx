import { notFound } from 'next/navigation';
import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { GUIDES, guideBySlug } from '@/lib/guides';
import { articleSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return pageMetadata({ title: g.metaTitle, description: g.description, path: `/guides/${g.slug}/` });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}/`;
  return (
    <>
      <PageHero
        title={g.title}
        lede={g.lede}
        crumbs={[{ name: 'Guides', path: '/guides/' }, { name: g.title, path }]}
        cta={false}
      />
      <article className="section">
        <div className="wrap article">
          {g.sections.map((s) => (
            <section key={s.h}>
              <h2 className="h3">{s.h}</h2>
              <div className="prose">
                {s.p.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              {s.list && (
                <ul className="checks">
                  {s.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <ul className="chips chips--links" aria-label="À lire aussi">
            {g.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{r.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
      <CtaBand />
      <JsonLd data={articleSchema({ title: g.title, description: g.description, path, date: g.date })} />
    </>
  );
}
