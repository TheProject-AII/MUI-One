import React, { useEffect } from 'react'
import { useMetricsStore } from '../stores/metricsStore'
import Header from '../components/Header'
import KPICard from '../components/KPICard'

export default function DirectorDashboard() {
  const { metrics, fetchMetrics, isLoading } = useMetricsStore()

  useEffect(() => {
    fetchMetrics('financial')
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <Header title="Executive Dashboard" />

      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Financial Overview</h1>
          <p className="text-gray-600">Real-time monitoring of company financials</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading metrics...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Cash Flow Cards */}
            <KPICard
              title="Total Revenue (MTD)"
              value={metrics?.revenue?.total || 0}
              unit="IDR"
              trend={metrics?.revenue?.trend}
              icon="💰"
            />
            <KPICard
              title="Total Spending (MTD)"
              value={metrics?.spending?.total || 0}
              unit="IDR"
              trend={metrics?.spending?.trend}
              icon="💸"
            />
            <KPICard
              title="Outstanding Invoices"
              value={metrics?.invoicing?.outstanding || 0}
              unit="IDR"
              icon="📋"
            />
            <KPICard
              title="Budget Utilization"
              value={metrics?.budget?.utilization || 0}
              unit="%"
              icon="🏧"
            />
          </div>
        )}

        {/* Charts Section - TODO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Cash Flow Trend</h3>
            <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
              <p className="text-gray-500">Chart coming soon...</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Spending by Category</h3>
            <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
              <p className="text-gray-500">Chart coming soon...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
