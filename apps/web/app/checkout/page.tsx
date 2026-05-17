"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { clearCart, getCart, getCartTotal } from "@/lib/cart";
import { createOrder } from "@/lib/api";
import { CartItem } from "@/types/store";

export default function CheckoutPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setItems(getCart()), []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    try {
      const order = await createOrder({
        customerName: String(formData.get("customerName")),
        customerEmail: String(formData.get("customerEmail")),
        customerPhone: String(formData.get("customerPhone") || ""),
        deliveryType: String(formData.get("deliveryType")) as "pickup" | "delivery",
        address: String(formData.get("address") || ""),
        items: items.map((item) => ({ productId: item.id, quantity: item.quantity }))
      });
      clearCart();
      router.push(`/orders/${order.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo crear la orden");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-black">Checkout</h1>
        <p className="mt-1 text-slate-600">Completa tus datos para crear la orden.</p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <input required name="customerName" placeholder="Nombre completo" className="rounded-xl border px-4 py-3 outline-none focus:border-emerald-500" />
          <input required type="email" name="customerEmail" placeholder="Correo electrónico" className="rounded-xl border px-4 py-3 outline-none focus:border-emerald-500" />
          <input name="customerPhone" placeholder="Teléfono" className="rounded-xl border px-4 py-3 outline-none focus:border-emerald-500" />
          <select required name="deliveryType" className="rounded-xl border px-4 py-3 outline-none focus:border-emerald-500">
            <option value="pickup">Recoger en tienda</option>
            <option value="delivery">Entrega a domicilio</option>
          </select>
          <textarea name="address" placeholder="Dirección, referencia o notas" rows={4} className="rounded-xl border px-4 py-3 outline-none focus:border-emerald-500" />
          {error && <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
          <button disabled={loading || items.length === 0} className="rounded-full bg-emerald-600 px-5 py-3 font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-300 hover:bg-emerald-700">
            {loading ? "Creando orden..." : "Crear orden"}
          </button>
        </form>
      </section>
      <aside className="h-fit rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="text-xl font-black">Resumen</h2>
        <div className="mt-4 space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between gap-3 text-sm">
              <span>{item.quantity} × {item.name}</span>
              <span className="font-bold">Q {(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
          <span>Total</span>
          <span>Q {getCartTotal(items).toFixed(2)}</span>
        </div>
      </aside>
    </div>
  );
}
