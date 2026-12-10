import Image from "next/image";
import { ViewTransition } from "react";

import { Container } from "@/components/layout/container";
import { formatViews } from "@/components/video/video-card";

interface CollectionHeroProps {
  id: string;
  title: string;
  subtitle: string;
  heroImage: string;
  totalVideos: number;
  totalViews: number;
}

// The event's title card: its name set large over a full-bleed still.
export function CollectionHero({
  id,
  title,
  subtitle,
  heroImage,
  totalVideos,
  totalViews,
}: CollectionHeroProps) {
  return (
    // The whole banner is the shared element, matching the collection card.
    <ViewTransition name={`collection-${id}`} share="title-card-morph">
      <section className="relative isolate flex h-[78svh] min-h-[520px] w-full items-end overflow-hidden bg-muted">
        {heroImage && (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
        )}

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/60 to-background/10" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/70 via-transparent to-transparent" />

        <Container className="pb-14 sm:pb-20">
          <div className="flex max-w-4xl flex-col gap-6">
            <h1 className="font-serif text-[clamp(3.5rem,11vw,9rem)] leading-[0.85] tracking-tight text-balance">
              {title}
            </h1>
            {subtitle && (
              <p className="line-clamp-3 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg">
                {subtitle}
              </p>
            )}
            <p className="flex gap-6 text-sm text-foreground/70">
              <span>
                {totalVideos} {totalVideos === 1 ? "film" : "films"}
              </span>
              <span>{formatViews(totalViews)}</span>
            </p>
          </div>
        </Container>
      </section>
    </ViewTransition>
  );
}
