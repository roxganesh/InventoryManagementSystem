'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  Bars3Icon,
  ChartBarIcon,
  ArchiveBoxIcon,
  UsersIcon,
  BoltIcon,
  LockClosedIcon,
} from '@heroicons/react/24/outline';

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Dashboard', Icon: ChartBarIcon },
    { href: '/items', label: 'Items', Icon: ArchiveBoxIcon },
    { href: '/customers', label: 'Customers', Icon: UsersIcon },
    { href: '/predict', label: 'Predict', Icon: BoltIcon },
    { href: '/login', label: 'Login', Icon: LockClosedIcon },
  ];

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-indigo-600 text-white rounded-lg shadow-lg"
        aria-label="Open menu"
      >
        <Bars3Icon className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 text-gray-800 pt-6 transition-transform lg:pt-0 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0`}
      >
        <div className="px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-md bg-indigo-600 text-white flex items-center justify-center font-bold">IV</div>
            <div>
              <h1 className="text-lg font-semibold">Inventory</h1>
              <p className="text-xs text-gray-500">Manager</p>
            </div>
          </div>

          <nav className="space-y-1">
            {links.map((link) => {
              const active = pathname === link.href;
              const Icon = link.Icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-gray-400"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 lg:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
