import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useLanguage } from '../hooks/useLanguage';
import { coursesData } from '../data/CoursesData';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, ArrowRight, ArrowLeft } from 'lucide-react';

const CoursesPage = () => {
  const { language } = useLanguage();
  const isRtl = language === 'ar';

  const text = {
    title: { ar: 'جميع الدورات', fr: 'Tous les Cours', en: '' },
    lessons: { ar: 'دروس', fr: 'leçons', en: 'lessons' },
    viewCourse: { ar: 'عرض الدورة', fr: 'Voir le Cours', en: 'View Course' },
    instructor: { ar: 'بواسطة', fr: 'Par', en: 'By' }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{text.title[language]} ⚖️ LEX MARWA</title>
      </Helmet>

      <Header />

      <main className="flex-1 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-6 relative inline-block">
              {text.title[language]}
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-1 bg-secondary rounded-full"></span>
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {coursesData.map((course) => (
              <Card key={course.id} className="flex flex-col border-none shadow-lg hover:shadow-2xl transition-shadow duration-500 rounded-2xl overflow-hidden bg-white group">
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img 
                    src={course.image} 
                    alt={course.title[language]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-primary/80 to-transparent z-10"></div>
                  <h2 className="absolute bottom-4 inset-x-6 z-20 font-serif text-2xl text-white font-bold tracking-wide">
                    {course.title[language]}
                  </h2>
                </div>
                
                <CardContent className="pt-8 pb-6 px-6 flex-1 flex flex-col">
                  <p className="text-muted-foreground leading-relaxed line-clamp-3 mb-6 flex-1">
                    {course.description[language]}
                  </p>
                  <div className="flex items-center justify-between text-sm font-medium text-primary border-t border-border pt-4">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-secondary" />
                      <span>{course.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-primary/5 px-3 py-1 rounded-full">
                      <BookOpen className="w-4 h-4 text-secondary" />
                      <span>{course.lessons.length} {text.lessons[language]}</span>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="px-6 pb-6 pt-0">
                  <Button asChild className="w-full rounded-xl bg-primary text-secondary hover:bg-primary/90 h-12 text-base font-semibold group/btn">
                    <Link to={`/course/${course.id}`}>
                      {text.viewCourse[language]}
                      {isRtl ? <ArrowLeft className="w-5 h-5 ms-2 transition-transform group-hover/btn:-translate-x-1" /> : <ArrowRight className="w-5 h-5 ms-2 transition-transform group-hover/btn:translate-x-1" />}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CoursesPage;