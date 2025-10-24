"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getAuditLog } from "@/lib/metrics"

export function AuditLog() {
  const logs = getAuditLog()

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold text-navy mb-4">Bitácora de Auditoría</h3>
      <div className="space-y-3">
        {logs.map((log, i) => (
          <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
            <div>
              <div className="font-semibold text-gray-900">{log.action}</div>
              <div className="text-xs text-gray-600">{log.user}</div>
            </div>
            <div className="text-right">
              <Badge className={log.status === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                {log.status}
              </Badge>
              <div className="text-xs text-gray-500 mt-1">{log.timestamp.toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
