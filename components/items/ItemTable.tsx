import { Item } from '@/types/domain';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from '@/components/ui/Table';
import { formatCurrency } from '@/lib/formatCurrency';
import { EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface ItemTableProps {
  items: Item[];
  onDelete?: (id: string) => void;
}

export function ItemTable({ items, onDelete }: ItemTableProps) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Category</TableHeaderCell>
          <TableHeaderCell>Purchase Price</TableHeaderCell>
          <TableHeaderCell>Current Value</TableHeaderCell>
          <TableHeaderCell>Room</TableHeaderCell>
          <TableHeaderCell>Actions</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.name}</TableCell>
            <TableCell>{item.category}</TableCell>
            <TableCell>{formatCurrency(item.purchasePrice)}</TableCell>
            <TableCell>{formatCurrency(item.currentValue)}</TableCell>
            <TableCell>{item.room}</TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Link href={`/items/${item.id}`}>
                  <Button size="sm" variant="secondary">
                    <EyeIcon className="h-4 w-4" />
                    <span>View</span>
                  </Button>
                </Link>
                <Link href={`/items/${item.id}/edit`}>
                  <Button size="sm" variant="secondary">
                    <PencilIcon className="h-4 w-4" />
                    <span>Edit</span>
                  </Button>
                </Link>
                <button
                  type="button"
                  aria-label={`Delete ${item.name}`}
                  onClick={() => {
                    if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
                      onDelete?.(item.id);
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
