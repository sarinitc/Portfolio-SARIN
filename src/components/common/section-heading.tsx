import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className,
  align = "left",
  as = "h2",
}: SectionHeadingProps) {
  const Heading = as;

  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</p>
      ) : null}
      <Heading id={id} className={cn("section-title text-balance", eyebrow && "mt-4")}>
        {title}
      </Heading>
      {description ? (
        <p className="text-muted-foreground mt-4 max-w-prose text-[0.95rem] leading-7 text-pretty sm:text-base sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}
