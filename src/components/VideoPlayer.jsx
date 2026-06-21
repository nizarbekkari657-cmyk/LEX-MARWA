import React, { useState } from 'react';
import { Video, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const VideoPlayer = ({ initialUrl = '' }) => {
  const [videoUrl, setVideoUrl] = useState(initialUrl);
  const [embedUrl, setEmbedUrl] = useState('');

  const handleLoadVideo = () => {
    if (!videoUrl) return;

    // Extract YouTube video ID and create embed URL
    let videoId = '';
    
    if (videoUrl.includes('youtube.com/watch?v=')) {
      videoId = videoUrl.split('v=')[1]?.split('&')[0];
    } else if (videoUrl.includes('youtu.be/')) {
      videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0];
    }

    if (videoId) {
      setEmbedUrl(`https://www.youtube.com/embed/${videoId}`);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
            <Video className="w-5 h-5" />
          </div>
          <CardTitle>Lesson Video</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Enter YouTube video URL"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="flex-1"
          />
          <Button onClick={handleLoadVideo}>
            Load Video
          </Button>
        </div>

        {embedUrl ? (
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              src={embedUrl}
              title="Lesson Video"
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-4 bg-muted rounded-lg">
            <Video className="w-16 h-16 text-muted-foreground/40 mb-4" />
            <p className="text-sm text-muted-foreground text-center">
              Enter a YouTube URL above to load the lesson video
            </p>
          </div>
        )}

        {videoUrl && !embedUrl && (
          <p className="text-sm text-destructive">
            Please enter a valid YouTube URL
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default VideoPlayer;