import React from 'react'

export default function ViewPopup({ data, onClose }) {
  const formatValue = (value) => {
    if (typeof value === 'object' && value !== null) {
      // Handle address object specially
      if (value.city && value.state && value.pincode) {
        return `${value.city}, ${value.state}, ${value.pincode}`
      }
      return JSON.stringify(value, null, 2)
    }
    return String(value)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 shadow-lg w-96 max-h-[80vh] overflow-y-auto">
        <h3 className="text-xl font-semibold mb-4">Details</h3>
        <div className="space-y-3 text-sm text-gray-700">
          {Object.entries(data).map(([k, v]) => (
            <div key={k} className="border-b pb-2">
              <div className="font-medium capitalize">{k.replace(/_/g, ' ')}</div>
              <div className="whitespace-pre-wrap">{formatValue(v)}</div>
            </div>
          ))}
        </div>
        <button 
          onClick={onClose} 
          className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  )
}