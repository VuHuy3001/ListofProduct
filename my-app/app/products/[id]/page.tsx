import { getProductById } from "@/lib/api";
import ProductForm from "@/components/ProductForm";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  let product;

  try {
    product = await getProductById(params.id);
  } catch (error) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-6">
        {/* Nút quay lại - đã sửa dùng Link */}
        <Link
          href="/products"
          className="text-blue-600 hover:text-blue-700 flex items-center gap-2 mb-8 inline-flex"
        >
          ← Quay lại danh sách
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Phần hình ảnh */}
          <div className="bg-white p-8 rounded-3xl shadow">
            <div className="relative aspect-square">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Phần thông tin + Form chỉnh sửa */}
          <div>
            <div className="mb-8">
              <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
                {product.category}
              </span>
              <h1 className="text-4xl font-bold mt-4 leading-tight">
                {product.title}
              </h1>
              <p className="text-3xl font-semibold text-emerald-600 mt-4">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <div className="prose text-gray-600 mb-10 leading-relaxed">
              {product.description}
            </div>

            <div className="bg-white p-8 rounded-3xl shadow">
              <h2 className="text-2xl font-semibold mb-6">
                Chỉnh sửa sản phẩm
              </h2>
              <ProductForm
                initialData={product}
                isEdit={true}
                productId={params.id}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
