import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Search, BookOpen, Bookmark } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useLanguage } from '../hooks/useLanguage';
import { coursesData } from '../data/CoursesData';

const SearchPage = () => {
  const { language } = useLanguage();
  const [query, setQuery] = useState('');
  
  const text = {
    title: { ar: 'البحث', fr: 'Recherche', en: 'Search' },
    subtitle: { ar: 'ابحث عن الدروس والتعريفات', fr: 'Trouvez des leçons et des définitions', en: 'Find lessons and definitions' },
    placeholder: { ar: 'اكتب للبحث...', fr: 'Tapez pour rechercher...', en: 'Type to search...' },
    empty: { ar: 'لا توجد نتائج', fr: 'Aucun résultat', en: 'No results found' },
    results: { ar: 'نتيجة', fr: 'résultat(s)', en: 'result(s)' },
    viewLesson: { ar: 'عرض الدرس', fr: 'Voir la leçon', en: 'View Lesson' }
  };

  const isRtl = language === 'ar';

  const handleSearch = () => {
    if (!query || query.trim().length < 2) return { lessons: [], definitions: [] };
    
    const lowerQuery = query.toLowerCase();
    const matchedLessons = [];
    const matchedDefs = [];

    coursesData.forEach(course => {
      course.lessons.forEach(lesson => {
        const lessonTitle = lesson.title[language] || '';
        const lessonDesc = lesson.description[language] || '';
        
        if (lessonTitle.toLowerCase().includes(lowerQuery) || lessonDesc.toLowerCase().includes(lowerQuery)) {
          matchedLessons.push({ course, lesson });
        }
        
        lesson.definitions.forEach(def => {
          const defTitle = def.title[language] || '';
          const defDesc = def.description[language] || '';
          if (defTitle.toLowerCase().includes(lowerQuery) || defDesc.toLowerCase().includes(lowerQuery)) {
            matchedDefs.push({ course, lesson, def });
          }
        });
      });
    });

    return { lessons: matchedLessons, definitions: matchedDefs };
  };

  const { lessons, definitions } = handleSearch();
  const totalResults = lessons.length + definitions.length;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{text.title[language]} ⚖️ LEX MARWA</title>
      </Helmet>

      <Header />

      <main className="flex-1 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-4">
              {text.title[language]}
            </h1>
            <p className="text-lg text-muted-foreground">
              {text.subtitle[language]}
            </p>
          </div>

          <div className="relative mb-12">
            <Search className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground ${isRtl ? 'right-4' : 'left-4'}`} />
            <Input
              type="text"
              placeholder={text.placeholder[language]}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={`h-16 text-lg border-2 border-primary/20 rounded-xl focus-visible:ring-secondary ${isRtl ? 'pr-14' : 'pl-14'}`}
            />
          </div>

          {query.trim().length >= 2 && (
            <div className="mb-8">
              <p className="text-sm font-medium text-muted-foreground mb-6">
                {totalResults} {text.results[language]}
              </p>

              {totalResults === 0 ? (
                <div className="text-center py-16 bg-white rounded-xl border border-border">
                  <Search className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-xl font-serif text-primary">{text.empty[language]}</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {lessons.map((item, idx) => (
                    <Card key={`l-${idx}`} className="overflow-hidden border-border/50 hover:shadow-lg transition-shadow duration-300">
                      <CardHeader className="bg-primary/5 pb-4">
                        <div className="flex items-start gap-4">
                          <div className="p-2 bg-primary text-secondary rounded-lg shrink-0">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold tracking-wider text-primary/60 uppercase mb-1">{item.course.title[language]}</p>
                            <CardTitle className="text-xl font-serif text-primary">{item.lesson.title[language]}</CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <p className="text-muted-foreground mb-4">{item.lesson.description[language]}</p>
                        <Link
                          to={`/course/${item.course.id}/lesson/${item.lesson.id}`}
                          className="inline-flex items-center text-sm font-bold text-secondary hover:text-primary transition-colors"
                        >
                          {text.viewLesson[language]}
                        </Link>
                      </CardContent>
                    </Card>
                  ))}

                  {definitions.map((item, idx) => (
                    <Card key={`d-${idx}`} className="overflow-hidden border-border/50 hover:shadow-lg transition-shadow duration-300">
                      <CardHeader className="bg-secondary/10 pb-4">
                        <div className="flex items-start gap-4">
                          <div className="p-2 bg-secondary text-primary rounded-lg shrink-0">
                            <Bookmark className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold tracking-wider text-primary/60 uppercase mb-1">
                              {item.course.title[language]} • {item.lesson.title[language]}
                            </p>
                            <CardTitle className="text-xl font-serif text-primary">{item.def.title[language]}</CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <p className="text-muted-foreground mb-4">{item.def.description[language]}</p>
                        <Link
                          to={`/course/${item.course.id}/lesson/${item.lesson.id}`}
                          className="inline-flex items-center text-sm font-bold text-secondary hover:text-primary transition-colors"
                        >
                          {text.viewLesson[language]}
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SearchPage;