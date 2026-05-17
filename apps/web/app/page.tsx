import Link from "next/link";
import { ArrowRight, CheckCircle2, Truck } from "lucide-react";
import { getCategories, getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const featured = products.slice(0, 6);

  return (
    <div className="space-y-10">
      <section className="grid gap-8 rounded-3xl bg-gradient-to-br from-emerald-700 to-slate-900 p-8 text-white md:grid-cols-[1.2fr_0.8fr] md:p-12">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">Base profesional para practicar microservicios</span>
          <div className="space-y-4">
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">E-commerce tipo supermercado listo para Docker</h1>
            <p className="max-w-2xl text-lg text-emerald-50">Frontend Next.js, API Go/Gin, PostgreSQL con seed inicial, carrito local y creación de órdenes.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/products" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-emerald-700 hover:bg-emerald-50">
              Ver productos <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/cart" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-bold text-white hover:bg-white/10">
              Ir al carrito
            </Link>
          </div>
        </div>
        <div className="grid content-center gap-4">
          {[
            "Catálogo con categorías",
            "Carrito con localStorage",
            "Checkout conectado a Go API",
            "PostgreSQL inicializado por Docker"
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
              <CheckCircle2 className="h-5 w-5 text-emerald-200" />
              <span className="font-semibold">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-3xl font-black text-emerald-700">{products.length}</p>
          <p className="font-semibold text-slate-700">Productos iniciales</p>
        </div>
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-3xl font-black text-emerald-700">{categories.length}</p>
          <p className="font-semibold text-slate-700">Categorías</p>
        </div>
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <Truck className="mb-2 h-8 w-8 text-emerald-700" />
          <p className="font-semibold text-slate-700">Pickup o entrega a domicilio</p>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black">Productos destacados</h2>
          <Link href="/products" className="font-bold text-emerald-700 hover:underline">Ver todo</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
}
