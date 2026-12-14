import { cn } from '@/shared/lib/utils';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-control bg-surface-raised',
        className,
      )}
      aria-hidden="true"
    />
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-border py-10 px-4 text-center">
      <p className="text-sm font-medium text-content-primary">{title}</p>
      {description ? (
        <p className="mt-1 text-xs text-content-secondary">{description}</p>
      ) : null}
    </div>
  );
}
