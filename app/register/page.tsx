'use client';

import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function RegisterPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    console.log('Register submit', { email: fd.get('email'), password: fd.get('password') });
    // Placeholder for Supabase Auth
  };

  return (
    <div className="max-w-md">
      <h1 className="text-3xl font-bold">Register</h1>
      <p className="text-gray-600 mb-6">Create an account (Supabase integration coming next).</p>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Name" name="name" required />
            <Input label="Email" name="email" type="email" required />
            <Input label="Password" name="password" type="password" required />
            <div className="flex gap-4">
              <Button type="submit">Register</Button>
              <Button type="button" variant="secondary" onClick={() => {}}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
