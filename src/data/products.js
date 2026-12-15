import { equipment, slugify } from './equipment.js';
import { getPartPhoto } from './partPhotos.js';

// Local starter records are examples for browsing. No fitment, price, stock or
// part-number claims are included until verified and entered here.
const featuredNames = new Set(['Engine Oil Filter','Fuel Filter','Hydraulic Hose','Track Roller','Bucket Tooth','Water Pump','Starter Motor','Alternator','Brake Shoe','Radiator Hose','Clutch Plate','Fuel Injector']);
export const products = equipment.flatMap((machine) => machine.brands.flatMap((brand) => machine.categories.flatMap((category) => category.parts.map((name) => ({
  id: `${machine.slug}/${slugify(brand)}/${category.slug}/${slugify(name)}`,
  slug: slugify(name), name, equipmentSlug: machine.slug, equipmentName: machine.name,
  brand, brandSlug: slugify(brand), category: category.name, categorySlug: category.slug,
  partNumber: '', aftermarketNumber: '', description: `${name} catalogue example for ${brand} ${machine.name.toLowerCase()} applications. Confirm the machine model, serial number and existing part reference before ordering.`,
  specifications: {}, compatibleModels: [], classification: 'Unverified', availability: 'Confirm on enquiry', price: null,
  demo: true, featured: featuredNames.has(name), image: getPartPhoto(name, category.name)
})))));

export const featuredProducts = equipment.flatMap((machine) => {
  const listings = products.filter((product) => product.equipmentSlug === machine.slug);
  const filter = listings.find((product) => product.name === 'Engine Oil Filter');
  const second = listings.find((product) => ['Hydraulic Hose','Bucket Tooth','Alternator','Brake Shoe','Track Roller','Water Pump'].includes(product.name) && product.id !== filter?.id);
  return [filter,second].filter(Boolean);
});
export const getProductsForCategory = (equipmentSlug, brandSlug, categorySlug) => products.filter((product) => product.equipmentSlug === equipmentSlug && product.brandSlug === brandSlug && product.categorySlug === categorySlug);
export const findProduct = (equipmentSlug, brandSlug, categorySlug, productSlug) => products.find((product) => product.equipmentSlug === equipmentSlug && product.brandSlug === brandSlug && product.categorySlug === categorySlug && product.slug === productSlug);
export const searchProducts = (query = '') => {
  const q = query.trim().toLowerCase();
  return q ? products.filter((p) => `${p.name} ${p.brand} ${p.equipmentName} ${p.category} ${p.partNumber} ${p.aftermarketNumber}`.toLowerCase().includes(q)) : featuredProducts;
};
