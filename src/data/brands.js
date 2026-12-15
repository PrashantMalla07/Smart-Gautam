import { equipment, slugify } from './equipment.js';

const countryHints = {
  'Caterpillar (CAT)': 'United States', CAT: 'United States', Komatsu: 'Japan', Hyundai: 'South Korea', JCB: 'United Kingdom',
  SANY: 'China', XCMG: 'China', 'Volvo CE': 'Sweden', Hitachi: 'Japan', 'Tata Motors': 'India', 'John Deere': 'United States',
  'Massey Ferguson': 'United States', Liebherr: 'Germany', Tadano: 'Japan', Isuzu: 'Japan', Hino: 'Japan'
};
export const brandsByEquipment = Object.fromEntries(equipment.map((item) => [item.slug, item.brands.map((name) => ({
  name, slug: slugify(name), origin: countryHints[name] || 'Country not specified', description: `Brand reference for ${item.name.toLowerCase()} parts browsing.`, equipmentSlug: item.slug
}))]));
export const getBrandsForEquipment = (equipmentSlug) => brandsByEquipment[equipmentSlug] || [];
