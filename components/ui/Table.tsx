import React from 'react';

type TableProps = React.TableHTMLAttributes<HTMLTableElement>;
type TableHeadProps = React.HTMLAttributes<HTMLTableSectionElement>;
type TableBodyProps = React.HTMLAttributes<HTMLTableSectionElement>;
type TableRowProps = React.HTMLAttributes<HTMLTableRowElement>;
type TableHeaderCellProps = React.ThHTMLAttributes<HTMLTableCellElement>;
type TableCellProps = React.TdHTMLAttributes<HTMLTableCellElement>;

export function Table({ className = '', ...props }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full min-w-[600px] bg-white rounded-lg overflow-hidden ${className}`} {...props} />
    </div>
  );
}

export function TableHead({ className = '', ...props }: TableHeadProps) {
  return <thead className={`bg-white border-b border-gray-100 ${className}`} {...props} />;
}

export function TableBody({ className = '', ...props }: TableBodyProps) {
  return <tbody className={`divide-y divide-gray-100 ${className}`} {...props} />;
}

export function TableRow({ className = '', ...props }: TableRowProps) {
  return <tr className={`hover:bg-slate-50 ${className}`} {...props} />;
}

export function TableHeaderCell({ className = '', ...props }: TableHeaderCellProps) {
  return (
    <th className={`px-4 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wide ${className}`} {...props} />
  );
}

export function TableCell({ className = '', ...props }: TableCellProps) {
  return <td className={`px-4 py-3 text-sm text-gray-800 ${className}`} {...props} />;
}
