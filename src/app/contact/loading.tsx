export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

      {/* Text Animation */}
      <p className="mt-4 text-lg font-medium text-gray-700 animate-pulse">
        ⏳ Loading dashboard...
      </p>
    </div>
  );
}
