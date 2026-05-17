import { Category, CreateOrderRequest, Order, Product } from "@/types/store";

function getApiUrl() {
  // En el navegador usamos la URL pública del dominio.
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_API_URL || "";
  }

  // En Server Components de Next.js usamos la red interna de Docker.
  return process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const API_URL = getApiUrl();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {})
    },
    cache: "no-store"
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `API error ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getCategories() {
  return request<Category[]>("/api/v1/categories");
}

export function getProducts(params?: { category?: string; search?: string }) {
  const query = new URLSearchParams();
  if (params?.category) query.set("category", params.category);
  if (params?.search) query.set("search", params.search);
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return request<Product[]>(`/api/v1/products${suffix}`);
}

export function getOrderById(id: string | number) {
  return request<Order>(`/api/v1/orders/${id}`);
}

export function createOrder(payload: CreateOrderRequest) {
  return request<Order>("/api/v1/orders", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}
