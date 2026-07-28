function SkeletonBlock({ className = "" }) {
  return <div className={`bg-sky-100 rounded-xl animate-pulse ${className}`} />;
}

export default function SkeletonLoader() {
  return (
    <div className="space-y-5 animate-fade-in">
      <SkeletonBlock className="h-48" />
      <SkeletonBlock className="h-64" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SkeletonBlock className="h-48" />
        <SkeletonBlock className="h-48" />
      </div>
      <SkeletonBlock className="h-40" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SkeletonBlock className="h-36" />
        <SkeletonBlock className="h-36" />
      </div>
      <SkeletonBlock className="h-28" />
    </div>
  );
}
