"use client";

import { useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

interface CommentInputProps {
  user: {
    name: string;
    image?: string | null;
  };

  onSubmit: (comment: string) => Promise<unknown>;
}

const MAX_COMMENT_LENGTH = 100;

export function CommentInput({ user, onSubmit }: CommentInputProps) {
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!comment.trim()) return;

    try {
      setLoading(true);
      await onSubmit(comment.trim());
      setComment("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-4">
      <Avatar size="lg">
        <AvatarImage src={user.image ?? undefined} alt="" />
        <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>

      <div className="flex flex-1 flex-col gap-3">
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Add to the discussion"
          maxLength={MAX_COMMENT_LENGTH}
          aria-label="Your comment"
        />
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs text-muted-foreground">
            {comment.length}/{MAX_COMMENT_LENGTH}
          </span>
          <Button
            type="submit"
            disabled={loading || comment.trim().length === 0}
          >
            {loading && <Spinner data-icon="inline-start" />}
            Post comment
          </Button>
        </div>
      </div>
    </form>
  );
}
