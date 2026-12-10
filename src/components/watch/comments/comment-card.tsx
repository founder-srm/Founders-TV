"use client";

import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

interface CommentCardProps {
  author: {
    id: string;
    name: string;
    image?: string | null;
  };
  content: string;
  createdAt: string;
  isOwner?: boolean;
  onUpdate?: (editedContent: string) => Promise<void>;
  onDelete?: () => void;
  /** Position in the list, used to stagger the entrance. */
  index?: number;
}

function formatCommentDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

export function CommentCard({
  author,
  content,
  createdAt,
  isOwner = false,
  onUpdate,
  onDelete,
  index = 0,
}: CommentCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(content);
  const [saving, setSaving] = useState(false);

  async function save() {
    if (!onUpdate) return;
    try {
      setSaving(true);
      await onUpdate(editedContent.trim());
      setIsEditing(false);
    } catch {
      console.error("Unable to save comment");
    } finally {
      setSaving(false);
    }
  }

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      className="flex gap-4 py-6 animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out fill-mode-both motion-reduce:animate-none"
    >
      <Avatar size="lg">
        <AvatarImage src={author.image ?? undefined} alt="" />
        <AvatarFallback>{author.name.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-baseline gap-3">
            <span className="font-medium">{author.name}</span>
            <time
              dateTime={createdAt}
              className="text-xs text-muted-foreground"
            >
              {formatCommentDate(createdAt)}
            </time>
          </p>

          {isOwner && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Comment options"
                >
                  <MoreHorizontal />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => setIsEditing(true)}>
                    <Pencil />
                    Edit comment
                  </DropdownMenuItem>
                  <DropdownMenuItem variant="destructive" onClick={onDelete}>
                    <Trash2 />
                    Delete comment
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {isEditing ? (
          <div className="flex flex-col gap-3 animate-in fade-in duration-300 motion-reduce:animate-none">
            <Textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              maxLength={100}
              aria-label="Edit comment"
            />
            <div className="flex gap-2">
              <Button disabled={saving} onClick={save}>
                {saving && <Spinner data-icon="inline-start" />}
                Save comment
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setEditedContent(content);
                  setIsEditing(false);
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <p className="whitespace-pre-wrap leading-relaxed text-foreground/85">
            {content}
          </p>
        )}
      </div>
    </article>
  );
}
