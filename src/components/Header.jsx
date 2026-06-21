import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../hooks//useLanguage';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage } = useLanguage();

  const labels = {
    home: { ar: 'الرئيسية', fr: 'Accueil', en: 'Home' },
    courses: { ar: 'الدورات', fr: 'Cours', en: 'Courses' },
    search: { ar: 'البحث', fr: 'Recherche', en: 'Search' }
  };

  const navLinks = [
    { path: '/', label: labels.home[language] },
    { path: '/courses', label: labels.courses[language] },
    { path: '/search', label: labels.search[language] }
  ];

  const isActive = (path) => location.pathname === path;
  const isRtl = language === 'ar';

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-secondary transition-transform duration-300 group-hover:scale-105 shadow-md">
              <Scale className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold leading-tight font-serif text-primary tracking-tight"></span>Marwa Private Space
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-primary bg-primary/5 font-semibold'
                    : 'text-foreground/80 hover:text-primary hover:bg-primary/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className={`ms-2 text-primary hover:text-primary hover:bg-primary/10 ${isRtl ? 'me-2' : ''}`}>
                  <Globe className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={isRtl ? "start" : "end"} className="font-serif">
                <DropdownMenuItem onClick={() => setLanguage('en')} className="cursor-pointer">English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('fr')} className="cursor-pointer">Français</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('ar')} className="cursor-pointer" dir="rtl">العربية</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(link.path)
                      ? 'text-primary bg-primary/5'
                      : 'text-foreground/80 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 px-4 py-2">
                <Button variant="outline" size="sm" className="border-primary/20 text-primary" onClick={() => { setLanguage('en'); setMobileMenuOpen(false); }}>EN</Button>
                <Button variant="outline" size="sm" className="border-primary/20 text-primary" onClick={() => { setLanguage('fr'); setMobileMenuOpen(false); }}>FR</Button>
                <Button variant="outline" size="sm" className="border-primary/20 text-primary" onClick={() => { setLanguage('ar'); setMobileMenuOpen(false); }}>AR</Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;