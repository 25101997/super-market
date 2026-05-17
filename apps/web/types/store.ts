export type Category = {
  id: number;
  name: string;
  slug: string;
  createdAt: string;
};

export type Product = {
  id: number;
  categoryId: number;
  category: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  unit: string;
  imageUrl: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type CreateOrderRequest = {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryType: "pickup" | "delivery";
  address: string;
  items: Array<{ productId: number; quantity: number }>;
};

export type Order = {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryType: string;
  address: string;
  status: string;
  total: number;
  createdAt: string;
  items: Array<{
    id: number;
    orderId: number;
    productId: number;
    product: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }>;
};
