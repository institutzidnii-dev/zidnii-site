import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Youtube } from 'lucide-react';
import BrandIcon from '@/components/BrandIcon.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { submitForm } from '@/lib/submitForm.js';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { t } = useLanguage();

  const [sending, setSending] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await submitForm('newsletter', { email });
      toast.success(t('footer_newsletter_success'));
      setEmail('');
    } catch (error) {
      console.error('Newsletter error:', error);
      toast.error(t('contactform_error_msg'));
    } finally {
      setSending(false);
    }
  };

  return (
    <footer className="bg-black border-t-4 border-primary pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link 
              to="/" 
              className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-3 mb-6 hover:opacity-80 transition-opacity"
            >
              <img
                src="/images/logo-trim.png"
                alt="Logo Institut ZIDNII"
                className="h-12 md:h-14 w-auto bg-transparent filter brightness-0 invert object-contain"
              />
              <span className="text-xl md:text-2xl font-bold text-primary font-serif uppercase tracking-wider">
                Institut ZIDNII
              </span>
            </Link>
            <p className="text-white/70 leading-relaxed font-medium">
              {t('footer_desc')}
            </p>
          </div>

          <div>
            <h3 className="font-bold text-primary text-lg uppercase tracking-wider mb-6">{t('footer_quick_links')}</h3>
            <nav className="space-y-3">
              <Link to="/" className="block text-white/70 hover:text-primary transition-colors font-medium">{t('nav_home')}</Link>
              <Link to="/courses" className="block text-white/70 hover:text-primary transition-colors font-medium">{t('nav_courses')}</Link>
              <Link to="/about" className="block text-white/70 hover:text-primary transition-colors font-medium">{t('nav_about')}</Link>
              <Link to="/blog" className="block text-white/70 hover:text-primary transition-colors font-medium">{t('nav_blog')}</Link>
              <Link to="/contact" className="block text-white/70 hover:text-primary transition-colors font-medium">{t('nav_contact')}</Link>
            </nav>
          </div>

          <div>
            <h3 className="font-bold text-primary text-lg uppercase tracking-wider mb-6">{t('footer_contact')}</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
                <a href="mailto:institutzidnii@gmail.com" className="text-white/70 font-medium">institutzidnii@gmail.com</a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
                <a href="tel:+201281627486" className="text-white/70 font-medium">+201281627486</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
                <span className="text-white/70 font-medium">{t('footer_country')}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-primary text-lg uppercase tracking-wider mb-6">{t('footer_newsletter')}</h3>
            <p className="text-white/70 mb-4 text-sm font-medium">
              {t('footer_newsletter_desc')}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder={t('footer_email_placeholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/5 border-primary/30 text-white placeholder:text-white/40 focus:border-primary"
              />
              <Button type="submit" disabled={sending} className="w-full bg-primary text-black hover:bg-primary/80 font-bold uppercase tracking-wide">
                {t('footer_subscribe_btn')}
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/50 text-sm order-3 md:order-1 font-medium">
            {t('footer_rights')}
          </p>
          
          <div className="flex items-center gap-4 order-1 md:order-2">
            <a href="https://www.instagram.com/zidniicours" target="_blank" rel="noopener noreferrer" 
               className="w-10 h-10 rounded-full bg-instagram text-white flex items-center justify-center social-icon-hover" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.youtube.com/@institutzidnii" target="_blank" rel="noopener noreferrer" 
               className="w-10 h-10 rounded-full bg-youtube text-white flex items-center justify-center social-icon-hover" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://t.me/zidniicours" target="_blank" rel="noopener noreferrer" 
               className="w-10 h-10 rounded-full bg-white text-telegram flex items-center justify-center social-icon-hover" aria-label={t('social_telegram_aria')} title={t('social_telegram_title')}>
              <BrandIcon name="telegram" className="w-full h-full" />
            </a>
          </div>

          <div className="flex gap-6 text-sm order-2 md:order-3">
            <Link to="/privacy" className="text-white/50 hover:text-primary transition-colors font-medium">{t('footer_privacy')}</Link>
            <Link to="/terms" className="text-white/50 hover:text-primary transition-colors font-medium">{t('footer_terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;