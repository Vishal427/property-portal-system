'use client'

import { useMemo, useState } from 'react'
import { ColumnDef, flexRender, getCoreRowModel, getSortedRowModel, useReactTable, type SortingState } from '@tanstack/react-table'
import type { HousingListing } from './lib/api-market'

interface ListingsTableProps {
  listings: HousingListing[]
}

export default function ListingsTable({ listings }: ListingsTableProps) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [pageIndex, setPageIndex] = useState(0)
  const pageSize = 10

  const columns = useMemo<ColumnDef<HousingListing>[]>(
    () => [
      {
        header: 'Address',
        accessorKey: 'address',
      },
      {
        header: 'Location',
        accessorKey: 'location',
      },
      {
        header: 'Price',
        accessorKey: 'price',
        cell: (info) => `$${info.getValue<number>().toLocaleString()}`,
      },
      {
        header: 'Sqft',
        accessorKey: 'square_footage',
      },
      {
        header: 'Bedrooms',
        accessorKey: 'bedrooms',
      },
      {
        header: 'Bathrooms',
        accessorKey: 'bathrooms',
      },
      {
        header: 'School',
        accessorKey: 'school_rating',
      },
    ],
    [],
  )

  const table = useReactTable({
    data: listings,
    columns,
    state: {
      sorting,
    },
    enableSorting: true,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  const pageCount = Math.ceil(listings.length / pageSize)
  const pagedRows = table.getRowModel().rows.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize)

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Filtered Listings</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-3 py-3 text-left font-semibold text-slate-700">
                    {header.isPlaceholder ? null : (
                      <button type="button" onClick={header.column.getToggleSortingHandler()} className="flex items-center gap-2">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {{ asc: '↑', desc: '↓' }[header.column.getIsSorted() as string] ?? null}
                      </button>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-slate-200">
            {pagedRows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="whitespace-nowrap px-3 py-3 text-slate-700">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 text-sm text-slate-600">
        <span>
          Page {pageIndex + 1} of {pageCount}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={pageIndex === 0}
            onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-slate-700 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={pageIndex >= pageCount - 1}
            onClick={() => setPageIndex((prev) => Math.min(prev + 1, pageCount - 1))}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-slate-700 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
