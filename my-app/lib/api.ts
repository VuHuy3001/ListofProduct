const BASE_URL = "https://fakestoreapi.com";
import { Product } from "@/types/product";

export async function getAllProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products`, { cache: "no-store" });
  if (!res.ok) throw new Error("Không thể tải danh sách sản phẩm");
  return res.json();
}

export async function getProductById(id: string): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Không tìm thấy sản phẩm");
  return res.json();
}
