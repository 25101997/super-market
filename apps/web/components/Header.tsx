"use client";

import Link from "next/link";
import { ShoppingCart, Store } from "lucide-react";
import { useEffect, useState } from "react";
import { getCart } from "@/lib/cart";

export default function Header() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const sync = () => setCount(getCart().reduce((sum, item) => sum + item.quantity, 0));
    sync();
    window.addEventListener("cart:updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cart:updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-emerald-700">
          <Store className="h-7 w-7" />
          SuperMarket Dev
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-slate-700">
          <Link href="/products" className="hover:text-emerald-700">Productos</Link>
          <Link href="/cart" className="relative flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700">
            <ShoppingCart className="h-4 w-4" />
            Carrito
            {count > 0 && <span className="rounded-full bg-white px-2 py-0.5 text-xs text-emerald-700">{count}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
