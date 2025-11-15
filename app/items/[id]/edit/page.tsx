"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { ItemForm } from '@/components/items/ItemForm';
import { Item } from '@/types/domain';
import { loadItems, saveItems } from '@/lib/localStore';

export default function EditItemPage({ params }: { params: { id: string } }) {
  const [item] = useState<Item | null>(() => {
    const all = loadItems();
    return all.find(i => i.id === params.id) ?? null;
  });
  const router = useRouter();

  if (!item) {
    return (
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">Item Not Found</h1>
      </div>
    );
  }

  const handleSubmit = (data: Partial<Item>) => {
    const all = loadItems();
    const updated = all.map(i => (i.id === item.id ? { ...i, ...data } as Item : i));
    saveItems(updated);
    setTimeout(() => router.push(`/items/${item.id}`), 100);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Edit Item</h1>
        <p className="text-gray-600 mt-2">Update your item details.</p>
      </div>

      <Card>
        <CardContent>
          <ItemForm initialData={item} onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  );
}
