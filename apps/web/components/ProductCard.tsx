"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { addToCart } from "@/lib/cart";
import { Product } from "@/types/store";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative h-48 bg-slate-100">
        {product.imageUrl ? (
          <Image src={product.imageUrl} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        ) : null}
      </div>
      <div className="space-y-3 p-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">{product.category}</span>
          <h3 className="mt-1 text-lg font-bold text-slate-900">{product.name}</h3>
          <p className="line-clamp-2 text-sm text-slate-600">{product.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-slate-900">Q {Number(product.price).toFixed(2)}</p>
            <p className="text-xs text-slate-500">por {product.unit} · stock {product.stock}</p>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" /> Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
