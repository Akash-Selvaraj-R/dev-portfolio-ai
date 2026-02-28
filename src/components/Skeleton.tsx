"use client";

export function Skeleton({ className }: { className?: string }) {
    return (
        <div className={`animate-pulse rounded-md bg-secondary/20 ${className}`} />
    );
}

export function RepoCardSkeleton() {
    return (
        <div className="p-4 border border-border rounded-xl bg-card">
            <div className="flex items-center justify-between mb-4">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-6 w-6 rounded-full" />
            </div>
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-2/3 mb-4" />
            <div className="flex gap-2">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
            </div>
        </div>
    );
}
