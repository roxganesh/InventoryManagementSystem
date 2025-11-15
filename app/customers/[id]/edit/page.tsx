"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { CustomerForm } from '@/components/customers/CustomerForm';
import { Customer } from '@/types/domain';
import { loadCustomers, saveCustomers } from '@/lib/localStore';

export default function EditCustomerPage({ params }: { params: { id: string } }) {
  const [customer] = useState<Customer | null>(() => {
    const all = loadCustomers();
    return all.find(c => c.id === params.id) ?? null;
  });
  const router = useRouter();

  if (!customer) {
    return (
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">Customer Not Found</h1>
      </div>
    );
  }

  const handleSubmit = (data: Partial<Customer>) => {
    const all = loadCustomers();
    const updated = all.map(c => (c.id === customer.id ? { ...c, ...data } as Customer : c));
    saveCustomers(updated);
    setTimeout(() => router.push(`/customers/${customer.id}`), 100);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Edit Customer</h1>
        <p className="text-gray-600 mt-2">Update customer details.</p>
      </div>

      <Card>
        <CardContent>
          <CustomerForm initialData={customer} onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  );
}
