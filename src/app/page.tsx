import Link from "next/link";
import { Suspense } from "react";

import { HeroSection } from "@/components/hero/hero-section";
import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { VideoGrid, VideoGridSkeleton } from "@/components/video/video-grid";
import { getLatestVideos } from "@/services/videos";

// Always render with fresh data instead of a build-time snapshot.
export const dynamic = "force-dynamic";

const GRID_TITLE = "Latest films";

async function LatestVideos() {
  const videos = await getLatestVideos();
  return (
    <VideoGrid
      title={GRID_TITLE}
      videos={videos.map((video) => ({ ...video, meta: video.collectionName }))}
      aside={
        <Button asChild variant="link" className="px-0">
          <Link href="/collections">All collections</Link>
        </Button>
      }
    />
  );
}

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col gap-24 sm:gap-32">
      <Navbar />
      <HeroSection />

      <Container>
        {/* The hero renders at once; the grid streams in behind a skeleton. */}
        <Suspense fallback={<VideoGridSkeleton title={GRID_TITLE} />}>
          <LatestVideos />
        </Suspense>
      </Container>

      <SiteFooter />
    </main>
  );
}
