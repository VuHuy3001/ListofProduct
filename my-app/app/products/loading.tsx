export default function ProductsLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
        <p className="text-lg text-gray-600">Đang tải danh sách sản phẩm...</p>
        <p className="text-sm text-gray-400 mt-2">
          Vui lòng chờ trong giây lát
        </p>
      </div>
    </div>
  );
}
