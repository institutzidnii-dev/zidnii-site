import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext.jsx';

const ContactPage = () => {
  const { t } = useLanguage();

  const contactInfo = [
    { icon: Mail, title: t('contact_info_email'), content: 'institutzidnii@gmail.com', link: 'mailto:institutzidnii@gmail.com' },
    { icon: Phone, title: t('contact_info_phone'), content: '+20 128 162 7486', link: 'tel:+201281627486' },
    { icon: MapPin, title: t('contact_info_address'), content: t('footer_country'), link: null },
    { icon: Clock, title: t('contact_info_hours'), content: '24/7', link: null }
  ];

  return (
    <>
      <Helmet>
        <title>{t('contactpage_title')} - Institut ZIDNII</title>
        <meta name="description" content={t('contactpage_desc')} />
        <link rel="canonical" href="https://zidnii.com/contact/" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground heading-gold-underline">{t('contactpage_title')}</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mt-6">
                {t('contactpage_desc')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <div className="bg-card rounded-2xl p-8 border border-border shadow-md">
                  <h2 className="text-3xl font-bold mb-8 text-primary font-serif">{t('contactpage_form_title')}</h2>
                  <ContactForm />
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-8">
                <div className="bg-black text-white rounded-2xl p-8 shadow-lg border border-primary/30">
                  <h2 className="text-2xl font-bold mb-8 text-primary">{t('contactpage_info_title')}</h2>
                  <div className="space-y-6">
                    {contactInfo.map((info, index) => (
                      <div key={index} className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                          <info.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-primary/90 uppercase tracking-wider text-sm mb-1">{info.title}</h3>
                          {info.link ? (
                            <a href={info.link} className="text-white hover:text-primary transition-colors text-lg font-medium">{info.content}</a>
                          ) : (
                            <p className="text-white text-lg font-medium">{info.content}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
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

export default ContactPage;