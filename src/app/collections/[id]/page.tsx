import { CollectionDescription } from "@/components/collections/collection-description";
import { CollectionHero } from "@/components/collections/collection-hero";
import { CollectionMetadata } from "@/components/collections/collection-metadata";
import { CollectionVideoGrid } from "@/components/collections/collection-video-grid";
import { Navbar } from "@/components/layout/navbar";
import {
	getCollectionById,
	getCollectionVideos,
} from "@/services/collections";
import { notFound } from "next/navigation";

interface CollectionPageProps {
	params: Promise<{ id: string }>;
}
export const dynamic = "force-dynamic";

export default async function CollectionPage({ params }: CollectionPageProps) {
	const { id } = await params;

	// Both queries only need the id, so run them in parallel.
	const [collectionData, collectionVideos] = await Promise.all([
		getCollectionById(id),
		getCollectionVideos(id),
	]);

	if (!collectionData) {
		notFound();
	}

	// Totals across the collection's published videos.
	const totals = collectionVideos.reduce(
		(sum, video) => ({
			views: sum.views + video.viewCount,
			likes: sum.likes + video.likeCount,
			comments: sum.comments + video.commentCount,
		}),
		{ views: 0, likes: 0, comments: 0 },
	);

	const eventDate = collectionData.date
		? collectionData.date.toLocaleDateString("en-IN", {
				day: "numeric",
				month: "long",
				year: "numeric",
			})
		: "";

	return (
		<main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:gap-12 sm:px-6">
			<Navbar />
			<CollectionHero
				title={collectionData.name}
				subtitle={collectionData.description}
				heroImage={collectionData.thumbnail ?? ""}
				totalVideos={collectionVideos.length}
				totalViews={totals.views}
			/>

			<CollectionMetadata
				eventType={collectionData.event_type ?? ""}
				eventDate={eventDate}
				venue={collectionData.venue ?? ""}
				participants={collectionData.participants ?? 0}
				totalVideos={collectionVideos.length}
				totalViews={totals.views}
				totalLikes={totals.likes}
				totalComments={totals.comments}
			/>

			<CollectionDescription
				organizer={collectionData.organizer ?? ""}
				edition={collectionData.edition ?? ""}
				theme={collectionData.theme ?? ""}
				description={collectionData.detailInfo ?? ""}
			/>

			<CollectionVideoGrid videos={collectionVideos} />
		</main>
	);
}
