'use client';

import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function LoginPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    console.log('Login submit', { email: fd.get('email'), password: fd.get('password') });
    // Placeholder for Supabase Auth
  };

  return (
    <div className="max-w-md">
      <h1 className="text-3xl font-bold">Login</h1>
      <p className="text-gray-600 mb-6">Sign in with your email and password (Supabase integration coming next).</p>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email" name="email" type="email" required />
            <Input label="Password" name="password" type="password" required />
            <div className="flex gap-4">
              <Button type="submit">Sign In</Button>
              <Button type="button" variant="secondary" onClick={() => {}}>
                Forgot
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
