import { cn } from "@/lib/utils";

export function BrandLogo({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "h-9 w-9 rounded-[11px]"
      : size === "lg"
        ? "h-12 w-12 rounded-[14px]"
        : "h-10 w-10 rounded-[12px]";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-obsidian shadow-gold ring-1 ring-gold/45",
        dims,
        className,
      )}
    >
      <img
        src="/icon-192.png"
        alt=""
        width={192}
        height={192}
        decoding="async"
        className="h-full w-full object-cover"
      />
    </span>
  );
}
