"use client";

import { useActionState } from "react";
import { addProductAction, updateProductAction } from "@/lib/actions";
import { Product } from "@/types/product";

interface Props {
  initialData?: Partial<Product>;
  isEdit?: boolean;
  productId?: string;
}

export default function ProductForm({
  initialData = {},
  isEdit = false,
  productId,
}: Props) {
  const action =
    isEdit && productId
      ? updateProductAction.bind(null, productId)
      : addProductAction;

  const [state, formAction, isPending] = useActionState(action, {
    success: false,
    message: "",
  });

  return (
    <form
      action={formAction}
      className="space-y-6 max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg"
    >
      <div>
        <label className="block text-sm font-medium mb-2">Tên sản phẩm</label>
        <input
          name="title"
          defaultValue={initialData.title || ""}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Giá ($)</label>
          <input
            name="price"
            type="number"
            step="0.01"
            defaultValue={initialData.price || ""}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Danh mục</label>
          <input
            name="category"
            defaultValue={initialData.category || ""}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Link hình ảnh (URL)
        </label>
        <input
          name="image"
          type="url"
          defaultValue={initialData.image || ""}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Mô tả sản phẩm</label>
        <textarea
          name="description"
          defaultValue={initialData.description || ""}
          rows={5}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {state.message && (
        <p
          className={`text-center font-medium py-3 px-4 rounded-xl ${
            state.success
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-4 rounded-2xl text-lg transition"
      >
        {isPending
          ? "Đang xử lý..."
          : isEdit
            ? "Cập nhật sản phẩm"
            : "Thêm sản phẩm mới"}
      </button>
    </form>
  );
}
