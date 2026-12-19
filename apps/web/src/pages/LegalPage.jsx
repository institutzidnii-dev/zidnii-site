import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { legalContent } from '@/lib/legalContent';
export default function LegalPage({ terms = false }) {
 const { currentLanguage } = useLanguage();
 const content = legalContent[currentLanguage] || legalContent.fr;
 const title = terms ? content.terms : content.privacy;
 return <><Helmet><title>{title} - Institut ZIDNII</title><meta name="description" content={title + ' — Institut ZIDNII. ' + content.updated} /><link rel="canonical" href={`https://zidnii.com/${terms ? 'terms' : 'privacy'}/`} /></Helmet><div className="min-h-screen flex flex-col"><Header /><main className="flex-grow max-w-4xl mx-auto px-4 py-16 w-full"><h1 className="text-4xl font-bold mb-6">{title}</h1><p className="text-muted-foreground mb-10">{content.updated}</p><div className="space-y-6 leading-relaxed">{(terms ? content.termsText : content.privacyText).map((p, i) => <p key={i}>{p}</p>)}</div></main><Footer /></div></>;
}
