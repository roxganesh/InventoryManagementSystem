'use client';

import { Item } from '@/types/domain';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { FormEvent } from 'react';

interface ItemFormProps {
  initialData?: Item;
  onSubmit: (data: Partial<Item>) => void;
}

export function ItemForm({ initialData, onSubmit }: ItemFormProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      purchasePrice: parseFloat(formData.get('purchasePrice') as string),
      currentValue: parseFloat(formData.get('currentValue') as string),
      floor: parseInt(formData.get('floor') as string),
      room: formData.get('room') as string,
      shelf: formData.get('shelf') as string,
      notes: formData.get('notes') as string,
    };
    console.log('Item form submitted:', data);
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Item Name"
        name="name"
        required
        defaultValue={initialData?.name}
      />

      <Input
        label="Category"
        name="category"
        required
        defaultValue={initialData?.category}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Purchase Price (₹)"
          name="purchasePrice"
          type="number"
          step="0.01"
          required
          defaultValue={initialData?.purchasePrice}
        />
        <Input
          label="Current Value (₹)"
          name="currentValue"
          type="number"
          step="0.01"
          required
          defaultValue={initialData?.currentValue}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Input
          label="Floor"
          name="floor"
          type="number"
          required
          defaultValue={initialData?.floor}
        />
        <Input
          label="Room"
          name="room"
          required
          defaultValue={initialData?.room}
        />
        <Input
          label="Shelf"
          name="shelf"
          required
          defaultValue={initialData?.shelf}
        />
      </div>

      <Input
        label="Notes"
        name="notes"
        type="text"
        defaultValue={initialData?.notes}
      />

      <div className="flex gap-4">
        <Button type="submit" variant="primary">
          {initialData ? 'Update Item' : 'Create Item'}
        </Button>
        <Button type="button" variant="secondary" onClick={() => window.history.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
