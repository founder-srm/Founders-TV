import Image from "next/image";
import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import { Container } from "./container";
import { underlineLinkClassName } from "./underline-link";

// Both drawn at the same height; the Founders Club SVG is tightly cropped,
// so its mark matches the DEI emblem instead of floating in padding.
const logos = [
  { src: "/FCLogo.svg", alt: "Founders Club", width: 2015, height: 3098 },
  { src: "/dei-emblem.png", alt: "DEI", width: 525, height: 512 },
];

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/profile", label: "Profile" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto pb-12">
      <Container className="flex flex-col gap-10">
        <Separator />
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-6">
            <ul aria-label="Organisers" className="flex items-center gap-5">
              {logos.map((logo) => (
                <li key={logo.src}>
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    className="h-16 w-auto transition-[translate,scale] duration-300 ease-out hover:-translate-y-1 hover:scale-105 motion-reduce:transition-none"
                  />
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2">
              <p className="font-serif text-3xl leading-none">Founders TV</p>
              <p className="text-sm text-muted-foreground">
                Films from every Founders Club event.
              </p>
            </div>
          </div>

          <nav aria-label="Footer" className="flex gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={underlineLinkClassName}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Founders Club
        </p>
      </Container>
    </footer>
  );
}
