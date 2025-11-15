
import Link from 'next/link';
import { Card, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { mockItems, mockCustomers } from '@/lib/mockData';
import { formatCurrency } from '@/lib/formatCurrency';

export default function Dashboard() {
  const totalItems = mockItems.length;
  const totalCustomers = mockCustomers.length;
  const totalValue = mockItems.reduce((sum, item) => sum + item.currentValue, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here&apos;s an overview of your inventory.</p>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600">{totalItems}</div>
            <div className="text-gray-600 mt-2">Total Items</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600">{totalCustomers}</div>
            <div className="text-gray-600 mt-2">Total Customers</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">{formatCurrency(totalValue)}</div>
            <div className="text-gray-600 mt-2">Total Value</div>
          </div>
        </Card>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardTitle>Manage Items</CardTitle>
          <CardContent className="mt-4">
            <p className="text-gray-600 mb-4">View and manage all your inventory items.</p>
            <Link href="/items">
              <Button variant="primary">Go to Items</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardTitle>Manage Customers</CardTitle>
          <CardContent className="mt-4">
            <p className="text-gray-600 mb-4">View and manage all your customers.</p>
            <Link href="/customers">
              <Button variant="primary">Go to Customers</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardTitle>Predict Value</CardTitle>
          <CardContent className="mt-4">
            <p className="text-gray-600 mb-4">Calculate future item values using compound interest.</p>
            <Link href="/predict">
              <Button variant="primary">Open Predict</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );

}
