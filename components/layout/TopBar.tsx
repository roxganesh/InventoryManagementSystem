'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { BellIcon, Cog6ToothIcon, UserCircleIcon } from '@heroicons/react/24/outline';

export function TopBar() {
  const [query, setQuery] = useState('');

  return (
    <div className="h-16 bg-white border-b border-gray-100 flex items-center px-6 shadow-sm sticky top-0 z-20">
      <div className="flex items-center gap-6 w-full">
        <div className="flex-1">
          <div className="flex items-center gap-6">
            <h1 className="text-lg font-semibold text-gray-900">Inventory Manager</h1>
            <div className="hidden md:block w-[480px]">
              <Input
                placeholder="Search items or customers"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="px-3 py-2"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button aria-label="Notifications" className="p-2 rounded-lg hover:bg-gray-50 text-gray-600">
            <BellIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <button aria-label="Settings" className="p-2 rounded-lg hover:bg-gray-50 text-gray-600">
            <Cog6ToothIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-3 pl-2">
            <UserCircleIcon className="h-9 w-9 text-gray-400" aria-hidden="true" />
            <div className="text-sm text-gray-700">Ganesh</div>
          </div>
        </div>
      </div>
    </div>
  );
}
