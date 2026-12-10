import { Eye } from "lucide-react";
import Link from "next/link";

import { Skeleton } from "@/components/ui/skeleton";
import { ThumbnailSkeleton } from "./thumbnail-skeleton";
import { YouTubeThumbnail } from "./youtube-thumbnail";

export interface VideoCardProps {
	id: string;
	youtubeId: string;
	title: string;
	viewCount: number;
}

export function VideoCard({ id, youtubeId, title, viewCount }: VideoCardProps) {
	return (
		<Link href={`/video/${id}`} className="group block w-full">
			<YouTubeThumbnail
				youtubeId={youtubeId}
				title={title}
				className="rounded-2xl"
				imageClassName="group-hover:scale-105"
			/>

			<div className="mt-3 flex flex-col items-start gap-1">
				<h3 className="line-clamp-1 text-lg font-semibold text-white transition-colors group-hover:text-neutral-300 sm:text-xl">
					{title}
				</h3>

				<span className="flex items-center gap-1 text-sm text-neutral-400">
					<Eye className="size-4" />
					{viewCount.toLocaleString()} Views
				</span>
			</div>
		</Link>
	);
}

export function VideoCardSkeleton() {
	return (
		<div className="flex w-full flex-col gap-3">
			<ThumbnailSkeleton className="rounded-2xl" />
			<Skeleton className="h-6 w-3/4" />
			<Skeleton className="h-4 w-1/3" />
		</div>
	);
}
