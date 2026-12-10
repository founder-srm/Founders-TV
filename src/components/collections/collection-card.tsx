import { Film } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import type { CollectionSummary } from "@/services/collections";

// A title card: the event's name set over its still. Details live on the
// collection page itself.
export function CollectionCard({
  collection,
  priority = false,
}: {
  collection: CollectionSummary;
  priority?: boolean;
}) {
  const { id, name, thumbnail } = collection;

  return (
    <Link
      href={`/collections/${id}`}
      className="group block rounded-md outline-none transition-[scale] duration-200 ease-out focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      {/* The whole title card (photo, shading and name) shares its name with
          the collection page's banner, so the card grows into the banner. */}
      <ViewTransition name={`collection-${id}`} share="title-card-morph">
        <div className="relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-md bg-muted">
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt=""
              fill
              priority={priority}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-20 object-cover transition-[scale] duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none"
            />
          ) : (
            <div className="absolute inset-0 -z-20 flex items-center justify-center text-muted-foreground">
              <Film className="size-10" />
            </div>
          )}

          {/* Darkens from the bottom so the name stays legible; deepens on hover. */}
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-background/90 via-background/30 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

          <h2 className="p-6 font-serif text-5xl leading-[0.9] text-balance transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5 sm:p-8 sm:text-6xl motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
            {name}
          </h2>
        </div>
      </ViewTransition>
    </Link>
  );
}

export function CollectionCardSkeleton() {
  return <Skeleton className="aspect-[4/3] w-full rounded-md" />;
}
