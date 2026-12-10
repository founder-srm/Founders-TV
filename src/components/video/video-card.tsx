import { Play } from "lucide-react";
import Link from "next/link";
import { ViewTransition } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { ThumbnailSkeleton } from "./thumbnail-skeleton";
import { YouTubeThumbnail } from "./youtube-thumbnail";

export interface VideoCardProps {
  id: string;
  youtubeId: string;
  title: string;
  viewCount: number;
  /** A short line under the title, e.g. the collection name or release date. */
  meta?: string | null;
}

const compactNumber = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatViews(count: number) {
  return `${compactNumber.format(count)} ${count === 1 ? "view" : "views"}`;
}

export function VideoCard({
  id,
  youtubeId,
  title,
  viewCount,
  meta,
}: VideoCardProps) {
  return (
    <Link
      href={`/video/${id}`}
      className="group flex flex-col gap-4 rounded-md outline-none transition-[scale] duration-200 ease-out focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      <div className="relative">
        {/* Shares its name with the watch page's player, so it morphs into it. */}
        <ViewTransition name={`video-${id}`}>
          <YouTubeThumbnail
            youtubeId={youtubeId}
            title={title}
            className="rounded-md"
            imageClassName="duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:group-hover:scale-100"
          />
        </ViewTransition>

        {/* Play cue: the still dims and a play button rises in on hover. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-md bg-background/0 transition-colors duration-500 group-hover:bg-background/30 group-focus-visible:bg-background/30">
          <span className="flex size-14 translate-y-2 scale-90 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-[opacity,translate,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
            <Play className="size-5 translate-x-px fill-current" />
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="line-clamp-2 font-serif text-2xl leading-tight text-balance transition-colors duration-300 group-hover:text-foreground/75">
          {title}
        </h3>
        <p className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
          {meta && <span className="truncate">{meta}</span>}
          <span className="shrink-0">{formatViews(viewCount)}</span>
        </p>
      </div>
    </Link>
  );
}

export function VideoCardSkeleton() {
  return (
    <div className="flex w-full flex-col gap-4">
      <ThumbnailSkeleton className="rounded-md" />
      <Skeleton className="h-7 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}
