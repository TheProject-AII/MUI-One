import React, { useEffect, useState } from 'react'

export default function KPICard({ title, value, unit, trend, threshold, icon }) {
  const [isAlert, setIsAlert] = useState(false)
  const [isBlinking, setIsBlinking] = useState(false)

  useEffect(() => {
    if (threshold && value > threshold) {
      setIsAlert(true)
      // Trigger blinking animation
      setIsBlinking(true)
      // Play alert sound
      playAlertSound()
    } else {
      setIsAlert(false)
      setIsBlinking(false)
    }
  }, [value, threshold])

  const playAlertSound = () => {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = 1000 // Frequency in Hz
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  const formatValue = (val) => {
    if (typeof val === 'number') {
      if (val >= 1000000) {
        return (val / 1000000).toFixed(1) + 'M'
      } else if (val >= 1000) {
        return (val / 1000).toFixed(1) + 'K'
      }
      return val.toFixed(0)
    }
    return val
  }

  return (
    <div
      className={`rounded-lg shadow p-6 transition-all ${
        isBlinking
          ? 'bg-red-100 border-2 border-red-600 animate-pulse'
          : 'bg-white border border-gray-200'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-700 font-semibold">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className={`text-3xl font-bold ${isAlert ? 'text-red-600' : 'text-gray-900'}`}>
          {formatValue(value)}
        </span>
        <span className="text-gray-600 text-sm">{unit}</span>
      </div>

      {isAlert && (
        <p className="text-red-600 text-sm font-semibold">⚠️ ALERT: Above threshold</p>
      )}

      {trend && (
        <p className={`text-sm ${trend > 0 ? 'text-red-600' : 'text-green-600'}`}>
          {trend > 0 ? '📈' : '📉'} {Math.abs(trend)}% from last period
        </p>
      )}
    </div>
  )
}
