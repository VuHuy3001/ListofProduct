import { getAllProducts } from "@/lib/api";
import Link from "next/link";
import Image from "next/image";

export default async function ProductsPage() {
  const products = await getAllProducts().catch(() => []);

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Danh mục Sản phẩm
            </h1>
            <p className="text-gray-600 mt-2">
              Tổng cộng {products.length} sản phẩm
            </p>
          </div>

          <Link
            href="/add"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-medium transition shadow-lg"
          >
            + Thêm sản phẩm mới
          </Link>
        </div>

        {/* Product Grid - Kiểu bạn muốn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Hình ảnh */}
              <div className="relative h-64 bg-gray-100 flex items-center justify-center p-6">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>

              {/* Nội dung */}
              <div className="p-6">
                <div className="uppercase text-xs tracking-widest text-blue-600 font-medium mb-1">
                  {product.category}
                </div>

                <h3 className="font-semibold text-lg leading-tight line-clamp-2 min-h-[52px] mb-3">
                  {product.title}
                </h3>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-emerald-600">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                {/* Nút hành động */}
                <div className="flex gap-3">
                  <Link
                    href={`/products/${product.id}`}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-3.5 rounded-2xl font-medium transition text-sm"
                  >
                    Chi tiết sản phẩm
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            Không có sản phẩm nào.
          </div>
        )}
      </div>
    </div>
  );
}
