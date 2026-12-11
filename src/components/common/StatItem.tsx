import { cn } from "@/lib/utils";

type StatItemProps = {
  value: string;
  label: string;
  className?: string;
};

export function StatItem({ value, label, className }: StatItemProps) {
  return (
    <div className={cn("flex flex-col items-center px-2 text-center", className)}>
      <span className="text-primary text-2xl font-bold tracking-tight sm:text-3xl">{value}</span>
      <span className="text-muted-foreground mt-1 text-[11px] leading-4 font-medium sm:text-xs">
        {label}
      </span>
    </div>
  );
}
