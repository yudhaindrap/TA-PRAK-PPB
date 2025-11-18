export default function SkeletonCard({ lines = 3 }) {
  return (
    <div className="bg-white shadow rounded-lg p-3 animate-pulse">
      <div className="h-40 bg-gray-200 rounded mb-3"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
    </div>
  );
}
