"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CustomerTable } from '@/components/customers/CustomerTable';
import { Customer } from '@/types/domain';
import { loadCustomers, saveCustomers, deleteCustomer } from '@/lib/localStore';
import { mockCustomers } from '@/lib/mockData';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = loadCustomers();
    if (!saved || saved.length === 0) {
      saveCustomers(mockCustomers);
      return mockCustomers;
    }
    return saved;
  });

  const handleDeleteCustomer = (id: string) => {
    const updated = deleteCustomer(id);
    setCustomers(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Customers</h1>
          <p className="text-gray-600 mt-2">Manage your customers.</p>
        </div>
        <Link href="/customers/new">
          <Button variant="primary">+ New Customer</Button>
        </Link>
      </div>

      <Card>
        <CardContent>
          <CustomerTable customers={customers} onDelete={handleDeleteCustomer} />
        </CardContent>
      </Card>
    </div>
  );
}
