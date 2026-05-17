"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { getCart, getCartTotal, updateQuantity } from "@/lib/cart";
import { CartItem } from "@/types/store";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);

  const sync = () => setItems(getCart());

  useEffect(() => {
    sync();
    window.addEventListener("cart:updated", sync);
    return () => window.removeEventListener("cart:updated", sync);
  }, []);

  const total = getCartTotal(items);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Carrito</h1>
        <p className="text-slate-600">Revisa tus productos antes de confirmar la orden.</p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
          <p className="text-lg font-semibold">Tu carrito está vacío.</p>
          <Link href="/products" className="mt-4 inline-flex rounded-full bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700">Comprar productos</Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item.id} className="grid gap-4 rounded-2xl border bg-white p-4 shadow-sm md:grid-cols-[1fr_160px]">
                <div>
                  <p className="text-sm font-semibold text-emerald-700">{item.category}</p>
                  <h2 className="text-xl font-black">{item.name}</h2>
                  <p className="text-sm text-slate-600">Q {Number(item.price).toFixed(2)} por {item.unit}</p>
                </div>
                <div className="flex items-center justify-between gap-3 md:justify-end">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="rounded-full border p-2 hover:bg-slate-50"><Minus className="h-4 w-4" /></button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="rounded-full border p-2 hover:bg-slate-50"><Plus className="h-4 w-4" /></button>
                  <button onClick={() => updateQuantity(item.id, 0)} className="rounded-full border p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                </div>
              </article>
            ))}
          </div>
          <aside className="h-fit rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-xl font-black">Resumen</h2>
            <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
              <span>Total</span>
              <span>Q {total.toFixed(2)}</span>
            </div>
            <Link href="/checkout" className="mt-5 block rounded-full bg-emerald-600 px-5 py-3 text-center font-bold text-white hover:bg-emerald-700">Continuar al checkout</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
