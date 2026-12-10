// A text link whose hairline underline draws in from the left on hover and
// stays drawn for the current page (pass `data-active` / aria-current).
export const underlineLinkClassName = [
  "relative w-fit rounded-sm text-sm outline-none transition-colors duration-300",
  "text-muted-foreground hover:text-foreground focus-visible:text-foreground",
  "aria-[current=page]:text-foreground",
  "after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current",
  "after:transition-transform after:duration-300 after:ease-out",
  "hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=page]:after:scale-x-100",
  "motion-reduce:after:transition-none",
].join(" ");
