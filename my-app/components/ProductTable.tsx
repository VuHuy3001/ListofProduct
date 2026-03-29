"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

interface ProductTableProps {
  products: Product[];
}

export default function ProductTable({ products }: ProductTableProps) {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <table className="min-w-full">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="px-6 py-4 text-left font-semibold w-16">ID</th>
            <th className="px-6 py-4 text-left font-semibold w-20">Hình ảnh</th>
            <th className="px-6 py-4 text-left font-semibold">Tên sản phẩm</th>
            <th className="px-6 py-4 text-left font-semibold w-80">Mô tả</th>
            <th className="px-6 py-4 text-left font-semibold w-28">Giá</th>
            <th className="px-6 py-4 text-left font-semibold">Danh mục</th>
            <th className="px-6 py-4 text-center font-semibold w-40">
              Hành động
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-5 font-medium text-center">
                {product.id}
              </td>

              <td className="px-6 py-5">
                <div className="relative w-16 h-16 mx-auto">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain rounded-lg border"
                    sizes="64px"
                  />
                </div>
              </td>

              <td className="px-6 py-5 font-medium">{product.title}</td>

              <td className="px-6 py-5 text-gray-600 text-sm line-clamp-2 max-w-xs">
                {product.description}
              </td>

              <td className="px-6 py-5 font-semibold text-emerald-600">
                ${product.price.toFixed(2)}
              </td>

              <td className="px-6 py-5">
                <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium">
                  {product.category}
                </span>
              </td>

              <td className="px-6 py-5 text-center">
                <Link
                  href={`/products/${product.id}`}
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl text-sm font-medium transition"
                >
                  Chi tiết sản phẩm
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
