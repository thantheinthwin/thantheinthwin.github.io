import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import type { Series, SeriesNav } from "@/lib/series";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

interface SeriesProps {
  series: Series;
  nav: SeriesNav<PostMeta>;
}

// One segment per part: behind the reader, where they are, or ahead.
function Steps({ series, className }: { series: Series; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("grid gap-1", className)}
      style={{ gridTemplateColumns: `repeat(${series.total}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: series.total }, (_, i) => i + 1).map((part) => (
        <span
          key={part}
          className={cn(
            "h-0.5 rounded-full",
            part < series.part && "bg-muted-foreground",
            part === series.part && "bg-foreground",
            part > series.part && "bg-input",
          )}
        />
      ))}
    </div>
  );
}

// Top of a post in a series. Phones get one line that opens into the parts
// (a native <details>, so it works without JavaScript); from lg it's a row of
// steps above the title. Only one of the two is ever displayed.
export function SeriesBar({ series, nav }: SeriesProps) {
  return (
    <nav aria-label={`Series: ${series.name}`}>
      <details className="group border-b pb-2 lg:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-xs [&::-webkit-details-marker]:hidden">
          <span className="shrink-0 font-semibold">
            Part {series.part} of {series.total}
          </span>
          <span className="min-w-0 flex-1 truncate text-muted-foreground">{series.name}</span>
          <ChevronDown
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
          />
        </summary>
        <Steps series={series} />
        <ol className="-mx-5 mt-2 border-t bg-card">
          {nav.slots.map(({ part, post }) => {
            const isCurrent = part === series.part;
            const row = "relative flex min-h-11 items-start gap-2.5 border-t border-border/50 px-5 py-3 text-sm leading-5 first:border-t-0";
            return (
              <li key={part}>
                {isCurrent || !post ? (
                  <span
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(row, isCurrent ? "text-foreground" : "text-muted-foreground")}
                  >
                    {isCurrent && (
                      <span aria-hidden="true" className="absolute inset-y-3 left-0 w-0.5 bg-foreground" />
                    )}
                    <span className="w-5 shrink-0 font-mono text-xs leading-5 text-muted-foreground">{pad(part)}</span>
                    <span>{post ? post.title : `Part ${part} · Coming soon`}</span>
                  </span>
                ) : (
                  <Link href={`/blogs/${post.slug}`} className={cn(row, "text-muted-foreground transition-colors hover:text-foreground")}>
                    <span className="w-5 shrink-0 font-mono text-xs leading-5">{pad(part)}</span>
                    <span className="underline decoration-border underline-offset-4">{post.title}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </details>

      <div className="hidden lg:block">
        <p className="mb-2 text-xs text-muted-foreground">
          {series.name} · Part {series.part} of {series.total}
        </p>
        <ol
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${series.total}, minmax(0, 1fr))` }}
        >
          {nav.slots.map(({ part, post }) => {
            const isCurrent = part === series.part;
            const step = cn(
              "flex gap-1.5 border-t-2 pt-2 text-xs leading-4",
              part < series.part && "border-muted-foreground",
              isCurrent && "border-foreground font-medium text-foreground",
              part > series.part && "border-input",
              !isCurrent && "text-muted-foreground",
            );
            const label = (
              <>
                <span className="shrink-0 font-mono text-[10px] leading-4">{pad(part)}</span>
                <span>{post ? post.title : "Coming soon"}</span>
              </>
            );
            return (
              <li key={part} className="min-w-0">
                {isCurrent || !post ? (
                  <span aria-current={isCurrent ? "page" : undefined} className={step}>
                    {label}
                  </span>
                ) : (
                  <Link href={`/blogs/${post.slug}`} className={cn(step, "min-h-11 transition-colors hover:text-foreground")}>
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

const half = "grid min-h-16 content-start gap-1 rounded border p-3";
const dir = "flex items-center gap-1 font-mono text-[10px] uppercase tracking-wide text-muted-foreground";

// End of a post in a series: Previous and Next as two equal halves, then the
// same progress strip. A missing half stays as an empty outline so Next
// always sits on the right.
export function SeriesPrevNext({ series, nav, teaser }: SeriesProps & { teaser?: string }) {
  const { previous, next, nextComingSoon, isLast, first } = nav;

  return (
    <nav aria-label={`More from ${series.name}`} className="mt-10 grid gap-3">
      <div className="grid grid-cols-2 gap-2">
        {previous ? (
          <Link href={`/blogs/${previous.slug}`} rel="prev" className={cn(half, "group transition-colors hover:border-muted-foreground")}>
            <span className={dir}>
              <ArrowLeft aria-hidden="true" className="size-3" />
              Previous · Part {series.part - 1}
            </span>
            <span className="text-sm leading-5 text-foreground/80 group-hover:text-foreground">{previous.title}</span>
          </Link>
        ) : (
          <div aria-hidden="true" className={cn(half, "border-dashed border-sidebar-border")} />
        )}

        {next ? (
          <Link href={`/blogs/${next.slug}`} rel="next" className={cn(half, "group bg-card text-right transition-colors hover:border-muted-foreground")}>
            <span className={cn(dir, "justify-end")}>
              Next · Part {series.part + 1}
              <ArrowRight aria-hidden="true" className="size-3" />
            </span>
            <span className="text-sm font-semibold leading-5">{next.title}</span>
          </Link>
        ) : isLast && first && series.part > 1 ? (
          <Link href={`/blogs/${first.slug}`} className={cn(half, "group bg-card text-right transition-colors hover:border-muted-foreground")}>
            <span className={cn(dir, "justify-end")}>Series complete</span>
            <span className="text-sm font-semibold leading-5">Start again from Part&nbsp;1</span>
          </Link>
        ) : nextComingSoon ? (
          <div className={cn(half, "bg-card text-right")}>
            <span className={cn(dir, "justify-end")}>Next · Part {series.part + 1}</span>
            <span className="text-sm leading-5 text-muted-foreground">Coming soon</span>
            {teaser && <span className="text-xs leading-5 text-muted-foreground">{teaser}</span>}
          </div>
        ) : (
          <div aria-hidden="true" className={cn(half, "border-dashed border-sidebar-border")} />
        )}
      </div>
      <Steps series={series} />
    </nav>
  );
}
