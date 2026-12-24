import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams, Navigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import { Button } from '@/components/ui/button';
import { articles, getArticle } from '@/content/articles.js';

const formatDate = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

function Block({ block }) {
  if (block.h2) return <h2 className="text-2xl font-bold mt-10 mb-4">{block.h2}</h2>;
  if (block.p) return <p className="mb-5">{block.p}</p>;
  if (block.ul) return <ul className="list-disc ps-6 mb-5 space-y-2">{block.ul.map((li, i) => <li key={i}>{li}</li>)}</ul>;
  if (block.ol) return <ol className="list-decimal ps-6 mb-5 space-y-2">{block.ol.map((li, i) => <li key={i}>{li}</li>)}</ol>;
  if (block.tip) return <aside className="my-6 rounded-xl border-s-4 border-primary bg-primary/10 p-5"><strong>Conseil : </strong>{block.tip}</aside>;
  return null;
}

export default function ArticlePage() {
  const { slug } = useParams();
  const article = getArticle(slug);
  if (!article) return <Navigate to="/blog/" replace />;
  const url = `https://zidnii.com/blog/${article.slug}/`;
  const others = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <Helmet>
        <title>{article.title} - Institut ZIDNII</title>
        <meta name="description" content={article.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.description} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          dateModified: article.date,
          inLanguage: 'fr',
          mainEntityOfPage: url,
          image: 'https://zidnii.com/images/logo.png',
          author: { '@type': 'Organization', name: 'Institut ZIDNII', url: 'https://zidnii.com/' },
          publisher: { '@id': 'https://zidnii.com/#organization' },
        })}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow" lang="fr" dir="ltr">
          <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <Link to="/blog/" className="text-sm font-semibold text-primary hover:underline">← Tous les articles</Link>
            <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-4 leading-tight">{article.title}</h1>
            <p className="text-sm text-muted-foreground mb-8">{formatDate(article.date)} · {article.readingMinutes} min de lecture · Institut ZIDNII</p>
            <div className="text-lg leading-relaxed">
              {article.body.map((b, i) => <Block key={i} block={b} />)}
            </div>
            <div className="mt-12 rounded-2xl bg-muted/40 border border-border p-6 md:p-8 text-center">
              <h2 className="text-2xl font-bold mb-3">Envie d'aller plus loin ?</h2>
              <p className="text-muted-foreground mb-6">Cours individuels en ligne avec des professeurs qualifiés. Le premier cours d'essai est gratuit.</p>
              <Link to="/register"><Button className="bg-primary text-black hover:bg-primary/80 font-bold uppercase tracking-wide">Réserver mon cours d'essai</Button></Link>
            </div>
            {others.length > 0 && (
              <nav className="mt-12" aria-label="Autres articles">
                <h2 className="text-xl font-bold mb-4">À lire aussi</h2>
                <ul className="space-y-3">
                  {others.map((a) => <li key={a.slug}><Link to={`/blog/${a.slug}/`} className="text-primary font-semibold hover:underline">{a.title}</Link></li>)}
                </ul>
              </nav>
            )}
          </article>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
}
