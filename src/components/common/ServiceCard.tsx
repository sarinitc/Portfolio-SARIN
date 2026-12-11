import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  CodeXml,
  Database,
  Rocket,
  Server,
  ShieldCheck,
  Webhook,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type { ServiceIcon } from "@/types/portfolio";

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  server: Server,
  layout: CodeXml,
  api: Webhook,
  security: ShieldCheck,
  database: Database,
  deployment: Rocket,
};

type ServiceCardProps = {
  icon: ServiceIcon;
  title: string;
  description: string;
  technologies?: readonly string[];
  className?: string;
};

export function ServiceCard({
  icon,
  title,
  description,
  technologies,
  className,
}: ServiceCardProps) {
  const Icon = serviceIcons[icon];

  return (
    <article className={cn("portfolio-card group flex h-full flex-col p-5 sm:p-6", className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="icon-tile">
          <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <ArrowUpRight
          className="text-muted-foreground/45 group-hover:text-primary mt-1 size-4 -translate-x-1 translate-y-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0"
          aria-hidden="true"
        />
      </div>

      <h3 className="mt-5 text-base leading-snug font-semibold tracking-tight text-balance sm:text-lg">
        {title}
      </h3>
      <div className="flex-1">
        <p className="text-muted-foreground mt-2 text-sm leading-6">{description}</p>
      </div>

      {technologies?.length ? (
        <ul className="border-border/70 mt-5 flex flex-wrap gap-1.5 border-t pt-4">
          {technologies.map((technology) => (
            <li key={technology} className="chip">
              {technology}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
