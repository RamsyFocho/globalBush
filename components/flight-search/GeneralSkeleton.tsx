const GeneralSkeleton = () => (
  <div className="bg-white p-4 rounded-lg shadow-sm animate-pulse">
    <div className="flex items-center space-x-3 mb-4">
      <div className="w-10 h-4 bg-gray-200 rounded"></div>
      <div className="flex-1">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>

    <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
    <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
    <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>

    <div className="grid grid-cols-2 gap-4">
      <div className="h-10 bg-gray-200 rounded"></div>
      <div className="h-10 bg-gray-200 rounded"></div>
    </div>
  </div>
)

export default GeneralSkeleton
