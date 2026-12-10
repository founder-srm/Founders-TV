"use client";

import axios from "axios";
import { Check, Heart, Share2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface VideoHeaderProps {
  title: string;
  collectionId: string | null;
  collectionName: string | null;
  views: number;
  likes: number;
  comments: number;
  videoId: string;
  isSignedIn: boolean;
  uploadedAt: string;
  location?: string;
  /** The film's description, shown under the title. */
  children?: React.ReactNode;
}

export function VideoHeader({
  title,
  collectionId,
  collectionName,
  views,
  likes,
  comments,
  videoId,
  isSignedIn,
  uploadedAt,
  location,
  children,
}: VideoHeaderProps) {
  const router = useRouter();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [pending, setPending] = useState(false);
  const [copied, setCopied] = useState(false);

  // Ask the API whether the signed-in user has already liked this video.
  useEffect(() => {
    if (!isSignedIn) {
      setLiked(false);
      return;
    }

    let cancelled = false;

    axios
      .get<{ liked: boolean }>(`/api/videos/${videoId}/like`)
      .then((response) => {
        if (!cancelled) setLiked(response.data.liked);
      })
      .catch((error) => {
        console.error("Error fetching like status:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [videoId, isSignedIn]);

  async function toggleLike() {
    if (!isSignedIn) {
      router.push("/auth/sign-in");
      return;
    }

    if (pending) return;

    const nextLiked = !liked;

    // Optimistic update, rolled back if the request fails.
    setPending(true);
    setLiked(nextLiked);
    setLikeCount((count) => count + (nextLiked ? 1 : -1));

    try {
      if (nextLiked) {
        await axios.post(`/api/videos/${videoId}/like`);
      } else {
        await axios.delete(`/api/videos/${videoId}/like`);
      }
    } catch (error) {
      console.error("Error updating like:", error);
      setLiked(!nextLiked);
      setLikeCount((count) => count + (nextLiked ? -1 : 1));
    } finally {
      setPending(false);
    }
  }

  // Use the native share sheet where there is one, otherwise copy the link.
  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The user closed the share sheet; nothing to do.
    }
  }

  const stats = [
    { label: "Released", value: uploadedAt },
    { label: "Views", value: views.toLocaleString("en-IN") },
    { label: "Likes", value: likeCount.toLocaleString("en-IN") },
    { label: "Comments", value: comments.toLocaleString("en-IN") },
    { label: "Location", value: location },
  ].filter((stat) => stat.value);

  return (
    <section className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="flex flex-col gap-8 lg:col-span-8">
        <div className="flex flex-col gap-4">
          {collectionId && collectionName && (
            <Link
              href={`/collections/${collectionId}`}
              className="w-fit rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {collectionName}
            </Link>
          )}
          <h1 className="font-serif text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl">
            {title}
          </h1>
        </div>
        {children}
      </div>

      <aside className="flex flex-col gap-8 lg:col-span-4 lg:col-start-9">
        <div className="flex flex-wrap gap-3">
          <Button
            size="xl"
            variant={liked ? "default" : "outline"}
            onClick={toggleLike}
            disabled={pending}
            aria-pressed={liked}
          >
            {/* Re-keyed on change so the heart pops each time it's toggled. */}
            <Heart
              key={liked ? "liked" : "unliked"}
              data-icon="inline-start"
              className={cn(
                "animate-in duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:animate-none",
                liked ? "fill-current zoom-in-50" : "zoom-in-90",
              )}
            />
            {liked ? "Liked" : "Like"}
          </Button>
          <Button size="xl" variant="outline" onClick={share}>
            {copied ? (
              <Check
                key="copied"
                data-icon="inline-start"
                className="animate-in zoom-in-50 duration-300 motion-reduce:animate-none"
              />
            ) : (
              <Share2
                key="share"
                data-icon="inline-start"
                className="animate-in fade-in duration-300 motion-reduce:animate-none"
              />
            )}
            <span
              key={copied ? "copied" : "share"}
              className="animate-in fade-in slide-in-from-bottom-1 duration-300 motion-reduce:animate-none"
            >
              {copied ? "Link copied" : "Share"}
            </span>
          </Button>
        </div>

        <dl className="flex flex-col">
          {stats.map((stat, index) => (
            <Fragment key={stat.label}>
              {index > 0 && <Separator />}
              <div className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                {/* Values that change (the like count) roll in when they update. */}
                <dd
                  key={stat.value}
                  className="text-right text-sm animate-in fade-in slide-in-from-bottom-1 duration-300 motion-reduce:animate-none"
                >
                  {stat.value}
                </dd>
              </div>
            </Fragment>
          ))}
        </dl>
      </aside>
    </section>
  );
}
