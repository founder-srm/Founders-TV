import { notFound } from "next/navigation";

import { ExpandableText } from "@/components/expandable-text";
import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { Separator } from "@/components/ui/separator";
import { CommentsSection } from "@/components/watch/comments/comment-section";
import { VideoHeader } from "@/components/watch/video-header";
import { VideoPlayer } from "@/components/watch/video-player";
import { getCurrentUser } from "@/lib/auth/current-user";

interface WatchProps {
  params: Promise<{ id: string }>;
}

interface VideoResponse {
  id: string;
  youtubeId: string;
  title: string;
  description: string | null;
  publishedAt: string | Date | null;
  createdAt: string | Date;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  collectionId: string | null;
  collectionName: string | null;
}

export const dynamic = "force-dynamic";

export default async function Watch({ params }: WatchProps) {
  const { id } = await params;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/videos/${id}`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    if (response.status === 404) {
      notFound();
    }

    throw new Error("Failed to fetch video");
  }

  const video: VideoResponse = await response.json();

  const currentUser = await getCurrentUser();

  const uploadedAt = new Date(
    video.publishedAt ?? video.createdAt,
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="flex min-h-svh flex-col gap-24 pt-24 sm:gap-32 sm:pt-28">
      <Navbar />

      <Container className="flex max-w-screen-xl flex-col gap-12 sm:gap-16">
        <VideoPlayer
          videoId={id}
          youtubeId={video.youtubeId}
          title={video.title}
        />

        <VideoHeader
          title={video.title}
          collectionId={video.collectionId}
          collectionName={video.collectionName}
          views={video.viewCount}
          likes={video.likeCount}
          comments={video.commentCount}
          videoId={id}
          isSignedIn={!!currentUser}
          uploadedAt={uploadedAt}
          location="SRM Nagar, Kattankulathur, Tamil Nadu"
        >
          {video.description ? (
            <ExpandableText text={video.description} className="text-lg" />
          ) : (
            <p className="text-muted-foreground">
              No description for this film.
            </p>
          )}
        </VideoHeader>

        <Separator />

        <CommentsSection currentUser={currentUser} videoId={id} />
      </Container>

      <SiteFooter />
    </main>
  );
}
