import { cn } from "@/lib/utils";

const MemoDetailSkeleton = ({ className }: { className?: string }) => {
  return (
    <div className={cn("mx-auto w-full max-w-2xl animate-pulse space-y-4 px-4 sm:px-6", className)}>
      <div className="h-8 w-32 rounded-lg bg-muted" />
      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-muted" />
          <div className="space-y-2">
            <div className="h-4 w-28 rounded bg-muted" />
            <div className="h-3 w-20 rounded bg-muted" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-5/6 rounded bg-muted" />
          <div className="h-4 w-2/3 rounded bg-muted" />
        </div>
        <div className="h-48 w-full rounded-xl bg-muted" />
      </div>
    </div>
  );
};

export default MemoDetailSkeleton;
