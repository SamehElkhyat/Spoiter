export function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header Skeleton */}
        <div className="text-center mb-12">
          <div className="skeleton-shimmer h-10 w-64 mx-auto rounded-lg mb-4" />
          <div className="skeleton-shimmer h-5 w-96 mx-auto rounded-lg" />
        </div>

        {/* IP Badge Skeleton */}
        <div className="flex justify-center mb-10">
          <div className="skeleton-shimmer h-16 w-80 rounded-xl" />
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`card-glow rounded-lg p-6 ${i === 3 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="skeleton-shimmer h-10 w-10 rounded-lg" />
                <div className="skeleton-shimmer h-6 w-32 rounded-lg" />
              </div>
              <div className="space-y-4">
                {[...Array(4)].map((_, j) => (
                  <div key={j} className="flex justify-between">
                    <div className="skeleton-shimmer h-4 w-20 rounded" />
                    <div className="skeleton-shimmer h-4 w-32 rounded" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Map Skeleton */}
        <div className="mt-6">
          <div className="card-glow rounded-lg p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="skeleton-shimmer h-10 w-10 rounded-lg" />
              <div className="skeleton-shimmer h-6 w-32 rounded-lg" />
            </div>
            <div className="skeleton-shimmer h-64 w-full rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
