import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const CourseCard = ({ course }) => {
  return (
    <Card className="flex flex-col h-full transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="flex items-start gap-3 mb-2">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary flex-shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <CardTitle className="text-xl leading-tight mb-1">{course.title}</CardTitle>
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium text-foreground/90">{course.instructor}</p>
              <p className="text-sm text-muted-foreground" dir="rtl">{course.instructorAr}</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {course.description}
        </p>
        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <span>{course.lessons.length} lessons</span>
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button asChild className="w-full group">
          <Link to={`/course/${course.id}`}>
            View Course
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CourseCard;