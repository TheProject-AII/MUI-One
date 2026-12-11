import React, { useEffect, useState } from 'react'
import { useMetricsStore } from '../stores/metricsStore'
import Header from '../components/Header'
import KPICard from '../components/KPICard'
import AlertCard from '../components/AlertCard'

export default function AdminDashboard() {
  const { metrics, fetchMetrics, isLoading, alerts } = useMetricsStore()
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    // Subscribe to real-time metrics
    fetchMetrics('all')
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <Header title="Admin Dashboard" />

      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">System Monitoring</h1>
          <p className="text-gray-600">Real-time server & financial metrics</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('monitoring')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              activeTab === 'monitoring'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Server Monitoring
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`px-6 py-2 rounded-lg font-semibold transition relative ${
              activeTab === 'alerts'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Alerts
            {alerts?.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                {alerts.length}
              </span>
            )}
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading metrics...</p>
          </div>
        ) : (
          <>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <KPICard
                    title="CPU Usage"
                    value={metrics?.system?.cpu || 0}
                    unit="%"
                    threshold={95}
                    icon="💻"
                  />
                  <KPICard
                    title="Memory Usage"
                    value={metrics?.system?.memory || 0}
                    unit="%"
                    threshold={95}
                    icon="🧠"
                  />
                  <KPICard
                    title="Disk Usage"
                    value={metrics?.system?.disk || 0}
                    unit="%"
                    threshold={90}
                    icon="💾"
                  />
                  <KPICard
                    title="Uptime"
                    value={metrics?.system?.uptime || 0}
                    unit="hrs"
                    icon="🟢"
                  />
                </div>

                {/* Financial Metrics Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <KPICard
                    title="Revenue (MTD)"
                    value={metrics?.revenue?.total || 0}
                    unit="IDR"
                    icon="💰"
                  />
                  <KPICard
                    title="Spending (MTD)"
                    value={metrics?.spending?.total || 0}
                    unit="IDR"
                    icon="💸"
                  />
                  <KPICard
                    title="Outstanding Invoices"
                    value={metrics?.invoicing?.outstanding || 0}
                    unit="IDR"
                    icon="📋"
                  />
                  <KPICard
                    title="Active Employees"
                    value={metrics?.hr?.employees || 0}
                    unit="persons"
                    icon="👥"
                  />
                </div>
              </div>
            )}

            {/* Monitoring Tab */}
            {activeTab === 'monitoring' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">System Metrics</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">CPU</span>
                          <span className="font-semibold">{metrics?.system?.cpu || 0}%</span>
                        </div>
                        <div className="bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${metrics?.system?.cpu || 0}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">Memory</span>
                          <span className="font-semibold">{metrics?.system?.memory || 0}%</span>
                        </div>
                        <div className="bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full"
                            style={{ width: `${metrics?.system?.memory || 0}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">Disk</span>
                          <span className="font-semibold">{metrics?.system?.disk || 0}%</span>
                        </div>
                        <div className="bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-yellow-600 h-2 rounded-full"
                            style={{ width: `${metrics?.system?.disk || 0}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Services Status</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">HRIS Service</span>
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">🟢 Running</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Procurement Service</span>
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">🟢 Running</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Invoicing Service</span>
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">🟢 Running</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Database</span>
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">🟢 Healthy</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Alerts Tab */}
            {activeTab === 'alerts' && (
              <div className="space-y-4">
                {alerts && alerts.length > 0 ? (
                  alerts.map((alert, index) => (
                    <AlertCard key={index} alert={alert} />
                  ))
                ) : (
                  <div className="bg-white rounded-lg shadow p-6 text-center">
                    <p className="text-gray-600">✅ No active alerts</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
