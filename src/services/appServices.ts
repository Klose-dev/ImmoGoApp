import { demoProperties, Property } from './demoData';
import { readJson, writeJson } from './storage';

export type Filters = { city?: string; type?: string; maxPrice?: number; beds?: number };

export const propertyService = {
  getProperties: () => Promise.resolve(demoProperties),
  getPropertyById: (id: string) => Promise.resolve(demoProperties.find(p => p.id === id)),
  searchProperties: (query: string, filters: Filters = {}) => {
    const normalized = query.trim().toLowerCase();
    return Promise.resolve(demoProperties.filter(p => {
      const matchesText = !normalized || `${p.title} ${p.city} ${p.neighborhood}`.toLowerCase().includes(normalized);
      const matchesCity = !filters.city || p.city === filters.city;
      const matchesType = !filters.type || p.type === filters.type;
      const matchesPrice = !filters.maxPrice || p.price <= filters.maxPrice;
      const matchesBeds = !filters.beds || p.beds >= filters.beds;
      return matchesText && matchesCity && matchesType && matchesPrice && matchesBeds;
    }));
  },
};

export const favoritesService = {
  get: () => readJson<string[]>('favorites', []),
  toggle: async (id: string) => {
    const favorites = await readJson<string[]>('favorites', []);
    const next = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
    await writeJson('favorites', next);
    return next;
  },
};
