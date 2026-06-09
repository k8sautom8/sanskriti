import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
  noPadding?: boolean;
}

const CharityPageShell = ({ children, className, narrow = false, noPadding = false }: Props) => {
  return (
    <div
      className={cn(
        "charity-page-shell mx-auto w-full",
        narrow ? "max-w-2xl" : "max-w-7xl",
        !noPadding && "px-4 py-8 sm:px-6 sm:py-12 lg:py-14",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default CharityPageShell;
