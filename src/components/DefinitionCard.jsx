import React from 'react';
import { BookMarked } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const DefinitionCard = ({ term, definition }) => {
  return (
    <Card className="bg-muted">
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary/20 text-secondary flex-shrink-0">
            <BookMarked className="w-5 h-5" />
          </div>
          <CardTitle className="text-lg leading-tight">{term}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {definition}
        </p>
      </CardContent>
    </Card>
  );
};

export default DefinitionCard;