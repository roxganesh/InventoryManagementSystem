'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { mockItems } from '@/lib/mockData';
import { formatCurrency } from '@/lib/formatCurrency';
import { Item } from '@/types/domain';

export default function PredictPage() {
  const [selectedItemId, setSelectedItemId] = useState<string>(mockItems[0]?.id ?? '');
  const [rate, setRate] = useState<number>(5);
  const [years, setYears] = useState<number>(5);
  const [result, setResult] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item = mockItems.find(i => i.id === selectedItemId) as Item | undefined;
    if (!item) return;

    const futureValue = item.currentValue * Math.pow(1 + rate / 100, years);
    setResult(futureValue);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Predict Future Value</h1>
        <p className="text-gray-600 mt-2">Use compound interest to predict an item&apos;s future value.</p>
      </div>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Item</label>
              <select
                value={selectedItemId}
                onChange={(e) => setSelectedItemId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                {mockItems.map(item => (
                  <option key={item.id} value={item.id}>{item.name} — {formatCurrency(item.currentValue)}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input label="Annual Rate (%)" type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
              <Input label="Years" type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} />
            </div>

            <div className="flex gap-4">
              <Button type="submit" variant="primary">Calculate</Button>
              <Button type="button" variant="secondary" onClick={() => setResult(null)}>Reset</Button>
            </div>
          </form>

          {result !== null && (
            <div className="mt-6">
              <Card>
                <CardContent>
                  <h3 className="text-xl font-semibold">Result</h3>
                  <p className="text-gray-700 mt-2">Estimated future value: <strong>{formatCurrency(result)}</strong></p>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
