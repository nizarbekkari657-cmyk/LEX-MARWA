import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ChevronRight, ChevronLeft, BookOpen, GraduationCap, PlayCircle, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useLanguage } from '../hooks/useLanguage';
import { coursesData } from '../data/CoursesData';

const CourseDetailPage = () => {
  const { courseId } = useParams();
  const { language } = useLanguage();
  const course = coursesData.find(c => c.id === courseId);

  const isRtl = language === 'ar';

  const text = {
    notFound: { ar: 'الدورة غير موجودة', fr: 'Cours introuvable', en: 'Course not found' },
    courses: { ar: 'الدورات', fr: 'Cours', en: 'Courses' },
    overview: { ar: 'نظرة عامة', fr: 'Aperçu', en: 'Overview' },
    curriculum: { ar: 'منهج الدورة', fr: 'Programme', en: 'Curriculum' },
    viewLesson: { ar: 'عرض الدرس', fr: 'Voir la leçon', en: 'View Lesson' },
    defs: { ar: 'تعريفات', fr: 'définitions', en: 'definitions' },
    instructor: { ar: 'المحاضر', fr: 'Instructeur', en: 'Instructor' }
  };

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-serif text-primary mb-6">{text.notFound[language]}</h1>
            <Button asChild className="bg-primary text-secondary">
              <Link to="/courses">{text.courses[language]}</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{`${course.title[language]} ⚖️ LEX MARWA`}</title>
      </Helmet>

      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary text-primary-foreground pt-12 pb-24 border-b-4 border-secondary overflow-hidden">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            <img src={course.image} alt={course.title[language]} className="w-full h-full object-cover" />
          </div>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <nav className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-8 font-medium">
              <Link to="/courses" className="hover:text-secondary transition-colors">{text.courses[language]}</Link>
              <span className="opacity-50">/</span>
              <span className="text-secondary">{course.title[language]}</span>
            </nav>
            
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="flex-1">
                <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-bold tracking-wider uppercase mb-6">
                  {text.overview[language]}
                </div>
                <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight mb-6 text-white">
                  {course.title[language]}
                </h1>
                <p className="text-xl text-primary-foreground/90 max-w-2xl font-serif leading-relaxed mb-8">
                  {course.description[language]}
                </p>
                <div className="flex items-center gap-6 text-primary-foreground/80 font-medium">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-secondary" />
                    <span>{course.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-secondary" />
                    <span>{course.lessons.length} {text.curriculum[language]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lessons List Section */}
        <section className="py-20 -mt-12 relative z-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl border border-border overflow-hidden">
              <div className="p-8 md:p-12 border-b border-border bg-muted/30">
                <h2 className="text-3xl font-serif font-bold text-primary flex items-center gap-3">
                  <BookOpen className="w-8 h-8 text-secondary" />
                  {text.curriculum[language]}
                </h2>
              </div>
              <div className="divide-y divide-border">
                {course.lessons.map((lesson, index) => (
                  <div key={lesson.id} className="p-8 md:p-12 hover:bg-muted/10 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                    <div className="flex items-start gap-6 flex-1">
                      <div className="w-12 h-12 rounded-full bg-primary/5 text-primary flex items-center justify-center text-xl font-bold font-serif shrink-0 group-hover:bg-primary group-hover:text-secondary transition-colors">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif text-primary font-bold mb-2 group-hover:text-secondary transition-colors">
                          {lesson.title[language]}
                        </h3>
                        <p className="text-muted-foreground mb-3 text-base">
                          {lesson.description[language]}
                        </p>
                        <span className="inline-flex items-center text-sm font-medium text-primary/60 bg-muted px-3 py-1 rounded-full">
                        {lesson.definitions?.length || 0} {text.defs[language]}
                        </span>
                      </div>
                    </div>
                    <div className="md:shrink-0 pt-4 md:pt-0">
                      <Button asChild className="w-full md:w-auto bg-primary text-secondary hover:bg-primary/90 shadow-md">
                        <Link to={`/course/${course.id}/lesson/${lesson.id}`}>
                          <PlayCircle className={`w-5 h-5 ${isRtl ? 'ms-2' : 'me-2'}`} />
                          {text.viewLesson[language]}
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <Link to="/courses">
                  {isRtl ? <ChevronRight className="w-4 h-4 ms-2" /> : <ChevronLeft className="w-4 h-4 me-2" />}
                  {text.courses[language]}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CourseDetailPage;