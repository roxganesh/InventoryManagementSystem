"use client";

import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { useState } from 'react';
import { Item } from '@/types/domain';
import { loadItems } from '@/lib/localStore';
import { formatCurrency } from '@/lib/formatCurrency';

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  const [item] = useState<Item | null>(() => {
    const all = loadItems();
    return all.find(i => i.id === params.id) ?? null;
  });

  if (!item) {
    return (
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">Item Not Found</h1>
      </div>
    );
  }

  const valueChange = item.currentValue - item.purchasePrice;
  const changePercentage = ((valueChange / item.purchasePrice) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">{item.name}</h1>
          <Badge variant="secondary" className="mt-3">{item.category}</Badge>
        </div>
        <div className="flex gap-2">
          <Link href={`/items/${item.id}/edit`}>
            <Button variant="primary">Edit</Button>
          </Link>
          <Link href="/items">
            <Button variant="secondary">Back</Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-gray-600 text-sm">Purchase Price</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(item.purchasePrice)}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Current Value</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(item.currentValue)}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Change</p>
              <p className={`text-2xl font-bold ${valueChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(Math.abs(valueChange))} ({changePercentage}%)
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Location</p>
              <p className="text-lg font-semibold text-gray-900">{item.room}, Floor {item.floor}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900">Shelf</h3>
              <p className="text-gray-600">{item.shelf}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Notes</h3>
              <p className="text-gray-600">{item.notes || 'No notes'}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Created</h3>
              <p className="text-gray-600">{new Date(item.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
