"use client";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

import { Award, CalendarDays, Expand, ExternalLink } from "lucide-react";

import type { Locale } from "@/i18n/routing";

import type { Certificate } from "@/types/portfolio";

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type CertificateCardProps = {
  certificate: Certificate;
  /** Pre-formatted on the server so Node and the browser never disagree. */
  issuedAtLabel?: string;
};

export function CertificateCard({ certificate: c, issuedAtLabel }: CertificateCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Sections.certificates");
  const title = c.title[locale];

  return (
    <Dialog>
      <article className="portfolio-card group focus-within:border-primary/40 flex h-full flex-col overflow-hidden">
        <div className="relative">
          {c.image ? (
            <DialogTrigger asChild>
              <button
                type="button"
                className="group/preview from-primary/10 via-muted to-accent/25 relative block w-full cursor-zoom-in overflow-hidden bg-linear-to-br p-3 text-left focus-visible:outline-2 focus-visible:-outline-offset-4"
                aria-label={`${t("view")} · ${title}`}
              >
                <span
                  aria-hidden="true"
                  className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent)] opacity-30"
                />
                <span className="bg-background/60 ring-border/70 relative block aspect-[7/5] overflow-hidden rounded-lg shadow-sm ring-1">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 23rem, (min-width: 768px) 48vw, 100vw"
                    className="object-contain p-1.5 transition-transform duration-500 ease-out group-hover/preview:scale-[1.03] motion-reduce:group-hover/preview:scale-100"
                  />
                </span>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition duration-300 group-hover/preview:bg-slate-950/25 group-hover/preview:opacity-100 group-focus-visible/preview:bg-slate-950/25 group-focus-visible/preview:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/90 px-4 py-2 text-sm font-medium text-white shadow-lg backdrop-blur-sm">
                    <Expand className="size-4" aria-hidden="true" />
                    {t("view")}
                  </span>
                </span>
              </button>
            </DialogTrigger>
          ) : (
            <div className="from-primary/10 via-muted to-accent/25 flex aspect-[7/5] items-center justify-center bg-linear-to-br p-3">
              <Award className="text-muted-foreground size-12" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start gap-3">
            <span className="icon-tile size-11 rounded-xl">
              <Award className="size-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-base leading-snug font-semibold tracking-tight text-pretty">
                {title}
              </h3>
              <p className="text-primary mt-1 text-sm font-medium">{c.issuer}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {c.issuedAt && (
              <time dateTime={c.issuedAt} className="chip gap-1.5">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                {issuedAtLabel}
              </time>
            )}
            {c.skills.map((skill) => (
              <span key={skill.en} className="chip">
                {skill[locale]}
              </span>
            ))}
          </div>

          {(c.image || c.credentialUrl) && (
            <div className="border-border/70 mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-4">
              {c.image ? (
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="text-primary inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:underline"
                  >
                    <Expand className="size-4" aria-hidden="true" />
                    {t("view")}
                  </button>
                </DialogTrigger>
              ) : (
                <span />
              )}
              {c.credentialUrl && (
                <a
                  href={c.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-primary inline-flex items-center gap-1 text-xs font-medium transition-colors"
                >
                  {t("verify")}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </article>

      {c.image && (
        <DialogContent
          aria-describedby={undefined}
          className="w-fit max-w-[96vw] p-1 sm:max-w-[96vw]"
        >
          <DialogTitle className="sr-only">{title}</DialogTitle>
          <Image
            src={c.image}
            alt={title}
            width={2408}
            height={1760}
            unoptimized
            className="h-auto max-h-[92dvh] w-auto max-w-full object-contain"
          />
        </DialogContent>
      )}
    </Dialog>
  );
}
