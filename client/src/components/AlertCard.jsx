import React from 'react'

export default function AlertCard({ alert }) {
  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical':
        return 'bg-red-100 border-red-300 text-red-800'
      case 'warning':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800'
      default:
        return 'bg-blue-100 border-blue-300 text-blue-800'
    }
  }

  const getSeverityIcon = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical':
        return '🔴'
      case 'warning':
        return '🟡'
      default:
        return '🔵'
    }
  }

  return (
    <div className={`border-2 rounded-lg p-4 ${getSeverityColor(alert?.severity)}`}>
      <div className="flex items-start justify-between">
        <div className="flex gap-3">
          <span className="text-2xl">{getSeverityIcon(alert?.severity)}</span>
          <div>
            <h4 className="font-bold">{alert?.title}</h4>
            <p className="text-sm">{alert?.message}</p>
            {alert?.value && (
              <p className="text-sm mt-1">
                <strong>Current value:</strong> {alert?.value}
              </p>
            )}
          </div>
        </div>
        <span className="text-xs opacity-75">{alert?.timestamp}</span>
      </div>
    </div>
  )
}
