import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useLanguage } from '@/context/LanguageContext.jsx';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const navLinks = [
    { path: '/', label: t('nav_home') },
    { path: '/courses', label: t('nav_courses') },
    { path: '/blog', label: t('nav_blog') },
    { path: '/about', label: t('nav_about') },
    { path: '/contact', label: t('nav_contact') },
  ];

  const isActive = (path) => location.pathname.replace(/\/$/, '') === path || (path !== '/' && location.pathname.startsWith(path + '/')) || (path === '/' && location.pathname === '/');

  return (
    <header className="sticky top-0 z-40 bg-white backdrop-blur-sm border-b-2 border-primary shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Link 
            to="/" 
            className="flex items-center min-w-0 shrink group hover:opacity-90 transition-opacity"
            style={{ gap: 'var(--header-logo-spacing)' }}
          >
            <img
              src="/images/logo-trim.png"
              alt="Logo Institut ZIDNII"
              className="w-auto bg-transparent object-contain"
              style={{ height: 'var(--header-logo-height)' }}
            />
            <span 
              className="hidden min-[440px]:inline font-bold font-serif tracking-wide uppercase whitespace-nowrap"
              style={{ 
                fontSize: 'var(--header-text-size)',
                color: 'hsl(var(--brand-gold))'
              }}
            >
              Institut ZIDNII
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider transition-colors relative ${
                  isActive(link.path) 
                    ? 'text-primary' 
                    : 'text-gray-700 hover:text-primary'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </Link>
            ))}
            <LanguageSwitcher />
            <Link to="/register">
              <Button className="transition-all duration-200 border-2 border-primary bg-primary text-black hover:bg-primary/80 font-bold uppercase tracking-wide">
                {t('nav_register')}
              </Button>
            </Link>
          </nav>

          <div className="lg:hidden flex items-center gap-1 sm:gap-4 shrink-0">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-primary hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-primary/20 bg-white"
          >
            <nav className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-3 px-4 rounded-lg font-bold uppercase tracking-wide transition-colors ${
                    isActive(link.path)
                      ? 'bg-primary/10 text-primary border border-primary/30'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block pt-4">
                <Button className="w-full bg-primary text-black font-bold uppercase tracking-wide hover:bg-primary/90">
                  {t('nav_register')}
                </Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;