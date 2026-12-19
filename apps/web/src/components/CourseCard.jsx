import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext.jsx';

const CourseCard = ({ title, description, level, duration, index, featured = false }) => {
  const { t } = useLanguage();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group bg-card rounded-2xl p-6 shadow-md hover:shadow-gold transition-all duration-300 hover:-translate-y-1 flex flex-col h-full border ${
        featured ? 'border-primary ring-1 ring-primary/50' : 'border-border'
      }`}
    >
      {featured && (
        <div className="bg-primary text-primary-foreground text-sm font-bold px-4 py-1 rounded-full w-fit mb-4 uppercase tracking-wider">
          {t('coursecard_popular')}
        </div>
      )}
      <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">{title}</h3>
      <p className="text-muted-foreground leading-relaxed mb-4 flex-grow">{description}</p>
      <div className="flex items-center gap-4 mb-6 text-sm font-medium text-foreground/70">
        <div className="flex items-center gap-1.5 bg-primary/5 px-3 py-1.5 rounded-lg">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span>{level}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-primary/5 px-3 py-1.5 rounded-lg">
          <Clock className="w-4 h-4 text-primary" />
          <span>{duration}</span>
        </div>
      </div>
      <Link to="/register" className="mt-auto">
        <Button className="w-full transition-all duration-200 border-2 border-primary bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-sm hover:shadow-md">
          {t('coursecard_btn')}
        </Button>
      </Link>
    </motion.div>
  );
};

export default CourseCard;