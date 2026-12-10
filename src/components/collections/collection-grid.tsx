import { Film } from "lucide-react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import type { CollectionSummary } from "@/services/collections";
import { CollectionCard, CollectionCardSkeleton } from "./collection-card";

const gridClassName = "grid gap-10 md:grid-cols-2";

// The collections index: title cards in two columns.
export function CollectionGrid({
  collections,
}: {
  collections: CollectionSummary[];
}) {
  if (collections.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Film />
          </EmptyMedia>
          <EmptyTitle>No collections yet</EmptyTitle>
          <EmptyDescription>
            Collections appear here once an event's films are published.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className={gridClassName}>
      {collections.map((collection, index) => (
        <CollectionCard
          key={collection.id}
          collection={collection}
          priority={index < 2}
        />
      ))}
    </div>
  );
}

export function CollectionGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={gridClassName} aria-busy="true">
      <span className="sr-only">Loading collections…</span>
      {Array.from({ length: count }, (_, i) => `collection-skeleton-${i}`).map(
        (key) => (
          <CollectionCardSkeleton key={key} />
        ),
      )}
    </div>
  );
}
