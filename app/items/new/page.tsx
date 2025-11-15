"use client";

import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { ItemForm } from '@/components/items/ItemForm';
import { Item } from '@/types/domain';
import { addItem } from '@/lib/localStore';

export default function CreateItemPage() {
  const router = useRouter();

  const handleSubmit = (data: Partial<Item>) => {
    const id = Date.now().toString();
    const newItem: Item = {
      id,
      name: data.name || 'Unnamed',
      category: data.category || '',
      purchasePrice: Number(data.purchasePrice) || 0,
      currentValue: Number(data.currentValue) || 0,
      floor: Number(data.floor) || 0,
      room: data.room || '',
      shelf: data.shelf || '',
      notes: data.notes || '',
      userId: 'user1',
      createdAt: new Date(),
    };

    addItem(newItem);
    setTimeout(() => router.push('/items'), 100);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Create Item</h1>
        <p className="text-gray-600 mt-2">Add a new item to your inventory.</p>
      </div>

      <Card>
        <CardContent>
          <ItemForm onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  );
}
