import { Customer } from '@/types/domain';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from '@/components/ui/Table';
import { EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface CustomerTableProps {
  customers: Customer[];
  onDelete?: (id: string) => void;
}

export function CustomerTable({ customers, onDelete }: CustomerTableProps) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Email</TableHeaderCell>
          <TableHeaderCell>Phone</TableHeaderCell>
          <TableHeaderCell>Address</TableHeaderCell>
          <TableHeaderCell>Actions</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {customers.map((customer) => (
          <TableRow key={customer.id}>
            <TableCell className="font-medium">{customer.name}</TableCell>
            <TableCell>{customer.email}</TableCell>
            <TableCell>{customer.phone}</TableCell>
            <TableCell>{customer.address}</TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Link href={`/customers/${customer.id}`}>
                  <Button size="sm" variant="secondary">
                    <EyeIcon className="h-4 w-4" />
                    <span>View</span>
                  </Button>
                </Link>
                <Link href={`/customers/${customer.id}/edit`}>
                  <Button size="sm" variant="secondary">
                    <PencilIcon className="h-4 w-4" />
                    <span>Edit</span>
                  </Button>
                </Link>
                <button
                  type="button"
                  aria-label={`Delete ${customer.name}`}
                  onClick={() => {
                    if (confirm(`Are you sure you want to delete "${customer.name}"?`)) {
                      onDelete?.(customer.id);
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                >
                  <TrashIcon className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
