import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CourseCard from '@/components/CourseCard';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import { useLanguage } from '@/context/LanguageContext.jsx';

const CoursesPage = () => {
  const { t, currentLanguage } = useLanguage();
  
  const courses = [
    {
      title: t('course_arabe_debutant'),
      description: t('course_arabe_debutant_desc'),
      level: t('level_debutant'),
      duration: t('course_duration_3_6'),
      featured: true
    },
    {
      title: t('course_arabe_avance'),
      description: t('course_arabe_avance_desc'),
      level: t('level_avance'),
      duration: t('course_duration_6_12'),
      featured: false
    },
    {
      title: t('course_tajwid'),
      description: t('course_tajwid_desc'),
      level: t('course_level_all'),
      duration: t('course_duration_4_8'),
      featured: true
    },
    {
      title: t('course_coran'),
      description: t('course_coran_desc'),
      level: t('course_level_all'),
      duration: t('course_duration_objective'),
      featured: false
    },
    {
      title: t('course_enfants'),
      description: t('course_enfants_desc'),
      level: t('course_level_kids'),
      duration: t('course_duration_flexible'),
      featured: true
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t('meta_courses_title')}</title>
        <meta name="description" content={t('meta_courses_desc')} />
        <link rel="canonical" href="https://zidnii.com/courses/" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: courses.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Course',
              name: c.title,
              description: c.description,
              inLanguage: currentLanguage,
              url: 'https://zidnii.com/courses/',
              provider: { '@type': 'EducationalOrganization', name: 'Institut ZIDNII', sameAs: 'https://zidnii.com/' },
              offers: { '@type': 'Offer', category: 'Paid' },
              hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online' },
            },
          })),
        })}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground heading-gold-underline">{t('coursespage_title')}</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mt-6">
                {t('coursespage_subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course, index) => (
                <CourseCard key={index} {...course} index={index} />
              ))}
            </div>
          </div>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
};

export default CoursesPage;