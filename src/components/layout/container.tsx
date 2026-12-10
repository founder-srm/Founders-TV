import { cn } from "@/lib/utils";

// The page's horizontal frame: one max width and gutter for every page.
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-screen-2xl px-5 sm:px-10 lg:px-16",
        className,
      )}
      {...props}
    />
  );
}
