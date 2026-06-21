import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, ArrowLeft, Scale, Shield, Award, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useLanguage } from '../hooks/useLanguage';
import { coursesData } from '../data/CoursesData';

const HomePage = () => {
  const { language } = useLanguage();
  const isRtl = language === 'ar';

  const text = {
    heroTitle: { ar: 'مرحباً بكم في فضاء مروة الخاص', fr: 'Bienvenue dans l\'Espace Privé de Marwa', en: 'Welcome to Marwa Private Space' },
    heroSubtitle: { ar: 'منصتك المتميزة للتعليم القانوني الشامل والاحترافي. نرفع معايير المعرفة القانونية.', fr: 'Votre plateforme de premier plan pour une éducation juridique complète et professionnelle.', en: 'Your premier platform for comprehensive and professional legal education.' },
    ctaExplore: { ar: 'استكشف الدورات', fr: 'Explorer les Cours', en: 'Explore Courses' },
    ctaAll: { ar: 'عرض جميع الدورات', fr: 'Voir Tous les Cours', en: 'View All Courses' },
    featured: { ar: 'دورات مميزة', fr: 'Cours en Vedette', en: 'Featured Courses' },
    benefits: { ar: 'لماذا فضاء مروة؟', fr: 'Pourquoi l\'Espace Marwa?', en: 'Why Marwa Space?' }
  };

  const featuredCourses = coursesData.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>⚖️ LEX MARWA</title>
      </Helmet>

      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1661556098000-a3761865aa4e"
              alt="Luxury legal environment"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/90 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center justify-center w-24 h-24 rounded-2xl bg-secondary/10 backdrop-blur border border-secondary/30 text-secondary shadow-2xl">
                <Scale className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-white font-serif tracking-tight">
              {text.heroTitle[language]}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-12 font-serif font-light">
              {text.heroSubtitle[language]}
            </p>
            <div className="flex justify-center">
              <Button asChild size="lg" className="bg-secondary text-primary hover:bg-secondary/90 text-lg px-10 py-7 rounded-full shadow-[0_0_40px_rgba(212,175,55,0.3)] hover:shadow-[0_0_60px_rgba(212,175,55,0.5)] transition-all duration-300 group">
                <Link to="/courses">
                  {text.ctaExplore[language]}
                  {isRtl ? <ArrowLeft className="w-6 h-6 ms-3 transition-transform group-hover:-translate-x-2" /> : <ArrowRight className="w-6 h-6 ms-3 transition-transform group-hover:translate-x-2" />}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary relative inline-block">
                {text.benefits[language]}
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-secondary rounded-full"></span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: Shield, title: { ar: 'محتوى موثوق', fr: 'Contenu Fiable', en: 'Trusted Content' }, desc: { ar: 'مواد قانونية دقيقة ومراجعة من قبل خبراء.', fr: 'Matériel juridique précis et révisé par des experts.', en: 'Accurate legal materials reviewed by experts.' } },
                { icon: Award, title: { ar: 'تميز أكاديمي', fr: 'Excellence Académique', en: 'Academic Excellence' }, desc: { ar: 'منهجية تدريس احترافية ترتقي بفهمك القانوني.', fr: 'Une méthodologie d\'enseignement qui élève votre compréhension.', en: 'Teaching methodology that elevates your legal understanding.' } },
                { icon: BookOpen, title: { ar: 'مكتبة شاملة', fr: 'Bibliothèque Complète', en: 'Comprehensive Library' }, desc: { ar: 'وصول كامل لآلاف التعريفات والمفاهيم القانونية.', fr: 'Accès complet à des milliers de définitions et concepts.', en: 'Full access to thousands of definitions and concepts.' } }
              ].map((benefit, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/5 flex items-center justify-center text-secondary mb-6">
                    <benefit.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-serif text-primary mb-4">{benefit.title[language]}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.desc[language]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Courses Section */}
        <section className="py-24 bg-muted/30 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary relative">
                {text.featured[language]}
                <span className={`absolute -bottom-4 w-12 h-1 bg-secondary rounded-full ${isRtl ? 'right-0' : 'left-0'}`}></span>
              </h2>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <Link to="/courses">{text.ctaAll[language]}</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <Card key={course.id} className="flex flex-col border-none shadow-md hover:shadow-xl transition-shadow duration-500 rounded-2xl overflow-hidden bg-white">
                  <div className="relative h-48 overflow-hidden">
                    <img src={course.image} alt={course.title[language]} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                    <h3 className="absolute bottom-4 inset-x-6 z-20 font-serif text-xl text-white font-bold">
                      {course.title[language]}
                    </h3>
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <p className="text-muted-foreground mb-6 line-clamp-3 flex-1 text-sm leading-relaxed">
                      {course.description[language]}
                    </p>
                    <Button asChild className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-secondary font-semibold transition-colors">
                      <Link to={`/course/${course.id}`}>
                        {text.ctaExplore[language]}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;