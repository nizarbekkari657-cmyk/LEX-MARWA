import React from 'react';
import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();

  const text = {
    tagline: {
      en: 'A premier platform for luxury legal education and professional development.',
      fr: 'Une plateforme de premier plan pour l\'éducation juridique de luxe.',
      ar: 'منصة رائدة للتعليم القانوني المتميز والتطوير المهني.'
    },
    quickLinks: { en: 'Quick Links', fr: 'Liens Rapides', ar: 'روابط سريعة' },
    contact: { en: 'Contact', fr: 'Contact', ar: 'اتصل بنا' },
    home: { en: 'Home', fr: 'Accueil', ar: 'الرئيسية' },
    courses: { en: 'Courses', fr: 'Cours', ar: 'الدورات' },
    search: { en: 'Search', fr: 'Recherche', ar: 'البحث' },
    rights: { en: 'All rights reserved.', fr: 'Tous droits réservés.', ar: 'جميع الحقوق محفوظة.' }
  };

  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6 md:col-span-2">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary text-primary">
                <Scale className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold font-serif text-secondary tracking-tight">Marwa Private Space</span>
              </div>
            </div>
            <p className="text-base leading-relaxed max-w-prose text-primary-foreground/80 font-serif">
              {text.tagline[language]}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-lg font-bold font-serif text-secondary">{text.quickLinks[language]}</span>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                {text.home[language]}
              </Link>
              <Link to="/courses" className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                {text.courses[language]}
              </Link>
              <Link to="/search" className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                {text.search[language]}
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-lg font-bold font-serif text-secondary">{text.contact[language]}</span>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/80">
              <p>contact@marwaspace.edu</p>
              <p>+1 (555) 123-4567</p>
              <p>123 Legal Avenue, Law District</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {currentYear} Marwa Private Space. {text.rights[language]}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;