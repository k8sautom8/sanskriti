import { cn } from "@/lib/utils";
import { CHARITY_DOMAIN, CHARITY_NAME } from "./constants";

interface Props {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

const CharityLogo = ({ className, showText = true, size = "md" }: Props) => {
  const sizeClasses = {
    sm: "size-8 text-sm",
    md: "size-10 text-base",
    lg: "size-14 text-xl",
  };

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 font-bold text-white shadow-md ring-2 ring-primary/20",
          sizeClasses[size],
        )}
      >
        <span className="drop-shadow-sm">ॐ</span>
      </div>
      {showText && (
        <div className="min-w-0">
          <p className="charity-heading truncate text-base font-bold tracking-tight text-foreground">{CHARITY_NAME}</p>
          <p className="truncate text-xs text-muted-foreground">{CHARITY_DOMAIN}</p>
        </div>
      )}
    </div>
  );
};

export default CharityLogo;
