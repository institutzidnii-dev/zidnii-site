import React from 'react';
import { legalContent } from '@/lib/legalContent';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Accordion } from '@/components/ui/accordion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BenefitCard from '@/components/BenefitCard';
import FAQItem from '@/components/FAQItem';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import { Users, GraduationCap, Clock, Heart } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext.jsx';

const HomePage = () => {
  const { t, currentLanguage } = useLanguage();
  const addedFaq = legalContent[currentLanguage] || legalContent.fr;
  
  const benefits = [
    {
      icon: Users,
      title: t('homepage_benefit1_title'),
      description: t('homepage_benefit1_desc')
    }, 
    {
      icon: GraduationCap,
      title: t('homepage_benefit2_title'),
      description: t('homepage_benefit2_desc')
    }, 
    {
      icon: Heart,
      title: t('homepage_benefit3_title'),
      description: t('homepage_benefit3_desc')
    }, 
    {
      icon: Clock,
      title: t('homepage_benefit4_title'),
      description: t('homepage_benefit4_desc')
    }
  ];
  
  const stats = [
    { value: '10+', label: t('homepage_stats_teachers') }, 
    { value: '100%', label: t('homepage_stats_sat') }
  ];
  
  const faqs = [
    { question: addedFaq.faq[0], answer: addedFaq.faq[1] },
    { question: addedFaq.faq[2], answer: addedFaq.faq[3] },
    {
      question: t('homepage_faq1_q'),
      answer: t('homepage_faq1_a')
    }, 
    {
      question: t('homepage_faq2_q'),
      answer: t('homepage_faq2_a')
    }, 
    {
      question: t('homepage_faq3_q'),
      answer: t('homepage_faq3_a')
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t('meta_home_title')}</title>
        <meta name="description" content={t('meta_home_desc')} />
        <link rel="canonical" href="https://zidnii.com/" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: currentLanguage,
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        })}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <section className="relative min-h-[90dvh] flex items-center justify-center overflow-hidden bg-hero">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-10" 
              style={{ backgroundImage: 'url(/images/hero.jpg)' }} 
            />
            
            <div className="relative z-10 max-w-5xl mx-auto px-4 py-20 text-center">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-8 leading-tight font-serif">
                  {t('homepage_hero_title')} <span className="text-primary">{t('homepage_hero_highlight')}</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
                  {t('homepage_hero_desc')}
                </p>
                <Link to="/register">
                  <Button size="lg" className="text-lg px-10 py-7 font-bold uppercase tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:scale-105 transition-all">
                    {t('homepage_hero_btn')}
                  </Button>
                </Link>
              </motion.div>
            </div>
          </section>

          <section className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground heading-gold-underline">
                  {t('homepage_why_title')}
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto mt-6">
                  {t('homepage_why_desc')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {benefits.map((benefit, index) => (
                  <BenefitCard key={index} {...benefit} index={index} />
                ))}
              </div>
            </div>
          </section>

          <section className="py-24 bg-black text-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    whileInView={{ opacity: 1, scale: 1 }} 
                    viewport={{ once: true }} 
                    transition={{ duration: 0.5, delay: index * 0.1 }} 
                    className="text-center"
                  >
                    <div className="text-6xl md:text-7xl font-bold text-primary mb-4 font-serif">{stat.value}</div>
                    <div className="text-white/80 font-medium tracking-widest uppercase text-base">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-24 bg-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground heading-gold-underline">
                  {t('homepage_faq_title')}
                </h2>
              </div>
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <FAQItem key={index} question={faq.question} answer={faq.answer} value={`item-${index}`} />
                ))}
              </Accordion>
            </div>
          </section>

          <section className="py-24 bg-black text-center border-t-2 border-primary">
            <div className="max-w-4xl mx-auto px-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.5 }} 
                className="mb-8"
              >
                <img 
                  src="/images/logo-large.png" 
                  alt="Institut ZIDNII Logo" 
                  className="h-24 w-24 md:h-32 md:w-32 mx-auto object-contain" 
                />
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
                {t('homepage_ready_title')}
              </h2>
              <p className="text-xl mb-10 text-white/80 max-w-2xl mx-auto">
                {t('homepage_ready_desc')}
              </p>
              <Link to="/register">
                <Button size="lg" className="bg-primary text-black hover:bg-primary/90 text-lg px-10 py-7 font-bold uppercase tracking-wide border border-primary shadow-gold hover:scale-105 transition-all">
                  {t('homepage_ready_btn')}
                </Button>
              </Link>
            </div>
          </section>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
};

export default HomePage;