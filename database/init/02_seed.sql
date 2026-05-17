INSERT INTO store.categories(name, slug) VALUES
('Frutas y verduras', 'frutas-verduras'),
('Carnes', 'carnes'),
('Lácteos', 'lacteos'),
('Abarrotes', 'abarrotes'),
('Bebidas', 'bebidas'),
('Limpieza', 'limpieza')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO store.products(id_category, name, slug, description, price, stock, unit, image_url) VALUES
((SELECT id_category FROM store.categories WHERE slug='frutas-verduras'), 'Manzana roja', 'manzana-roja', 'Manzana fresca por libra.', 8.50, 120, 'lb', 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='frutas-verduras'), 'Banano', 'banano', 'Banano maduro de temporada.', 5.00, 180, 'docena', 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='frutas-verduras'), 'Tomate', 'tomate', 'Tomate fresco para cocina diaria.', 6.75, 95, 'lb', 'https://images.unsplash.com/photo-1546470427-e212b9fefb6b?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='carnes'), 'Pechuga de pollo', 'pechuga-pollo', 'Pechuga de pollo fresca.', 24.90, 60, 'lb', 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='carnes'), 'Carne molida', 'carne-molida', 'Carne molida de res.', 32.00, 45, 'lb', 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='lacteos'), 'Leche entera', 'leche-entera', 'Leche entera de 1 litro.', 12.50, 90, 'litro', 'https://images.unsplash.com/photo-1563636619-e9143da7973b?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='lacteos'), 'Queso fresco', 'queso-fresco', 'Queso fresco artesanal.', 28.00, 35, 'unidad', 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='abarrotes'), 'Arroz blanco', 'arroz-blanco', 'Arroz blanco de grano largo.', 18.00, 100, '5 lb', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='abarrotes'), 'Frijol negro', 'frijol-negro', 'Frijol negro seleccionado.', 22.00, 85, '5 lb', 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='bebidas'), 'Agua pura', 'agua-pura', 'Agua pura embotellada.', 6.00, 200, '1.5 L', 'https://images.unsplash.com/photo-1564419320461-6870880221ad?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='bebidas'), 'Jugo de naranja', 'jugo-naranja', 'Jugo de naranja natural.', 15.00, 70, 'litro', 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=900'),
((SELECT id_category FROM store.categories WHERE slug='limpieza'), 'Detergente líquido', 'detergente-liquido', 'Detergente líquido para ropa.', 38.00, 55, 'unidad', 'https://images.unsplash.com/photo-1624372635284-3f6a73f0d3f9?q=80&w=900')
ON CONFLICT (slug) DO NOTHING;
