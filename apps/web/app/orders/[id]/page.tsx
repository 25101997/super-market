import Link from "next/link";
import { getOrderById } from "@/lib/api";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    const order = await getOrderById(id);

    return (
      <div className="mx-auto max-w-3xl rounded-2xl border bg-white p-8 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Orden creada</p>
        <h1 className="mt-2 text-3xl font-black">Orden #{order.id}</h1>
        <p className="mt-2 text-slate-600">Gracias, {order.customerName}. Tu orden quedó en estado <strong>{order.status}</strong>.</p>

        <div className="mt-6 space-y-3 border-t pt-6">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between gap-3">
              <span>{item.quantity} × {item.product}</span>
              <span className="font-bold">Q {Number(item.subtotal).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-between border-t pt-6 text-xl font-black">
          <span>Total</span>
          <span>Q {Number(order.total).toFixed(2)}</span>
        </div>
        <Link href="/products" className="mt-8 inline-flex rounded-full bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700">Seguir comprando</Link>
      </div>
    );
  } catch {
    return (
      <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-black">Orden no encontrada</h1>
        <Link href="/products" className="mt-4 inline-flex rounded-full bg-emerald-600 px-5 py-3 font-bold text-white">Volver al catálogo</Link>
      </div>
    );
  }
}
