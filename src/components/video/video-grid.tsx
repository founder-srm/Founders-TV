import { Film } from "lucide-react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import {
  VideoCard,
  type VideoCardProps,
  VideoCardSkeleton,
} from "./video-card";

const gridClassName =
  "grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3";

interface VideoGridShellProps {
  title: string;
  /** Shown at the right of the heading, e.g. a count or a link. */
  aside?: React.ReactNode;
  children: React.ReactNode;
}

function VideoGridShell({ title, aside, children }: VideoGridShellProps) {
  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-serif text-4xl leading-none sm:text-5xl">
            {title}
          </h2>
          {aside}
        </div>
        <Separator />
      </div>
      {children}
    </section>
  );
}

interface VideoGridProps {
  title: string;
  videos: VideoCardProps[];
  aside?: React.ReactNode;
  emptyDescription?: string;
}

export function VideoGrid({
  title,
  videos,
  aside,
  emptyDescription = "Films will appear here once they're published.",
}: VideoGridProps) {
  return (
    <VideoGridShell title={title} aside={aside}>
      {videos.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Film />
            </EmptyMedia>
            <EmptyTitle>No films yet</EmptyTitle>
            <EmptyDescription>{emptyDescription}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className={gridClassName}>
          {videos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      )}
    </VideoGridShell>
  );
}

export function VideoGridSkeleton({
  title,
  count = 6,
}: {
  title: string;
  count?: number;
}) {
  return (
    <VideoGridShell title={title}>
      <div className={gridClassName} aria-busy="true">
        <span className="sr-only">Loading films…</span>
        {Array.from({ length: count }, (_, i) => `video-skeleton-${i}`).map(
          (key) => (
            <VideoCardSkeleton key={key} />
          ),
        )}
      </div>
    </VideoGridShell>
  );
}
