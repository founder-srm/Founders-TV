import { notFound } from "next/navigation";

import { CollectionCredits } from "@/components/collections/collection-credits";
import { CollectionHero } from "@/components/collections/collection-hero";
import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { VideoGrid } from "@/components/video/video-grid";
import { getCollectionById, getCollectionVideos } from "@/services/collections";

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

  // Only facts that were filled in are listed.
  const details = [
    { label: "Event", value: collectionData.event_type ?? "" },
    { label: "Date", value: eventDate },
    { label: "Venue", value: collectionData.venue ?? "" },
    {
      label: "Participants",
      value: collectionData.participants
        ? collectionData.participants.toLocaleString("en-IN")
        : "",
    },
    { label: "Organised by", value: collectionData.organizer ?? "" },
    { label: "Edition", value: collectionData.edition ?? "" },
    { label: "Theme", value: collectionData.theme ?? "" },
  ].filter((detail) => detail.value);

  return (
    <main className="flex min-h-svh flex-col gap-24 sm:gap-32">
      <Navbar />
      <CollectionHero
        id={collectionData.id}
        title={collectionData.name}
        subtitle={collectionData.description}
        heroImage={collectionData.thumbnail ?? ""}
        totalVideos={collectionVideos.length}
        totalViews={totals.views}
      />

      <Container className="flex flex-col gap-24 sm:gap-32">
        <CollectionCredits
          description={collectionData.detailInfo ?? ""}
          details={details}
        />

        <VideoGrid
          title="Films"
          aside={
            <span className="text-sm text-muted-foreground">
              {collectionVideos.length}{" "}
              {collectionVideos.length === 1 ? "film" : "films"}
            </span>
          }
          emptyDescription="This event's films will appear here once they're published."
          videos={collectionVideos.map((video) => ({
            ...video,
            meta: new Date(
              video.publishedAt ?? video.createdAt,
            ).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }),
          }))}
        />
      </Container>

      <SiteFooter />
    </main>
  );
}
