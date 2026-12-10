// YouTube serves a set of thumbnails for every video, so we never store or host our own.
// hqdefault (480×360) always exists; maxresdefault only exists for HD uploads.
export type YouTubeThumbnailQuality =
	| "mqdefault"
	| "hqdefault"
	| "sddefault"
	| "maxresdefault";

export function youtubeThumbnailUrl(
	youtubeId: string,
	quality: YouTubeThumbnailQuality = "hqdefault",
) {
	return `https://i.ytimg.com/vi/${encodeURIComponent(youtubeId)}/${quality}.jpg`;
}
