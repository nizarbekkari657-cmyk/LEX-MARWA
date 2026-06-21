import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ChevronLeft, ChevronRight, Video, Bookmark, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useLanguage } from '../hooks/useLanguage';
import { coursesData } from '../data/CoursesData';

const LessonDetailPage = () => {
  const { courseId, lessonId } = useParams();
  const { language } = useLanguage();
  
  const course = coursesData.find(c => c.id === courseId);
  const lessonIndex = course?.lessons.findIndex(l => l.id === lessonId);
  const lesson = lessonIndex !== -1 ? course?.lessons[lessonIndex] : null;

  const isRtl = language === 'ar';

  const text = {
    notFound: { ar: 'الدرس غير موجود', fr: 'Leçon introuvable', en: 'Lesson not found' },
    back: { ar: 'العودة للدورة', fr: 'Retour au cours', en: 'Back to Course' },
    courses: { ar: 'الدورات', fr: 'Cours', en: 'Courses' },
    prev: { ar: 'الدرس السابق', fr: 'Leçon précédente', en: 'Previous Lesson' },
    next: { ar: 'الدرس التالي', fr: 'Leçon suivante', en: 'Next Lesson' },
    videoPlaceholder: { ar: 'سيتم عرض محتوى الفيديو هنا. أدخل رابط الفيديو في بيانات الدرس.', fr: 'Le contenu vidéo sera affiché ici. Insérez l\'URL de la vidéo dans les données de la leçon.', en: 'Video content will be displayed here. Insert video URL in the lesson data.' },
    definitions: { ar: 'التعريفات', fr: 'Définitions', en: 'Definitions' }
  };

  if (!course || !lesson) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center bg-background">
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

  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{`${lesson.title[language]} - ${course.title[language]} - Marwa Private Space`}</title>
      </Helmet>

      <Header />

      <main className="flex-1">
        {/* Breadcrumb & Hero */}
        <section className="bg-primary text-primary-foreground py-16 border-b-4 border-secondary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-8 font-medium">
              <Link to="/courses" className="hover:text-secondary transition-colors">{text.courses[language]}</Link>
              <span className="opacity-50">/</span>
              <Link to={`/course/${course.id}`} className="hover:text-secondary transition-colors truncate max-w-[200px]">{course.title[language]}</Link>
              <span className="opacity-50">/</span>
              <span className="text-secondary truncate">{lesson.title[language]}</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-bold font-serif leading-tight mb-6 text-white">
              {lesson.title[language]}
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl font-serif leading-relaxed mb-8">
              {lesson.description[language]}
            </p>
            <div className="flex items-center gap-3 text-secondary font-medium">
              <User className="w-5 h-5" />
              <span>{course.instructor}</span>
            </div>
          </div>
        </section>

        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
         {/* Video Section */}
<div>
  <Card className="overflow-hidden border-2 border-primary/10 shadow-lg rounded-xl">
    {lesson.videoUrl ? (
      <div
        className="relative w-full"
        style={{ paddingBottom: '56.25%' }}
      >
        <iframe
          src={
            lesson.videoUrl.includes('watch?v=')
              ? `https://www.youtube.com/embed/${
                  lesson.videoUrl.split('v=')[1]?.split('&')[0]
                }`
              : lesson.videoUrl.includes('youtu.be/')
              ? `https://www.youtube.com/embed/${
                  lesson.videoUrl.split('youtu.be/')[1]?.split('?')[0]
                }`
              : lesson.videoUrl
          }
          title={lesson.title[language]}
          className="absolute top-0 left-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    ) : (
      <div className="aspect-video bg-muted flex items-center justify-center">
        <p className="text-muted-foreground">
          No video available for this lesson
        </p>
      </div>
    )}
  </Card>
</div>
          {/* Definitions Section */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary mb-8 flex items-center gap-3">
              <Bookmark className="w-8 h-8 text-secondary" />
              {text.definitions[language]}
            </h2>
            <Card className="border-border shadow-md rounded-xl overflow-hidden bg-white">
              <Accordion type="single" collapsible className="w-full">
                {lesson.definitions.map((def, idx) => (
                  <AccordionItem value={`item-${idx}`} key={def.id} className="border-b border-border last:border-0 px-6">
                    <AccordionTrigger className="hover:no-underline py-6 text-lg font-serif text-primary hover:text-secondary transition-colors">
                      {def.title[language]}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground leading-relaxed pb-6 pe-6">
                      {def.description[language]}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-8 border-t border-border">
            {prevLesson ? (
              <Button asChild variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white group">
                <Link to={`/course/${course.id}/lesson/${prevLesson.id}`}>
                  <ChevronLeft className={`w-5 h-5 ${isRtl ? 'ms-2 rotate-180' : 'me-2'} transition-transform group-hover:-translate-x-1`} />
                  {text.prev[language]}
                </Link>
              </Button>
            ) : <div />}

            <Button asChild variant="ghost" className="text-primary hover:bg-primary/5 hidden md:flex">
              <Link to={`/course/${course.id}`}>{text.back[language]}</Link>
            </Button>

            {nextLesson ? (
              <Button asChild className="bg-primary text-secondary hover:bg-primary/90 group">
                <Link to={`/course/${course.id}/lesson/${nextLesson.id}`}>
                  {text.next[language]}
                  <ChevronRight className={`w-5 h-5 ${isRtl ? 'me-2 rotate-180' : 'ms-2'} transition-transform group-hover:translate-x-1`} />
                </Link>
              </Button>
            ) : <div />}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LessonDetailPage;