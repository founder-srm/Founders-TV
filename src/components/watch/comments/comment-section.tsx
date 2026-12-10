"use client";

import axios from "axios";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { CommentCard } from "./comment-card";
import { CommentInput } from "./comment-input";

interface User {
  id?: string;
  name: string;
  image?: string | null;
}

interface ApiComment {
  id: string;
  body: string;
  createdAt: string;
  updatedAt: string;
  videoId: string;
  userId: string;
  userName: string;
  userImage?: string | null;
}

export interface Comment {
  id: string;

  author: {
    id: string;
    name: string;
    image?: string | null;
  };

  content: string;

  createdAt: string;

  isOwner?: boolean;
}

interface CommentsSectionProps {
  currentUser?: User | null;
  videoId: string;
  onDeleteComment?: (commentId: string) => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

async function fetchComments(videoId: string): Promise<ApiComment[]> {
  try {
    const response = await axios.get(`/api/videos/${videoId}/comments`);

    return response.data;
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
}

async function handleSubmitComment(body: string, videoId: string) {
  try {
    const response = await axios.post(`/api/videos/${videoId}/comments`, {
      body,
    });

    return response.data;
  } catch (error) {
    console.error("Error submitting comment:", error);
    return null;
  }
}

export function CommentsSection({
  currentUser,
  videoId,
  onDeleteComment,
  onLoadMore,
  hasMore = false,
}: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadComments() {
      setIsLoading(true);

      const data = await fetchComments(videoId);

      const formattedComments: Comment[] = data.map((comment) => ({
        id: comment.id,

        author: {
          id: comment.userId,
          name: comment.userName,
          image: comment.userImage ?? null,
        },

        content: comment.body,

        createdAt: comment.createdAt,

        isOwner: currentUser?.id === comment.userId,
      }));

      setComments(formattedComments);
      setIsLoading(false);
    }

    loadComments();
  }, [videoId, currentUser?.id]);

  async function submitComment(body: string) {
    if (!body.trim()) {
      return null;
    }

    const created = await handleSubmitComment(body, videoId);

    if (!created) {
      return null;
    }

    /*
     * The POST endpoint currently returns only the newly
     * inserted comment. The GET endpoint returns the joined
     * user information we need, so simply refetch after
     * creation.
     */
    const data = await fetchComments(videoId);

    const formattedComments: Comment[] = data.map((comment) => ({
      id: comment.id,

      author: {
        id: comment.userId,
        name: comment.userName,
        image: comment.userImage ?? null,
      },

      content: comment.body,

      createdAt: comment.createdAt,

      isOwner: currentUser?.id === comment.userId,
    }));

    setComments(formattedComments);

    return created;
  }

  return (
    <section className="flex w-full max-w-3xl flex-col gap-10">
      <div className="flex items-baseline gap-4">
        <h2 className="font-serif text-4xl leading-none sm:text-5xl">
          Discussion
        </h2>
        {!isLoading && (
          <span className="text-sm text-muted-foreground">
            {comments.length} {comments.length === 1 ? "comment" : "comments"}
          </span>
        )}
      </div>

      {currentUser ? (
        <CommentInput user={currentUser} onSubmit={submitComment} />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border px-5 py-4">
          <p className="text-sm text-muted-foreground">
            Sign in to join the discussion.
          </p>
          <Button asChild variant="outline">
            <Link href="/auth/sign-in">Sign in</Link>
          </Button>
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col gap-8" aria-busy="true">
          <span className="sr-only">Loading comments…</span>
          {["comment-skeleton-1", "comment-skeleton-2"].map((key) => (
            <div key={key} className="flex gap-4">
              <Skeleton className="size-9 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <Empty className="border animate-in fade-in duration-500 motion-reduce:animate-none">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MessageCircle />
            </EmptyMedia>
            <EmptyTitle>No comments yet</EmptyTitle>
            <EmptyDescription>
              Start the discussion about this film.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex flex-col">
          {comments.map((comment, index) => (
            <Fragment key={comment.id}>
              {index > 0 && <Separator />}
              <CommentCard
                {...comment}
                index={index}
                onDelete={() => onDeleteComment?.(comment.id)}
              />
            </Fragment>
          ))}
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center">
          <Button variant="outline" size="xl" onClick={onLoadMore}>
            Load more comments
          </Button>
        </div>
      )}
    </section>
  );
}
