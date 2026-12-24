import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import { articles } from '@/content/articles.js';

const formatDate = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export default function BlogPage() {
  const list = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Helmet>
        <title>Articles : apprendre l'arabe et le Coran - Institut ZIDNII</title>
        <meta name="description" content="Conseils et méthodes pour apprendre l'arabe, le tajwid et le Coran : alphabet arabe, règles de récitation, apprentissage des enfants. Par l'Institut ZIDNII." />
        <link rel="canonical" href="https://zidnii.com/blog/" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Articles - Institut ZIDNII',
          url: 'https://zidnii.com/blog/',
          inLanguage: 'fr',
          publisher: { '@id': 'https://zidnii.com/#organization' },
          blogPost: list.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: `https://zidnii.com/blog/${a.slug}/`, datePublished: a.date })),
        })}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow" lang="fr" dir="ltr">
          <section className="py-16 md:py-20 bg-muted/30">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Articles</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">Conseils et méthodes pour apprendre l'arabe, le tajwid et le Coran, à tout âge.</p>
            </div>
          </section>
          <section className="py-12 md:py-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 grid gap-6 md:grid-cols-2">
              {list.map((a) => (
                <article key={a.slug} className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                  <p className="text-sm text-muted-foreground mb-2">{formatDate(a.date)} · {a.readingMinutes} min de lecture</p>
                  <h2 className="text-xl font-bold mb-3 leading-snug">
                    <Link to={`/blog/${a.slug}/`} className="hover:text-primary transition-colors">{a.title}</Link>
                  </h2>
                  <p className="text-muted-foreground mb-5 flex-grow">{a.description}</p>
                  <Link to={`/blog/${a.slug}/`} className="font-semibold text-primary hover:underline">Lire l'article →</Link>
                </article>
              ))}
            </div>
          </section>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
}
