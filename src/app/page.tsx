import { Suspense } from "react";

import { HeroSection } from "@/components/hero/hero-section";
import { Navbar } from "@/components/layout/navbar";
import { VideoGrid, VideoGridSkeleton } from "@/components/video/video-grid";
import { getLatestVideos } from "@/services/videos";

// Always render with fresh data instead of a build-time snapshot.
export const dynamic = "force-dynamic";

const GRID_TITLE = "Watch More";

async function LatestVideos() {
	const videos = await getLatestVideos();
	return <VideoGrid title={GRID_TITLE} videos={videos} />;
}

export default function Home() {
	return (
		<main className="flex min-h-screen flex-col pt-16 sm:pt-18">
			<Navbar />
			<HeroSection />

			<div className="w-full px-4 sm:px-8 lg:px-14">
				{/* The hero and heading render at once; the grid streams in behind a skeleton. */}
				<Suspense fallback={<VideoGridSkeleton title={GRID_TITLE} />}>
					<LatestVideos />
				</Suspense>
			</div>
		</main>
	);
}
