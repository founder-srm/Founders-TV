import { Film } from "lucide-react";

import type { CollectionSummary } from "@/services/collections";
import { CollectionCard, CollectionCardSkeleton } from "./collection-card";

const gridClassName = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

export function CollectionGrid({
	collections,
}: {
	collections: CollectionSummary[];
}) {
	if (collections.length === 0) {
		return (
			<div className="flex flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-16 text-center">
				<Film className="size-10 text-muted-foreground" />
				<h2 className="text-xl font-semibold text-white">No collections yet</h2>
				<p className="text-muted-foreground">
					Collections will appear here once events are published.
				</p>
			</div>
		);
	}

	return (
		<div className={gridClassName}>
			{collections.map((collection) => (
				<CollectionCard key={collection.id} collection={collection} />
			))}
		</div>
	);
}

export function CollectionGridSkeleton({ count = 6 }: { count?: number }) {
	return (
		<div
			className={gridClassName}
			aria-busy="true"
		>
			<span className="sr-only">Loading collections…</span>
			{Array.from({ length: count }, (_, i) => `collection-skeleton-${i}`).map(
				(key) => (
					<CollectionCardSkeleton key={key} />
				),
			)}
		</div>
	);
}
