import { CalendarDays, Film } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { CollectionSummary } from "@/services/collections";

export function CollectionCard({ collection }: { collection: CollectionSummary }) {
	const { id, name, description, thumbnail, eventType, date, videoCount } =
		collection;

	return (
		<Link
			href={`/collections/${id}`}
			className="group block h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
		>
			<Card className="h-full pt-0 transition-shadow group-hover:ring-foreground/25">
				<div className="relative aspect-video overflow-hidden bg-muted">
					{thumbnail ? (
						<Image
							src={thumbnail}
							alt={name}
							fill
							sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
							className="object-cover transition-transform duration-500 group-hover:scale-105"
						/>
					) : (
						<div className="flex size-full items-center justify-center text-muted-foreground">
							<Film className="size-10" />
						</div>
					)}
				</div>

				<CardHeader>
					<CardTitle className="line-clamp-1 text-lg font-semibold">
						{name}
					</CardTitle>
					{description && (
						<CardDescription className="line-clamp-2">
							{description}
						</CardDescription>
					)}
				</CardHeader>

				<CardContent className="mt-auto flex flex-wrap gap-2">
					<Badge variant="secondary">
						<Film data-icon="inline-start" />
						{videoCount} {videoCount === 1 ? "video" : "videos"}
					</Badge>
					{eventType && <Badge variant="outline">{eventType}</Badge>}
					{date && (
						<Badge variant="outline">
							<CalendarDays data-icon="inline-start" />
							{date.toLocaleDateString("en-IN", {
								month: "short",
								year: "numeric",
							})}
						</Badge>
					)}
				</CardContent>
			</Card>
		</Link>
	);
}

export function CollectionCardSkeleton() {
	return (
		<Card className="pt-0">
			<Skeleton className="aspect-video w-full rounded-none" />
			<CardHeader>
				<Skeleton className="h-6 w-2/3" />
				<Skeleton className="h-4 w-full" />
			</CardHeader>
			<CardContent className="flex gap-2">
				<Skeleton className="h-5 w-20 rounded-full" />
				<Skeleton className="h-5 w-16 rounded-full" />
			</CardContent>
		</Card>
	);
}
