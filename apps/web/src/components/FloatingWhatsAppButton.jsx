import React from 'react';
import BrandIcon from '@/components/BrandIcon.jsx';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext.jsx';

const FloatingWhatsAppButton = () => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 flex flex-col gap-4">
      <motion.a
        href="https://t.me/zidniicours"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center bg-white text-telegram w-12 h-12 md:w-14 md:h-14 rounded-full shadow-telegram animate-telegram-pulse transition-transform duration-300 hover:scale-110"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.3 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        aria-label={t('social_telegram_aria')}
        title={t('social_telegram_title')}
      >
        <BrandIcon name="telegram" className="w-full h-full" />
      </motion.a>

      <motion.a
        href="https://wa.me/201281627486"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center bg-whatsapp text-white w-12 h-12 md:w-14 md:h-14 rounded-full shadow-whatsapp animate-whatsapp-pulse transition-transform duration-300 hover:scale-110"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        aria-label={t('social_whatsapp_aria')}
        title={t('social_whatsapp_title')}
      >
        <BrandIcon name="whatsapp" className="w-7 h-7 md:w-8 md:h-8" />
      </motion.a>
    </div>
  );
};

export default FloatingWhatsAppButton;