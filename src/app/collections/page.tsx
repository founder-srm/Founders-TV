import type { Metadata } from "next";
import { Suspense } from "react";

import {
  CollectionGrid,
  CollectionGridSkeleton,
} from "@/components/collections/collection-grid";
import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { Separator } from "@/components/ui/separator";
import { getCollectionsWithVideoCount } from "@/services/collections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections · Founders TV",
  description: "Browse Founders Club events, workshops and highlights.",
};

async function CollectionList() {
  const collections = await getCollectionsWithVideoCount();
  return <CollectionGrid collections={collections} />;
}

export default function CollectionsPage() {
  return (
    <main className="flex min-h-svh flex-col gap-24 pt-36 sm:pt-44">
      <Navbar />

      <Container className="flex flex-col gap-12 sm:gap-16">
        <header className="flex flex-col gap-6">
          <h1 className="font-serif text-6xl leading-[0.85] tracking-tight sm:text-9xl">
            Collections
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            Every Founders Club event, with its films in one place.
          </p>
        </header>

        <Separator />

        <Suspense fallback={<CollectionGridSkeleton />}>
          <CollectionList />
        </Suspense>
      </Container>

      <SiteFooter />
    </main>
  );
}
