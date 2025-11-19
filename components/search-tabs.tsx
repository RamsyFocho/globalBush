'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FlightSearchForm } from '@/components/flight-search-form'
import { HotelSearchForm } from '@/components/hotel-search-form'
import { PackageSearchForm } from '@/components/package-search-form'
import {
  Plane,
  Building,
  Package,
  Briefcase,
  Gift,
  ArrowLeft,
  IdCard,
  ChevronRight,
  LucideIcon,
} from 'lucide-react'

// Types
interface SubItem {
  href: string
  label: string
}

interface TabDataItem {
  id: string
  label: string
  icon: LucideIcon
  iconColor: string
  bgColor: string
  type: 'form' | 'redirect' | 'dropdown'
  component?: React.ComponentType
  href?: string
  subItems?: SubItem[]
}

interface DropdownMenuProps {
  subItems: SubItem[]
  onClose: () => void
}

interface MobileDropdownViewProps {
  tab: TabDataItem
}

// // Mock components for the additional tabs
// const ListPropertyForm = () => (
// 	<div className="p-4 text-center text-gray-600">
// 		List Your Property Form
// 	</div>
// );
// const BusinessTravelForm = () => (
// 	<div className="p-4 text-center text-gray-600">Business Travel Form</div>
// );
// const ManageBookingsForm = () => (
// 	<div className="p-4 text-center text-gray-600">
// 		Manage My Bookings Form
// 	</div>
// );
// const TravelExtrasForm = () => (
// 	<div className="p-4 text-center text-gray-600">Travel Extras Form</div>
// );

const tabData: TabDataItem[] = [
  {
    id: 'flights',
    label: 'Flight',
    icon: Plane,
    component: FlightSearchForm,
    iconColor: 'text-blue-500',
    bgColor: 'bg-blue-50',
    type: 'form',
  },
  {
    id: 'hotels',
    label: 'Hotels',
    icon: Building,
    component: HotelSearchForm,
    iconColor: 'text-green-500',
    bgColor: 'bg-green-50',
    type: 'form',
  },
  {
    id: 'holidays',
    label: 'Holidays',
    icon: Package,
    component: PackageSearchForm,
    iconColor: 'text-purple-500',
    bgColor: 'bg-purple-50',
    type: 'form',
  },
  {
    id: 'packages',
    label: 'Packages',
    icon: Gift,
    iconColor: 'text-pink-500',
    bgColor: 'bg-pink-50',
    type: 'dropdown',
    subItems: [
      { href: '/packages/holiday', label: 'Holiday Packages' },
      { href: '/packages/wedding', label: 'Wedding' },
      { href: '/packages/marriage', label: 'Marriage Proposals' },
    ],
  },
  {
    id: 'property',
    label: 'Visas',
    icon: IdCard,
    iconColor: 'text-indigo-500',
    bgColor: 'bg-indigo-50',
    type: 'redirect',
    href: '/visa',
  },
  {
    id: 'business',
    label: 'Business & Travel',
    icon: Briefcase,
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    type: 'dropdown',
    subItems: [
      { href: '/tourism', label: 'Tourism' },
      { href: '/car-rentals', label: 'Car Rentals' },
      { href: '/tourism/tours', label: 'Guided Tours' },
    ],
  },
]

// Dropdown component for packages and business travel
const DropdownMenu: React.FC<DropdownMenuProps> = ({ subItems, onClose }) => {
  const router = useRouter()

  const handleItemClick = (href: any) => {
    router.push(href)
    onClose()
  }

  return (
    <div className="absolute top-full left-0 right-0 mt-2 p-5 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
      {subItems.map((item, index) => (
        <button
          key={index}
          onClick={() => handleItemClick(item.href)}
          className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between group"
        >
          <span className="text-sm text-gray-700 group-hover:text-blue-600">
            {item.label}
          </span>
          <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
        </button>
      ))}
    </div>
  )
}

export function SearchTabs() {
  const [activeTab, setActiveTab] = useState<string>('flights')
  const [isMobileViewOpen, setIsMobileViewOpen] = useState<boolean>(false)
  const [showDropdown, setShowDropdown] = useState<string | null>(null)
  const [showPopup, setShowPopup] = useState<string | null>(null)
  const router = useRouter()

  const handleMobileTabClick = (tab: TabDataItem) => {
    if (tab.type === 'form') {
      setActiveTab(tab.id)
      setIsMobileViewOpen(true)
    } else if (tab.type === 'redirect' && tab.href) {
      router.push(tab.href)
    } else if (tab.type === 'dropdown') {
      // Show popup for dropdown options
      setShowPopup(tab.id)
    }
  }

  const handleBackToGrid = () => {
    setIsMobileViewOpen(false)
    setShowDropdown(null)
    setShowPopup(null)
  }

  const handleDesktopTabClick = (tab: TabDataItem) => {
    if (tab.type === 'redirect' && tab.href) {
      router.push(tab.href)
      return
    }
    if (tab.type === 'dropdown') {
      setShowPopup(tab.id)
      return
    }
    setShowDropdown(null)
    setShowPopup(null)
  }

  const handleDropdownToggle = (tabId: string) => {
    setShowDropdown(showDropdown === tabId ? null : tabId)
  }

  // Popup component for dropdown options
  const OptionsPopup: React.FC<{ tab: TabDataItem }> = ({ tab }) => {
    if (!tab.subItems) return null

    return (
      <>
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowPopup(null)}
        >
          {/* Popup Content */}
          <div
            className="bg-white rounded-lg shadow-xl max-w-sm w-full max-h-96 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-200 flex items-center gap-3">
              <tab.icon className={`h-6 w-6 ${tab.iconColor}`} />
              <h2 className="text-lg font-semibold text-gray-800">
                {tab.label}
              </h2>
            </div>

            {/* Options */}
            <div className="p-2">
              {tab.subItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    router.push(item.href)
                    setShowPopup(null)
                  }}
                  className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-between group"
                >
                  <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">
                    {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                </button>
              ))}
            </div>

            {/* Close Button */}
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => setShowPopup(null)}
                className="w-full p-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </>
    )
  }

  // Mobile dropdown view component
  const MobileDropdownView: React.FC<MobileDropdownViewProps> = ({ tab }) => {
    return (
      <div className="p-4 space-y-3">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Choose {tab.label}
        </h2>
        {tab.subItems?.map((item, index) => (
          <button
            key={index}
            onClick={() => router.push(item.href)}
            className="w-full p-4 bg-gray-50 hover:bg-blue-50 border border-gray-200 rounded-lg transition-colors flex items-center justify-between group"
          >
            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">
              {item.label}
            </span>
            <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600" />
          </button>
        ))}
      </div>
    )
  }

  // Mobile View - Single Tab Page
  if (isMobileViewOpen) {
    const currentTab = tabData.find((tab) => tab.id === activeTab)
    const IconComponent = currentTab?.icon || Plane
    const FormComponent = currentTab?.component || FlightSearchForm

    return (
      <div className="lg:hidden fixed left-0 right-0 top-0 h-screen overflow-scroll bg-white z-50">
        {/* Mobile Header */}
        <div className="bg-white shadow-sm border-b py-3 flex items-center gap-3">
          <button
            onClick={handleBackToGrid}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <IconComponent className="h-6 w-6 text-blue-600" />
          <h1 className="text-lg font-semibold text-gray-800">
            {currentTab?.label}
          </h1>
        </div>

        {/* Mobile Form Content */}
        <div className="bg-white h-full overflow-y-auto">
          {currentTab?.type === 'form' && currentTab.component && (
            <currentTab.component />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-5xl mx-auto relative sm:px-2.5 lg:px-8">
      {/* Mobile Grid View */}
      <div className="lg:hidden w-full">
        <div className="grid grid-cols-3 gap-2 w-full">
          {tabData.map((tab) => {
            const IconComponent = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => handleMobileTabClick(tab)}
                className={`flex flex-col items-center justify-center gap-1 p-2.5 ${tab.bgColor} border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md aspect-square w-full min-h-[85px]`}
              >
                <div className="flex items-center justify-center flex-1">
                  <IconComponent
                    className={`h-8 w-8 ${tab.iconColor} flex-shrink-0`}
                  />
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-[10px] font-medium text-gray-700 text-center leading-tight px-1">
                    {tab.label}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop Tabs View */}
      <div className="hidden lg:block">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Tabs Container - Overlapping the search form */}
          <div className="bg-white rounded-lg shadow-md py-8 p-2 sm:p-4 w-full sm:w-fit mx-auto relative z-10 -mb-8 sm:-mb-12">
            <TabsList className="flex justify-center gap-2 sm:gap-4 lg:gap-8 bg-transparent p-0 h-auto w-full overflow-x-auto">
              {tabData.slice(0, 4).map((tab) => {
                const IconComponent = tab.icon
                return (
                  <div key={tab.id} className="relative">
                    <TabsTrigger
                      value={tab.id}
                      onClick={() => handleDesktopTabClick(tab)}
                      className="group relative flex flex-col items-center gap-1 sm:gap-2 py-2 sm:py-3 px-3 sm:px-4 lg:px-6 bg-transparent border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 text-gray-600 hover:text-blue-600 rounded-none min-w-0 flex-1 sm:flex-none transition-all duration-200 overflow-hidden"
                    >
                      <div className="absolute bottom-0 left-0 h-0.5 bg-blue-500 transition-all duration-300 ease-out w-0 group-hover:w-full group-data-[state=active]:w-full"></div>
                      <IconComponent className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
                      <span className="text-xs sm:text-sm lg:text-base font-medium whitespace-nowrap">
                        {tab.label}
                      </span>
                    </TabsTrigger>
                  </div>
                )
              })}
            </TabsList>
          </div>

          {/* Search Form Container */}
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 pt-8 sm:pt-12 border border-gray-200 relative z-0">
            {tabData
              .filter((tab) => tab.type === 'form')
              .map((tab) => {
                const FormComponent = tab.component
                if (!FormComponent) return null
                return (
                  <TabsContent key={tab.id + tab.label} value={tab.id}>
                    <FormComponent />
                  </TabsContent>
                )
              })}
          </div>
        </Tabs>
      </div>

      {/* Options Popup - Shows for both mobile and desktop */}
      {showPopup && (
        <OptionsPopup tab={tabData.find((tab) => tab.id === showPopup)!} />
      )}

      {/* Overlay to close dropdown (desktop only) */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(null)}
        />
      )}
    </div>
  )
}
