"use client";

import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { useState } from 'react';
import { Customer } from '@/types/domain';
import { loadCustomers } from '@/lib/localStore';

export default function CustomerDetailPage({ params }: { params: { id: string } }) {
  const [customer] = useState<Customer | null>(() => {
    const all = loadCustomers();
    return all.find(c => c.id === params.id) ?? null;
  });

  if (!customer) {
    return (
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">Customer Not Found</h1>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">{customer.name}</h1>
          <p className="text-gray-600 mt-2">{customer.email} • {customer.phone}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/customers/${customer.id}/edit`}>
            <Button variant="primary">Edit</Button>
          </Link>
          <Link href="/customers">
            <Button variant="secondary">Back</Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900">Address</h3>
              <p className="text-gray-600">{customer.address}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Created</h3>
              <p className="text-gray-600">{new Date(customer.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
