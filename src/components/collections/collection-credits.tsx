import { Fragment } from "react";

import { ExpandableText } from "@/components/expandable-text";
import { Separator } from "@/components/ui/separator";

interface CollectionCreditsProps {
  description: string;
  details: { label: string; value: string }[];
}

// "About" prose beside a credits-style list of the event's facts.
export function CollectionCredits({
  description,
  details,
}: CollectionCreditsProps) {
  if (!description && details.length === 0) {
    return null;
  }

  return (
    <section className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <h2 className="font-serif text-4xl leading-none sm:text-5xl">
          About the event
        </h2>
        {description ? (
          <ExpandableText text={description} className="text-lg" />
        ) : (
          <p className="text-muted-foreground">
            No write-up for this event yet.
          </p>
        )}
      </div>

      {details.length > 0 && (
        <dl className="flex flex-col lg:col-span-4 lg:col-start-9">
          {details.map((detail, index) => (
            <Fragment key={detail.label}>
              {index > 0 && <Separator />}
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-sm text-muted-foreground">
                  {detail.label}
                </dt>
                <dd className="text-right">{detail.value}</dd>
              </div>
            </Fragment>
          ))}
        </dl>
      )}
    </section>
  );
}
