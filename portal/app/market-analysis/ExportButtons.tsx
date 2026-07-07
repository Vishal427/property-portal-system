'use client'

import Button from '@/components/ui/Button'
import { downloadExport } from './lib/api-market'

export default function ExportButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button type="button" onClick={() => downloadExport('csv')}>
        Export CSV
      </Button>
      <Button type="button" onClick={() => downloadExport('pdf')}>
        Export PDF
      </Button>
    </div>
  )
}
