'use client'

import { IoAirplaneOutline } from 'react-icons/io5'
import { MdOutlineChair, MdDirectionsCar } from 'react-icons/md'
import { TbBeach, TbTransfer } from 'react-icons/tb'
import { VscWorkspaceTrusted } from 'react-icons/vsc'

// Create a mapping of icon names to actual components
const iconMap = {
  IoAirplaneOutline,
  MdOutlineChair,
  TbBeach,
  TbTransfer,
  MdDirectionsCar,
  VscWorkspaceTrusted,
}

interface Tab {
  id: string
  label: string
  iconName: string
}

interface TabNavigationProps {
  tabs: Tab[]
  activeTab: string
  onChange?: (tabId: string) => void
}

export function TabNavigation({ tabs, activeTab, onChange }: TabNavigationProps) {
  const handleTabChange = (tabId: string) => {
    // Notify parent to update state immediately for snappy UI
    onChange?.(tabId)
  }

  return (
    <div className="flex flex-nowrap md:flex-wrap overflow-x-auto px-4 gap-x-5 md:gap-y-5 mb-4">
      {tabs.map(({ id, label, iconName }, idx) => {
        const isActive = id === activeTab
        const IconComponent = iconMap[iconName as keyof typeof iconMap]

        return (
          <div key={id + idx}>
            <button
              onClick={() => handleTabChange(id)}
              type="button"
              className={`flex flex-col space-y-2 items-center rounded-full transition-all duration-300 sm:hidden`}
              aria-selected={isActive}
              aria-controls={`${id}-tabpanel`}
              id={`${id}-tab`}
            >
              <div
                className={`flex items-center rounded-full p-3 transition-all duration-300 ${
                  isActive
                    ? 'bg-white text-purple-900 shadow-lg'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                <IconComponent className="w-5 h-5 flex-shrink-0" />
              </div>
              <span className="font-medium text-white text-xs sm:text-sm uppercase whitespace-nowrap">
                {label}
              </span>
            </button>
            <button
              onClick={() => handleTabChange(id)}
              type="button"
              className={`hidden sm:flex items-center rounded-full px-4 py-3 transition-all duration-300 ${
                isActive
                  ? 'bg-white text-purple-900 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              aria-selected={isActive}
              aria-controls={`${id}-tabpanel`}
              id={`${id}-tab`}
            >
              <IconComponent className="w-5 h-5 mr-2 flex-shrink-0" />
              <span className="font-medium text-xs sm:text-sm uppercase whitespace-nowrap">
                {label}
              </span>
            </button>
          </div>
        )
      })}
    </div>
  )
}
