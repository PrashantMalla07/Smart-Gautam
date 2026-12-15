import { equipment } from './equipment.js';
export const categoriesByEquipment = Object.fromEntries(equipment.map((item) => [item.slug, item.categories]));
export const getCategoriesForEquipment = (equipmentSlug) => categoriesByEquipment[equipmentSlug] || [];
