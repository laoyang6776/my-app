'use client'

import { useState } from 'react'

interface TooltipProps {
  title: string
  explanation: string
  children: React.ReactNode
}

export default function Tooltip({ title, explanation, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="cursor-help"
      >
        {children}
      </div>
      
      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 z-50 whitespace-nowrap">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-4 py-2 rounded-xl shadow-2xl border border-gray-600 backdrop-blur-sm inline-flex items-center">
            <div className="flex items-center space-x-2">
              <span className="text-blue-300 font-medium text-sm">{title}:</span>
              <span className="text-gray-100 text-sm">{explanation}</span>
            </div>
            {/* 现代化箭头 */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2">
              <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-transparent border-t-gray-800"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}