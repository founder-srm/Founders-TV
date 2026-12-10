import type { Metadata } from "next";
import { Suspense } from "react";

import {
	CollectionGrid,
	CollectionGridSkeleton,
} from "@/components/collections/collection-grid";
import { Navbar } from "@/components/layout/navbar";
import { getCollectionsWithVideoCount } from "@/services/collections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Collections · Founders TV",
	description: "Browse Founders Club events, workshops and highlights.",
};

async function CollectionList() {
	const collections = await getCollectionsWithVideoCount();
	return <CollectionGrid collections={collections} />;
}

export default function CollectionsPage() {
	return (
		<main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pt-28 pb-24 sm:gap-14 sm:px-8 sm:pt-32">
			<Navbar />

			<header className="flex flex-col gap-3">
				<p className="text-sm tracking-[0.35em] text-neutral-500 uppercase">
					Browse
				</p>
				<h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
					Collections
				</h1>
				<p className="max-w-2xl text-base text-neutral-400 sm:text-lg">
					Events, workshops and highlights from Founders Club, grouped by
					event.
				</p>
			</header>

			<Suspense fallback={<CollectionGridSkeleton />}>
				<CollectionList />
			</Suspense>
		</main>
	);
}
