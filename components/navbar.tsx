'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Globe,
  Palette,
  DollarSign,
  Plane,
  Hotel,
  Package,
  Shield,
  Car,
  MapPin,
  FileText,
  Sparkles,
  UserCircle,
  Settings,
  CreditCard,
  ShoppingBagIcon
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ThemeToggle } from '@/components/theme-toggle'
import CurrencyDropdown from '@/components/CurrencyDropdown'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import LanguageToggle from './LanguageToggle'

export function Navbar() {
  const t = useTranslations('home.nav')
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openSubMenus, setOpenSubMenus] = useState<Set<string>>(new Set())
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Icon mapping for navigation items
  const getNavIcon = (label: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      [t('flights')]: <Plane className="h-5 w-5" />,
      [t('hotels')]: <Hotel className="h-5 w-5" />,
      // [t('packages')]: <Package className="h-5 w-5" />,
      [t('visas')]: <FileText className="h-5 w-5" />,
      // [t('transfers')]: <MapPin className="h-5 w-5" />,
      // [t('car-rentals')]: <Car className="h-5 w-5" />,
      // [t('insurance')]: <Shield className="h-5 w-5" />,
      // ["E-sim"]: <CreditCard className="h-5 w-5" />,
      ["Marketplace"]: <ShoppingBagIcon className="h-5 w-5" />,
    }
    return icons[label] || <Sparkles className="h-5 w-5" />
  }

  const getSubItemIcon = (label: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      [t('sub-items.activities')]: <Sparkles className="h-4 w-4" />,
      [t('sub-items.holiday-packages')]: <Package className="h-4 w-4" />,
      [t('sub-items.wedding')]: <Sparkles className="h-4 w-4" />,
      [t('sub-items.marriage-proposals')]: <Sparkles className="h-4 w-4" />,
    }
    return icons[label] || <Sparkles className="h-4 w-4" />
  }

  const navItems = [
    { href: '/', label: t('flights') },
    { href: '/hotels', label: t('hotels') },
    { href: '/visa', label: t('visas') },
    { href: '/market-place', label: "Marketplace" },
    // {
    //   label: t('packages'),
    //   subItems: [
    //     { href: '/packages/activity', label: t('sub-items.activities') },
    //     { href: '/packages/holiday', label: t('sub-items.holiday-packages') },
    //     { href: '/packages/wedding', label: t('sub-items.wedding') },
    //     {
    //       href: '/packages/marriage',
    //       label: t('sub-items.marriage-proposals'),
    //     },
    //   ],
    // },
    
    // { href: '/transfers', label: t('transfers') },
    // { href: '/car-rentals', label: t('car-rentals') },
    // { href: '/insurance', label: t('insurance') },
    // { href: '/e-sim', label: "E-sim"},
  ]

  const isActiveLink = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/')
  }

  const toggleSubMenu = (label: string) => {
    setOpenSubMenus((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(label)) {
        newSet.delete(label)
      } else {
        newSet.add(label)
      }
      return newSet
    })
  }

  return (
    <nav
      className={cn(
        'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b transition-all duration-300 sticky top-0 z-50',
        isScrolled
          ? 'shadow-lg border-gray-200/50 dark:border-gray-700/50'
          : 'shadow-sm border-gray-100 dark:border-gray-800'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 flex-shrink-0"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative w-48 h-[6rem] sm:w-60 md:h-[8rem]">
              <Image
                src={'/GlobalBushIATA.jpeg'}
                alt="Global Bush Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) =>
              item.subItems ? (
                <DropdownMenu key={item.label}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className={cn(
                        'font-medium text-base px-3 py-2 h-auto transition-all duration-200 relative group',
                        item.subItems.some((subItem) =>
                          isActiveLink(subItem.href)
                        )
                          ? 'text-purple-600 dark:text-purple-400'
                          : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/50'
                      )}
                    >
                      {item.label}
                      <ChevronDown className="ml-1 h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                      {item.subItems.some((subItem) =>
                        isActiveLink(subItem.href)
                      ) && (
                        <div className="absolute bottom-0 left-3 right-3 h-0.5 bg-purple-600 dark:bg-purple-400 rounded-full" />
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="center"
                    className="w-48 mt-2 shadow-xl border border-gray-100 dark:border-gray-800"
                  >
                    {item.subItems.map((subItem) => (
                      <DropdownMenuItem
                        key={subItem.href}
                        asChild
                        className="py-2.5"
                      >
                        <Link
                          href={subItem.href}
                          className={cn(
                            'w-full text-sm transition-colors',
                            isActiveLink(subItem.href)
                              ? 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50'
                              : 'text-gray-700 dark:text-gray-300'
                          )}
                        >
                          {subItem.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'font-medium text-base px-3 py-2 rounded-lg transition-all duration-200 relative',
                    isActiveLink(item.href)
                      ? 'text-purple-600 dark:text-purple-400'
                      : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/50'
                  )}
                >
                  {item.label}
                  {isActiveLink(item.href) && (
                    <div className="absolute bottom-0 left-3 right-3 h-0.5 bg-purple-600 dark:bg-purple-400 rounded-full" />
                  )}
                </Link>
              )
            )}
          </div>

          {/* Desktop Controls */}
          <div className="hidden lg:flex items-center space-x-2">
            <CurrencyDropdown />
            <LanguageToggle />
            <ThemeToggle />
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center ">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-10 w-10 p-0 hover:bg-purple-50 dark:hover:bg-purple-950/50 rounded-full transition-all duration-200"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className=" w-[95vw] max-w-sm p-0 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800"
              >
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                          <UserCircle className="h-6 w-6" />
                        </div>
                        <div>
                          <h2 className="font-bold text-lg">Welcome</h2>
                          <p className="text-purple-100 text-sm">
                            Explore our services
                          </p>
                        </div>
                      </div>
                      {/* <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsOpen(false)}
                        className="h-8 w-8 p-0 hover:bg-white/20 rounded-full"
                      >
                        <X className="h-4 w-4" />
                      </Button> */}
                    </div>
                  </div>

                  {/* Main Navigation - Clean Layout */}
                  <div className="flex-1 overflow-y-auto py-4">
                    <div className="space-y-2 px-4">
                      {navItems.map((item) => (
                        <div key={item.href || item.label}>
                          {item.subItems ? (
                            <div className="mb-2">
                              <button
                                onClick={() => toggleSubMenu(item.label)}
                                className={cn(
                                  'flex items-center justify-between w-full p-4 rounded-xl transition-all duration-200',
                                  'bg-white/80 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50',
                                  'hover:bg-purple-50/50 dark:hover:bg-purple-900/20',
                                  openSubMenus.has(item.label) &&
                                    'bg-purple-50/80 dark:bg-purple-900/30'
                                )}
                              >
                                <div className="flex items-center space-x-3">
                                  <div
                                    className={cn(
                                      'p-2 rounded-lg transition-all duration-200',
                                      openSubMenus.has(item.label)
                                        ? 'bg-purple-100 text-purple-600 dark:bg-purple-800 dark:text-purple-300'
                                        : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                                    )}
                                  >
                                    {getNavIcon(item.label)}
                                  </div>
                                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                                    {item.label}
                                  </span>
                                </div>
                                <ChevronRight
                                  className={cn(
                                    'h-4 w-4 transition-transform duration-200',
                                    openSubMenus.has(item.label)
                                      ? 'rotate-90 text-purple-600'
                                      : 'text-gray-400'
                                  )}
                                />
                              </button>

                              {/* Sub-items - Only show when expanded */}
                              {openSubMenus.has(item.label) && (
                                <div className="mt-2 ml-4 space-y-1 animate-in fade-in duration-200">
                                  {item.subItems.map((subItem) => (
                                    <Link
                                      key={subItem.href}
                                      href={subItem.href}
                                      className={cn(
                                        'flex items-center space-x-3 p-3 rounded-lg transition-all duration-200',
                                        isActiveLink(subItem.href)
                                          ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300'
                                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                                      )}
                                      onClick={() => setIsOpen(false)}
                                    >
                                      <div
                                        className={cn(
                                          'p-1.5 rounded-md',
                                          isActiveLink(subItem.href)
                                            ? 'bg-purple-200 text-purple-600 dark:bg-purple-800'
                                            : 'bg-gray-200 text-gray-500 dark:bg-gray-700'
                                        )}
                                      >
                                        {getSubItemIcon(subItem.label)}
                                      </div>
                                      <span className="text-sm font-medium">
                                        {subItem.label}
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <Link
                              href={item.href!}
                              className={cn(
                                'flex items-center space-x-3 p-4 rounded-xl transition-all duration-200 mb-2',
                                'bg-white/80 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50',
                                isActiveLink(item.href!)
                                  ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300 border-purple-200 dark:border-purple-700'
                                  : 'text-gray-900 dark:text-gray-100 hover:bg-purple-50/50 dark:hover:bg-purple-900/20'
                              )}
                              onClick={() => setIsOpen(false)}
                            >
                              <div
                                className={cn(
                                  'p-2 rounded-lg',
                                  isActiveLink(item.href!)
                                    ? 'bg-purple-200 text-purple-600 dark:bg-purple-800'
                                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700'
                                )}
                              >
                                {getNavIcon(item.label)}
                              </div>
                              <span className="font-semibold">
                                {item.label}
                              </span>
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Preferences Section - Fixed Layout */}
                  <div className="border-t border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/30 backdrop-blur-sm p-4">
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm uppercase tracking-wider flex items-center space-x-2 mb-3">
                      <Settings className="h-4 w-4" />
                      <span>Preferences</span>
                    </h3>

                    <div className="space-y-3">
                      {/* Currency - Fixed dropdown width */}
                      <div className="bg-white/80 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50 p-3">
                        <div className="relative flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-green-100 text-green-600 dark:bg-green-800 dark:text-green-300 rounded-lg">
                              <DollarSign className="h-4 w-4" />
                            </div>
                            <div>
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block">
                                Currency
                              </span>
                            </div>
                          </div>
                          <div className=" w-32 mr-2"> {/* Fixed width container */}
                            <CurrencyDropdown />
                          </div>
                        </div>
                      </div>

                      {/* Language */}
                      <div className="bg-white/80 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50 p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-800 dark:text-blue-300 rounded-lg">
                              <Globe className="h-4 w-4" />
                            </div>
                            <div>
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block">
                                Language
                              </span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                Choose your language
                              </span>
                            </div>
                          </div>
                          <LanguageToggle />
                        </div>
                      </div>

                      {/* Theme */}
                      <div className="bg-white/80 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50 p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-purple-100 text-purple-600 dark:bg-purple-800 dark:text-purple-300 rounded-lg">
                              <Palette className="h-4 w-4" />
                            </div>
                            <div>
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block">
                                Theme
                              </span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                Light or dark mode
                              </span>
                            </div>
                          </div>
                          <ThemeToggle />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}