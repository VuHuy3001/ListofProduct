"use server";

const BASE_URL = "https://fakestoreapi.com";

type ActionState = {
  success: boolean;
  message: string;
};

// ==================== ADD PRODUCT ====================
export async function addProductAction(
  prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> {
  const product = {
    title: formData.get("title") as string,
    price: Number(formData.get("price")),
    description: formData.get("description") as string,
    category: formData.get("category") as string,
    image: formData.get("image") as string,
  };

  // Kiểm tra dữ liệu cơ bản
  if (!product.title || !product.price || isNaN(product.price)) {
    return {
      success: false,
      message: "Vui lòng nhập đầy đủ tiêu đề và giá hợp lệ.",
    };
  }

  try {
    const res = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      body: JSON.stringify(product),
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    // Fake Store API trả về object có id mới
    await res.json();

    return {
      success: true,
      message: "Thêm sản phẩm thành công!",
    };
  } catch (error) {
    console.error("Add product error:", error);
    return {
      success: false,
      message: "Thêm sản phẩm thất bại. Vui lòng thử lại sau.",
    };
  }
}

// ==================== UPDATE PRODUCT ====================
export async function updateProductAction(
  id: string,
  prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> {
  const product = {
    title: formData.get("title") as string,
    price: Number(formData.get("price")),
    description: formData.get("description") as string,
    category: formData.get("category") as string,
    image: formData.get("image") as string,
  };

  // Kiểm tra dữ liệu cơ bản
  if (!product.title || !product.price || isNaN(product.price)) {
    return {
      success: false,
      message: "Vui lòng nhập đầy đủ tiêu đề và giá hợp lệ.",
    };
  }

  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(product),
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    // Fake Store API trả về object đã update (thường chứa id gốc)
    await res.json();

    return {
      success: true,
      message: "✅ Cập nhật sản phẩm thành công!",
    };
  } catch (error) {
    console.error("Update product error:", error);
    return {
      success: false,
      message: "❌ Cập nhật sản phẩm thất bại. Vui lòng thử lại.",
    };
  }
}


