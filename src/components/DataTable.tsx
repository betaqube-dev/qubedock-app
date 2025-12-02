import { cn } from '../lib/utils';

export type Column<T> = {
  key: keyof T | string;
  header: string;
  className?: string;
  render?: (row: T) => React.ReactNode;
};

type DataTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  emptyMessage?: string;
};

function DataTable<T>({ data, columns, emptyMessage = 'Sem registros' }: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/5 bg-surface-200">
      <table className="min-w-full border-collapse text-sm">
        <thead className="bg-surface-300/70 text-left text-slate-300">
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)} className={cn('px-4 py-3 font-medium', column.className)}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-slate-200">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-6 text-center text-slate-500">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={idx} className="hover:bg-surface-300/40">
                {columns.map((column) => (
                  <td key={String(column.key)} className={cn('px-4 py-3', column.className)}>
                    {column.render ? column.render(row) : (row as any)[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
