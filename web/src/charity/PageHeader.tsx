import { cn } from "@/lib/utils";

interface Props {
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

const PageHeader = ({ title, description, className, children }: Props) => {
  return (
    <div className={cn("mb-10", className)}>
      <div className="charity-section-divider mb-4" />
      <h1 className="charity-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h1>
      {description && <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>}
      {children}
    </div>
  );
};

export default PageHeader;
