'use client';

import { Customer } from '@/types/domain';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { FormEvent } from 'react';

interface CustomerFormProps {
  initialData?: Customer;
  onSubmit: (data: Partial<Customer>) => void;
}

export function CustomerForm({ initialData, onSubmit }: CustomerFormProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
    };
    console.log('Customer form submitted:', data);
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Name"
        name="name"
        required
        defaultValue={initialData?.name}
      />

      <Input
        label="Email"
        name="email"
        type="email"
        required
        defaultValue={initialData?.email}
      />

      <Input
        label="Phone"
        name="phone"
        required
        defaultValue={initialData?.phone}
      />

      <Input
        label="Address"
        name="address"
        required
        defaultValue={initialData?.address}
      />

      <div className="flex gap-4">
        <Button type="submit" variant="primary">
          {initialData ? 'Update Customer' : 'Create Customer'}
        </Button>
        <Button type="button" variant="secondary" onClick={() => window.history.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
