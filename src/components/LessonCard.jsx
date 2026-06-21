import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const LessonCard = ({ lesson, courseId }) => {
  return (
    <Link to={`/course/${courseId}/lesson/${lesson.id}`}>
      <Card className="transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent text-accent-foreground flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg leading-tight">{lesson.title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{lesson.duration}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default LessonCard;