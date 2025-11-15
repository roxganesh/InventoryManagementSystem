import { Customer, Item } from '@/types/domain';

const CUSTOMERS_KEY = 'inventory:customers';
const ITEMS_KEY = 'inventory:items';

function isWindow() {
  return typeof window !== 'undefined';
}

export function loadCustomers(): Customer[] {
  if (!isWindow()) return [];
  try {
    const raw = localStorage.getItem(CUSTOMERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Customer[];
    // revive dates
    return parsed.map(c => ({ ...c, createdAt: new Date(c.createdAt) }));
  } catch (e) {
    console.error('Failed to load customers from localStorage', e);
    return [];
  }
}

export function saveCustomers(customers: Customer[]) {
  if (!isWindow()) return;
  try {
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
  } catch (e) {
    console.error('Failed to save customers to localStorage', e);
  }
}

export function addCustomer(customer: Customer) {
  const current = loadCustomers();
  const next = [...current, customer];
  saveCustomers(next);
  return next;
}

export function loadItems(): Item[] {
  if (!isWindow()) return [];
  try {
    const raw = localStorage.getItem(ITEMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Item[];
    return parsed.map(i => ({ ...i, createdAt: new Date(i.createdAt) }));
  } catch (e) {
    console.error('Failed to load items from localStorage', e);
    return [];
  }
}

export function saveItems(items: Item[]) {
  if (!isWindow()) return;
  try {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save items to localStorage', e);
  }
}

export function addItem(item: Item) {
  const current = loadItems();
  const next = [...current, item];
  saveItems(next);
  return next;
}

export function deleteItem(id: string) {
  const current = loadItems();
  const filtered = current.filter(i => i.id !== id);
  saveItems(filtered);
  return filtered;
}

export function deleteCustomer(id: string) {
  const current = loadCustomers();
  const filtered = current.filter(c => c.id !== id);
  saveCustomers(filtered);
  return filtered;
}
