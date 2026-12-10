"use client";

import { ChevronDown } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ExpandableTextProps {
  text: string;
  /** How many lines show before "Read more". */
  lines?: number;
  className?: string;
}

// Long prose that starts clipped, then opens to its full height smoothly.
export function ExpandableText({
  text,
  lines = 6,
  className,
}: ExpandableTextProps) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [heights, setHeights] = useState<{ collapsed: number; full: number }>();

  // Measure the clipped and full heights so the change can be animated.
  useLayoutEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const measure = () => {
      const lineHeight = Number.parseFloat(
        getComputedStyle(element).lineHeight,
      );
      setHeights({ collapsed: lineHeight * lines, full: element.scrollHeight });
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [lines]);

  const collapsible = heights ? heights.full > heights.collapsed + 1 : false;
  const clipped = collapsible && !expanded;

  return (
    <div className="flex flex-col items-start gap-4">
      <div
        className={cn(
          "overflow-hidden transition-[max-height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          // Fade the last visible line out while clipped.
          clipped && "mask-b-from-40%",
        )}
        style={
          heights && collapsible
            ? { maxHeight: expanded ? heights.full : heights.collapsed }
            : undefined
        }
      >
        <p
          ref={textRef}
          className={cn(
            "whitespace-pre-wrap leading-relaxed text-muted-foreground",
            // Until measured, clamp in CSS so the full text never flashes.
            !heights && "line-clamp-6",
            className,
          )}
        >
          {text}
        </p>
      </div>

      {collapsible && (
        <Button
          variant="link"
          className="px-0"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Show less" : "Read more"}
          <ChevronDown
            data-icon="inline-end"
            className={cn(
              "transition-transform duration-500 ease-out motion-reduce:transition-none",
              expanded && "rotate-180",
            )}
          />
        </Button>
      )}
    </div>
  );
}
