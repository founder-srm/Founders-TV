import { ViewTransition } from "react";

import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  videoId: string;
  youtubeId: string;
  title: string;
  className?: string;
}

export function VideoPlayer({
  videoId,
  youtubeId,
  title,
  className,
}: VideoPlayerProps) {
  return (
    // Same name as the film's card thumbnail, so the card morphs into the player.
    <ViewTransition name={`video-${videoId}`}>
      <div
        className={cn(
          "aspect-video w-full overflow-hidden rounded-md bg-muted",
          className,
        )}
      >
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="size-full border-0"
        />
      </div>
    </ViewTransition>
  );
}
