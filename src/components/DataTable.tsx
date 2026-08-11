import { useMemo, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react'
import { EmptyState } from './ui'

export interface Column<T> {
  key: string
  header: string
  render: (row: T) => ReactNode
  sortValue?: (row: T) => string | number
  align?: 'left' | 'right' | 'center'
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  pageSize = 8,
  onRowClick,
  emptyTitle = 'No records found',
  emptyMessage = 'Try adjusting your search or filters.',
}: {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  pageSize?: number
  onRowClick?: (row: T) => void
  emptyTitle?: string
  emptyMessage?: string
}) {
  const [page, setPage] = useState(0)
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<1 | -1>(1)

  const sorted = useMemo(() => {
    if (!sortKey) return rows
    const col = columns.find((c) => c.key === sortKey)
    if (!col?.sortValue) return rows
    return [...rows].sort((a, b) => {
      const av = col.sortValue!(a)
      const bv = col.sortValue!(b)
      if (av < bv) return -sortDir
      if (av > bv) return sortDir
      return 0
    })
  }, [rows, sortKey, sortDir, columns])

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, pageCount - 1)
  const pageRows = sorted.slice(safePage * pageSize, (safePage + 1) * pageSize)

  if (rows.length === 0) {
    return (
      <div className="neo-card">
        <EmptyState title={emptyTitle} message={emptyMessage} />
      </div>
    )
  }

  return (
    <div className="neo-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="table-premium">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} className={c.align === 'right' ? '!text-right' : c.align === 'center' ? '!text-center' : ''}>
                  {c.sortValue ? (
                    <button
                      className="inline-flex items-center gap-1 hover:text-gold-700 transition-colors uppercase tracking-wider font-semibold"
                      onClick={() => {
                        if (sortKey === c.key) setSortDir((d) => (d === 1 ? -1 : 1))
                        else { setSortKey(c.key); setSortDir(1) }
                      }}
                    >
                      {c.header}
                      <ArrowUpDown size={11} className={sortKey === c.key ? 'text-gold-600' : 'opacity-40'} />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr
                key={rowKey(row)}
                onClick={() => onRowClick?.(row)}
                className={onRowClick ? '!cursor-pointer' : ''}
              >
                {columns.map((c) => (
                  <td key={c.key} className={c.align === 'right' ? 'text-right' : c.align === 'center' ? 'text-center' : ''}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pageCount > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-ivory-200">
          <p className="text-xs text-charcoal-muted">
            Showing {safePage * pageSize + 1}–{Math.min((safePage + 1) * pageSize, sorted.length)} of {sorted.length}
          </p>
          <div className="flex items-center gap-1">
            <button className="neo-btn-ghost !p-1.5 !rounded-lg disabled:opacity-40" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
              <ChevronLeft size={15} />
            </button>
            <span className="text-xs font-semibold text-charcoal-light px-2">{safePage + 1} / {pageCount}</span>
            <button className="neo-btn-ghost !p-1.5 !rounded-lg disabled:opacity-40" disabled={safePage >= pageCount - 1} onClick={() => setPage(safePage + 1)}>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
