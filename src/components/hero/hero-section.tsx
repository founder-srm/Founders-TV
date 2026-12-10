import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

// The featured film, set like an opening title card over a full-bleed still.
const featured = {
  title: "Club Wars",
  summary:
    "Founders Club's flagship event, where every club on campus competes across a day of challenges.",
  href: "/video/1fff445e-c79d-48d1-95f7-a35663dbe17e",
  image: "/images/foundathon.jpg",
};

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[600px] w-full items-end overflow-hidden h-[92svh]">
      <Image
        src={featured.image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* Darken towards the bottom-left, where the title sits, and blend into the page. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/55 to-background/10" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/80 via-background/20 to-transparent" />

      <Container className="pb-16 sm:pb-24">
        <div className="flex max-w-3xl flex-col gap-8 animate-in fade-in slide-in-from-bottom-6 duration-1000 fill-mode-both motion-reduce:animate-none">
          <h1 className="font-serif text-[clamp(4.5rem,14vw,11rem)] leading-[0.82] tracking-tight text-balance">
            {featured.title}
          </h1>

          <p className="max-w-md text-base leading-relaxed text-foreground/80 sm:text-lg">
            {featured.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="xl">
              <Link href={featured.href}>
                <Play
                  data-icon="inline-start"
                  className="fill-current transition-transform duration-300 ease-out group-hover/button:scale-125 motion-reduce:transition-none"
                />
                Watch the film
              </Link>
            </Button>
            <Button asChild size="xl" variant="ghost">
              <Link href="/collections">Browse collections</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
