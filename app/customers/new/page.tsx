"use client";

import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { CustomerForm } from '@/components/customers/CustomerForm';
import { Customer } from '@/types/domain';
import { addCustomer } from '@/lib/localStore';

export default function CreateCustomerPage() {
  const router = useRouter();

  const handleSubmit = (data: Partial<Customer>) => {
    const id = Date.now().toString();
    const newCustomer: Customer = {
      id,
      name: data.name || 'Unnamed',
      email: data.email || '',
      phone: data.phone || '',
      address: data.address || '',
      userId: 'user1',
      createdAt: new Date(),
    };

    addCustomer(newCustomer);
    // small delay to ensure storage is written then navigate
    setTimeout(() => {
      router.push('/customers');
    }, 100);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Create Customer</h1>
        <p className="text-gray-600 mt-2">Add a new customer.</p>
      </div>

      <Card>
        <CardContent>
          <CustomerForm onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  );
}
