import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import RegistrationForm from '@/components/RegistrationForm.jsx';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton.jsx';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext.jsx';

const RegisterPage = () => {
  const { t } = useLanguage();
  
  const benefits = [
    t('registerpage_benefit1'),
    t('registerpage_benefit2'),
    t('registerpage_benefit3'),
    t('registerpage_benefit4'),
    t('registerpage_benefit5')
  ];

  return (
    <>
      <Helmet>
        <title>{`${t('registerpage_title')} - Institut ZIDNII`}</title>
        <meta name="description" content={t('registerpage_subtitle')} />
        <link rel="canonical" href="https://zidnii.com/register/" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground heading-gold-underline">{t('registerpage_title')}</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mt-6">
                {t('registerpage_subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <div className="bg-card rounded-2xl p-8 border border-border shadow-md">
                  <h2 className="text-3xl font-bold mb-8 text-primary font-serif">{t('registerpage_form_title')}</h2>
                  <RegistrationForm />
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-8">
                <div className="bg-black text-white rounded-2xl p-8 border border-primary/30 shadow-lg">
                  <h2 className="text-2xl font-bold mb-6 text-primary">{t('registerpage_why_title')}</h2>
                  <ul className="space-y-4">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5 text-primary" />
                        <span className="leading-relaxed text-white/90 font-medium">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-primary/10 rounded-2xl p-8 border border-primary/20">
                  <h3 className="text-xl font-bold mb-4 text-foreground">{t('registerpage_how_it_works_title')}</h3>
                  <ol className="space-y-4 text-foreground/80 font-medium">
                    <li className="flex gap-3"><span className="font-bold text-primary">1.</span><span>{t('registerpage_step1')}</span></li>
                    <li className="flex gap-3"><span className="font-bold text-primary">2.</span><span>{t('registerpage_step2')}</span></li>
                    <li className="flex gap-3"><span className="font-bold text-primary">3.</span><span>{t('registerpage_step3')}</span></li>
                  </ol>
                </div>
              </motion.div>
            </div>
          </div>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
};

export default RegisterPage;