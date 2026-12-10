import { VideoCard, type VideoCardProps, VideoCardSkeleton } from "./video-card";

const gridClassName =
	"grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

interface VideoGridProps {
	title: string;
	videos: VideoCardProps[];
}

function VideoGridShell({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="w-full pb-24">
			<h2 className="mb-6 text-2xl font-semibold text-white sm:mb-10 sm:text-3xl">
				{title}
			</h2>
			{children}
		</section>
	);
}

export function VideoGrid({ title, videos }: VideoGridProps) {
	return (
		<VideoGridShell title={title}>
			{videos.length === 0 ? (
				<p className="text-neutral-400">No videos yet. Check back soon.</p>
			) : (
				<div className={gridClassName}>
					{videos.map((video) => (
						<VideoCard
							key={video.id}
							id={video.id}
							youtubeId={video.youtubeId}
							title={video.title}
							viewCount={video.viewCount}
						/>
					))}
				</div>
			)}
		</VideoGridShell>
	);
}

export function VideoGridSkeleton({
	title,
	count = 8,
}: {
	title: string;
	count?: number;
}) {
	return (
		<VideoGridShell title={title}>
			<div
				className={gridClassName}
				aria-busy="true"
			>
				<span className="sr-only">Loading videos…</span>
				{Array.from({ length: count }, (_, i) => `video-skeleton-${i}`).map(
					(key) => (
						<VideoCardSkeleton key={key} />
					),
				)}
			</div>
		</VideoGridShell>
	);
}
