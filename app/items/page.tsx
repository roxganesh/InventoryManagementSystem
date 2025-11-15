"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ItemTable } from '@/components/items/ItemTable';
import { Item } from '@/types/domain';
import { loadItems, saveItems, deleteItem } from '@/lib/localStore';
import { mockItems } from '@/lib/mockData';

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>(() => {
    const saved = loadItems();
    if (!saved || saved.length === 0) {
      saveItems(mockItems);
      return mockItems;
    }
    return saved;
  });

  const handleDeleteItem = (id: string) => {
    const updated = deleteItem(id);
    setItems(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Items</h1>
          <p className="text-gray-600 mt-2">Manage your inventory items.</p>
        </div>
        <Link href="/items/new">
          <Button variant="primary">+ New Item</Button>
        </Link>
      </div>

      <Card>
        <CardContent>
          <ItemTable items={items} onDelete={handleDeleteItem} />
        </CardContent>
      </Card>
    </div>
  );
}
