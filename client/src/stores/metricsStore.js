import { create } from 'zustand'

export const useMetricsStore = create((set) => ({
  metrics: {
    system: {
      cpu: 0,
      memory: 0,
      disk: 0,
      uptime: 0,
    },
    revenue: {
      total: 0,
      trend: 0,
    },
    spending: {
      total: 0,
      trend: 0,
    },
    invoicing: {
      outstanding: 0,
    },
    budget: {
      utilization: 0,
    },
    hr: {
      employees: 0,
    },
  },
  alerts: [],
  isLoading: false,
  error: null,

  fetchMetrics: async (type) => {
    set({ isLoading: true })
    try {
      // TODO: Connect to actual API
      // For now, generate mock data
      const mockMetrics = {
        system: {
          cpu: Math.random() * 100,
          memory: Math.random() * 100,
          disk: Math.random() * 100,
          uptime: Math.floor(Math.random() * 1000),
        },
        revenue: {
          total: Math.floor(Math.random() * 1000000000),
          trend: Math.random() * 20 - 10,
        },
        spending: {
          total: Math.floor(Math.random() * 500000000),
          trend: Math.random() * 20 - 10,
        },
        invoicing: {
          outstanding: Math.floor(Math.random() * 100000000),
        },
        budget: {
          utilization: Math.floor(Math.random() * 100),
        },
        hr: {
          employees: Math.floor(Math.random() * 500 + 100),
        },
      }

      set({
        metrics: mockMetrics,
        isLoading: false,
      })
    } catch (error) {
      set({
        error: error.message || 'Failed to fetch metrics',
        isLoading: false,
      })
    }
  },

  updateMetric: (path, value) => {
    set((state) => {
      const newMetrics = { ...state.metrics }
      const keys = path.split('.')
      let current = newMetrics

      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]]
      }

      current[keys[keys.length - 1]] = value

      // Check for alerts
      const alerts = []
      if (newMetrics.system.cpu > 95) {
        alerts.push({
          id: 'cpu-critical',
          severity: 'CRITICAL',
          title: 'CPU Critical',
          message: `CPU usage is ${newMetrics.system.cpu.toFixed(1)}%`,
          value: `${newMetrics.system.cpu.toFixed(1)}%`,
          timestamp: new Date().toLocaleTimeString(),
        })
      }
      if (newMetrics.system.memory > 95) {
        alerts.push({
          id: 'memory-critical',
          severity: 'CRITICAL',
          title: 'Memory Critical',
          message: `Memory usage is ${newMetrics.system.memory.toFixed(1)}%`,
          value: `${newMetrics.system.memory.toFixed(1)}%`,
          timestamp: new Date().toLocaleTimeString(),
        })
      }

      return {
        metrics: newMetrics,
        alerts,
      }
    })
  },

  clearAlerts: () => {
    set({ alerts: [] })
  },
}))
