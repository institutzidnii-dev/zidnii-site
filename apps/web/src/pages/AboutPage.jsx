import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import { useLanguage } from '@/context/LanguageContext.jsx';

const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>{t('aboutpage_title')} - Institut ZIDNII</title>
        <meta name="description" content={t('aboutpage_mission_p1')} />
        <link rel="canonical" href="https://zidnii.com/about/" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('aboutpage_title')}</h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  {t('aboutpage_desc')}
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('aboutpage_history_title')}</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>{t('aboutpage_history_p1')}</p>
                    <p>{t('aboutpage_history_p2')}</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-primary/5 rounded-2xl p-8"
                >
                  <h3 className="text-2xl font-semibold mb-6">{t('aboutpage_mission_title')}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {t('aboutpage_mission_p1')}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {t('aboutpage_mission_p2')}
                  </p>
                </motion.div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
};

export default AboutPage;