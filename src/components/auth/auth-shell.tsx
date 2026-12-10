import Image from "next/image";
import Link from "next/link";

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

// Split screen for sign-in and sign-up: an event still beside the form.
export function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="relative isolate hidden overflow-hidden lg:flex lg:items-end">
        <Image
          src="/images/SIH_Picture.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/40 to-background/10" />
        <div className="flex flex-col gap-4 p-16">
          <p className="font-serif text-7xl leading-[0.85]">Founders TV</p>
          <p className="max-w-sm text-foreground/80">
            Films from every Founders Club event.
          </p>
        </div>
      </div>

      <div className="flex flex-col px-5 py-8 sm:px-10">
        <Link
          href="/"
          aria-label="Founders TV home"
          className="flex w-fit items-center gap-2.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Image src="/FCLogo.svg" alt="" width={20} height={20} />
          <span className="font-serif text-2xl leading-none">Founders TV</span>
        </Link>

        <div className="flex flex-1 items-center justify-center py-16">
          <div className="flex w-full max-w-sm flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h1 className="font-serif text-5xl leading-none">{title}</h1>
              <p className="text-muted-foreground">{description}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
