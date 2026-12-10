import { Fragment } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

interface ProfileHeaderProps {
  name: string;
  email: string;
  image?: string | null;
}

// Who is signed in: avatar, name set large, and email.
export function ProfileHeader({ name, email, image }: ProfileHeaderProps) {
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <header className="flex items-center gap-6">
      <Avatar className="size-20 shrink-0 sm:size-24">
        <AvatarImage src={image ?? undefined} alt="" />
        <AvatarFallback className="font-serif text-4xl">
          {initial}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-col gap-2">
        <h1 className="font-serif text-5xl leading-[0.9] tracking-tight break-words sm:text-6xl">
          {name}
        </h1>
        <p className="truncate text-muted-foreground">{email}</p>
      </div>
    </header>
  );
}

interface ProfileSectionProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

// A settings-style section: what it is on the left, its contents on the right.
export function ProfileSection({
  title,
  description,
  children,
}: ProfileSectionProps) {
  return (
    <section className="grid gap-6 py-12 md:grid-cols-3 md:gap-12">
      <div className="flex flex-col gap-2">
        <h2 className="font-serif text-3xl leading-none">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="md:col-span-2">{children}</div>
    </section>
  );
}

export function DetailList({
  details,
}: {
  details: { label: string; value: string }[];
}) {
  return (
    <dl className="flex flex-col">
      {details.map((detail, index) => (
        <Fragment key={detail.label}>
          {index > 0 && <Separator />}
          <div className="flex items-baseline justify-between gap-6 py-4 first:pt-0">
            <dt className="text-sm text-muted-foreground">{detail.label}</dt>
            <dd className="text-right break-all">{detail.value}</dd>
          </div>
        </Fragment>
      ))}
    </dl>
  );
}
