import ProductForm from "@/components/ProductForm";

export default function AddProductPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Thêm Sản Phẩm Mới
          </h1>
          <p className="text-gray-600 mt-2">Điền thông tin sản phẩm bên dưới</p>
        </div>

        <ProductForm />
      </div>
    </div>
  );
}
