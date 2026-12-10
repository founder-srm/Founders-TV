import { ImageOff } from "lucide-react";
import Image from "next/image";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface ThumbnailSkeletonProps {
	/** "loading" pulses with the club logo; "error" stays still with a broken-image icon. */
	state?: "loading" | "error";
	className?: string;
}

// Placeholder shown in place of a video thumbnail until the image arrives.
export function ThumbnailSkeleton({
	state = "loading",
	className,
}: ThumbnailSkeletonProps) {
	const isError = state === "error";

	return (
		<Skeleton
			className={cn(
				"flex aspect-video w-full flex-col items-center justify-center gap-2 text-muted-foreground",
				isError && "animate-none",
				className,
			)}
		>
			{isError ? (
				<ImageOff className="size-7" />
			) : (
				<Image
					src="/FCLogo.svg"
					alt=""
					width={28}
					height={28}
					className="opacity-60"
				/>
			)}
			<span className="text-xs font-medium">
				{isError ? "Thumbnail unavailable" : "Loading…"}
			</span>
		</Skeleton>
	);
}
