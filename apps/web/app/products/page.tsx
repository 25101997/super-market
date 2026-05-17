import ProductCatalog from "@/components/ProductCatalog";
import { getCategories, getProducts } from "@/lib/api";

export default async function ProductsPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Catálogo de productos</h1>
        <p className="text-slate-600">Busca, filtra y agrega productos al carrito.</p>
      </div>
      <ProductCatalog categories={categories} products={products} />
    </div>
  );
}
