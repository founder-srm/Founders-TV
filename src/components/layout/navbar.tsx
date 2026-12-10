"use client";

import { UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, ViewTransition } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { underlineLinkClassName } from "./underline-link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  // Transparent over the hero, solid once the page scrolls under it.
  // Slides away while scrolling down and returns as soon as you scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 160 && y > lastScrollY.current);
      lastScrollY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // Named so it stays put while the page beneath it crossfades.
    <ViewTransition name="site-header">
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[translate,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          scrolled && "border-border bg-background/85 backdrop-blur-md",
          // Keyboard focus inside a hidden bar brings it back.
          hidden && "-translate-y-full focus-within:translate-y-0",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-6">
          <div className="flex items-center gap-7 sm:gap-12">
            <Link
              href="/"
              aria-label="Founders TV home"
              className="group flex shrink-0 items-center gap-2.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Image
                src="/FCLogo.svg"
                alt=""
                width={20}
                height={20}
                className="transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none"
              />
              <span className="hidden font-serif text-2xl leading-none text-foreground sm:inline">
                Founders TV
              </span>
            </Link>

            <nav aria-label="Main" className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={
                    isActive(pathname, link.href) ? "page" : undefined
                  }
                  className={underlineLinkClassName}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Button
            asChild
            variant="ghost"
            size="icon-lg"
            className="rounded-full"
          >
            <Link href="/profile" aria-label="Your profile">
              <UserRound />
            </Link>
          </Button>
        </Container>
      </header>
    </ViewTransition>
  );
}
