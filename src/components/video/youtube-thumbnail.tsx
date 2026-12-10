"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { youtubeThumbnailUrl } from "@/lib/youtube";
import { ThumbnailSkeleton } from "./thumbnail-skeleton";

interface YouTubeThumbnailProps {
	youtubeId: string;
	title: string;
	/** Classes for the outer frame, e.g. rounding. */
	className?: string;
	/** Classes for the image itself, e.g. a hover zoom. */
	imageClassName?: string;
}

type Status = "loading" | "loaded" | "error";

export function YouTubeThumbnail({
	youtubeId,
	title,
	className,
	imageClassName,
}: YouTubeThumbnailProps) {
	const imageRef = useRef<HTMLImageElement>(null);
	const [status, setStatus] = useState<Status>("loading");

	// A cached image can finish loading before React hydrates, in which case
	// onLoad never fires. Check once on mount so the skeleton doesn't stick.
	useEffect(() => {
		const image = imageRef.current;
		if (image?.complete) {
			setStatus(image.naturalWidth > 0 ? "loaded" : "error");
		}
	}, []);

	return (
		<div
			className={cn(
				"relative aspect-video w-full overflow-hidden bg-muted",
				className,
			)}
		>
			{status !== "loaded" && (
				<ThumbnailSkeleton
					state={status === "error" ? "error" : "loading"}
					className="absolute inset-0 rounded-none"
				/>
			)}

			{/* Loaded straight from YouTube's CDN; it already serves sized JPEGs. */}
			<Image
				ref={imageRef}
				src={youtubeThumbnailUrl(youtubeId)}
				alt={title}
				fill
				unoptimized
				onLoad={() => setStatus("loaded")}
				onError={() => setStatus("error")}
				className={cn(
					"object-cover transition-[opacity,transform] duration-500",
					status === "loaded" ? "opacity-100" : "opacity-0",
					imageClassName,
				)}
			/>
		</div>
	);
}
