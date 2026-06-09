import { cn } from "@/lib/utils";

interface Props {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

const SectionHeading = ({ title, subtitle, align = "center", className }: Props) => {
  return (
    <div className={cn("mb-10", align === "center" && "text-center", className)}>
      <div className={cn("charity-section-divider mb-4", align === "center" && "mx-auto")} />
      <h2 className="charity-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-muted-foreground sm:text-lg">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
