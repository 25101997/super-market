"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Category, Product } from "@/types/store";

export default function ProductCatalog({ categories, products }: { categories: Category[]; products: Product[] }) {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category.toLowerCase() === category.toLowerCase();
      const matchesSearch = !term || product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [category, products, search]);

  return (
    <section className="space-y-6">
      <div className="grid gap-3 rounded-2xl border bg-white p-4 shadow-sm md:grid-cols-[1fr_220px]">
        <label className="relative block">
          <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar productos, ejemplo: arroz, leche, tomate..."
            className="w-full rounded-xl border px-10 py-3 outline-none focus:border-emerald-500"
          />
        </label>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-xl border px-4 py-3 outline-none focus:border-emerald-500"
        >
          <option value="all">Todas las categorías</option>
          {categories.map((item) => (
            <option key={item.id} value={item.name}>{item.name}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {filtered.length === 0 && <p className="rounded-xl border bg-white p-6 text-center text-slate-600">No se encontraron productos.</p>}
    </section>
  );
}
