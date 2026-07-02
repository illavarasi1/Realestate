export function Loader({ size = 12 }) {
  return (
    <div className="flex justify-center items-center py-16">
      <div
        className="animate-spin rounded-full border-4 border-t-transparent"
        style={{
          width: size * 4,
          height: size * 4,
          borderColor: "#2962ff",
          borderTopColor: "transparent",
        }}
      />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="h-44 bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="h-5 bg-gray-200 rounded w-1/3" />
      </div>
    </div>
  );
}

export function EmptyState({
  icon = "🏠",
  title = "No data found",
  desc = "",
}) {
  return (
    <div className="text-center py-16 text-gray-400">
      <div className="text-5xl mb-3">{icon}</div>
      <p className="text-lg font-semibold text-gray-600">{title}</p>
      {desc && <p className="text-sm mt-1">{desc}</p>}
    </div>
  );
}

export function ErrorPage({ message = "Something went wrong" }) {
  return (
    <div className="text-center py-24">
      <div className="text-6xl mb-4">⚠️</div>
      <h2 className="text-2xl font-bold text-gray-700 mb-2">Oops!</h2>
      <p className="text-gray-500">{message}</p>
    </div>
  );
}
