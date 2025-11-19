import { CheckIcon, ChevronDown, Search, X, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import React, { Dispatch, SetStateAction, useEffect, useRef, useState, useMemo, memo } from 'react'

export type SetState<T> = Dispatch<SetStateAction<T>>

export type SelectOption = {
  value: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
}

export interface InputSelectProvided {
  options: SelectOption[]
  onValueChange?: (v: string) => void
  placeholder: string
  clearable: boolean
  disabled: boolean
  selectedValue: string
  setSelectedValue: SetState<string>
  isPopoverOpen: boolean
  setIsPopoverOpen: SetState<boolean>
  onOptionSelect: (v: string) => void
  onClearAllOptions: () => void
  isLoading: boolean
}

const OptionItem = memo(({ 
  option, 
  isSelected, 
  onSelect 
}: { 
  option: SelectOption
  isSelected: boolean
  onSelect: () => void
}) => (
  <div
    className={cn(
      'flex items-center px-3 py-2 cursor-pointer select-none',
      'hover:bg-gray-100 dark:hover:bg-gray-700',
      isSelected && 'bg-gray-50 dark:bg-gray-800'
    )}
    onMouseDown={(e) => {
      e.preventDefault()
      onSelect()
    }}
  >
    <div
      className={cn(
        'mr-2 flex h-4 w-4 items-center justify-center',
        isSelected ? 'text-primary' : 'invisible'
      )}
    >
      <CheckIcon className="w-4 h-4" />
    </div>
    {option.icon && (
      <option.icon className="w-4 h-4 mr-2 text-gray-500" />
    )}
    <span className="text-sm">{option.label}</span>
  </div>
))
OptionItem.displayName = 'OptionItem'

export const InputSelect: React.FC<{
  options: SelectOption[]
  value?: string
  onValueChange?: (v: string) => void
  placeholder?: string
  clearable?: boolean
  onOptionChange?: (v: SelectOption) => void
  disabled?: boolean
  className?: string
  style?: React.CSSProperties
  children: (v: InputSelectProvided) => React.ReactNode
}> = ({
  options,
  value = '',
  onValueChange,
  placeholder = 'Select...',
  clearable = false,
  disabled = false,
  onOptionChange,
  className,
  children,
}) => {
  const [selectedValue, setSelectedValue] = useState<string>(value)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const onOptionSelect = (option: string) => {
    setSelectedValue(option)
    onValueChange?.(option)
    setIsPopoverOpen(false)
    setIsLoading(false)
    setSearchQuery('')
  }

  const onClearAllOptions = () => {
    setSelectedValue('')
    onValueChange?.('')
    setIsPopoverOpen(false)
    setIsLoading(false)
  }

  // Sync external value changes
  useEffect(() => {
    setSelectedValue(value)
  }, [value])

  // Clear loading state when dropdown renders
  useEffect(() => {
    if (isPopoverOpen) {
      setIsLoading(false)
    }
  }, [isPopoverOpen])

  // Handle click outside
  useEffect(() => {
    if (!isPopoverOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsPopoverOpen(false)
        setSearchQuery('')
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPopoverOpen(false)
        setSearchQuery('')
      }
    }

    setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }, 0)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isPopoverOpen])

  // Focus search when opened - removed to improve performance
  // useEffect(() => {
  //   if (isPopoverOpen && searchInputRef.current) {
  //     searchInputRef.current.focus()
  //   }
  // }, [isPopoverOpen])

  // Filter options - memoized
  const filteredOptions = useMemo(() => {
    if (!searchQuery) return options
    const query = searchQuery.toLowerCase()
    return options.filter((opt) => opt.label.toLowerCase().includes(query))
  }, [options, searchQuery])

  // Wrapped setIsPopoverOpen to handle loading state
  const handleSetIsPopoverOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    const newValue = typeof value === 'function' ? value(isPopoverOpen) : value
    if (newValue && !isPopoverOpen) {
      // Opening the dropdown - show loading
      setIsLoading(true)
    }
    setIsPopoverOpen(newValue)
  }

  return (
    <>
      <div ref={containerRef} className="relative w-full">
        {children({
          options,
          onValueChange,
          placeholder,
          clearable,
          disabled,
          selectedValue,
          setSelectedValue,
          isPopoverOpen,
          setIsPopoverOpen: handleSetIsPopoverOpen,
          onOptionSelect,
          onClearAllOptions,
          isLoading,
        })}

        {isPopoverOpen && (
          <div
            className={cn(
              'absolute left-0 right-0 top-full mt-1 z-[9999]',
              'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700',
              'rounded-md shadow-xl',
              className
            )}
          >
            {/* Search */}
            <div className="flex items-center border-b px-3 py-2">
              <Search className="h-4 w-4 text-gray-400 mr-2" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="flex-1 outline-none bg-transparent text-sm"
                autoFocus
              />
            </div>

            {/* Options */}
            <div className="max-h-[20rem] overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-gray-500">
                  No results found.
                </div>
              ) : (
                <div className="py-1">
                  {filteredOptions.map((option) => (
                    <OptionItem
                      key={option.value}
                      option={option}
                      isSelected={selectedValue === option.value}
                      onSelect={() => {
                        onOptionSelect(option.value)
                        onOptionChange?.(option)
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t flex">
              {selectedValue && clearable && (
                <>
                  <button
                    type="button"
                    className="flex-1 px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    onMouseDown={(e) => {
                      e.preventDefault()
                      onClearAllOptions()
                    }}
                  >
                    Clear
                  </button>
                  <Separator orientation="vertical" className="h-8 my-auto" />
                </>
              )}
              <button
                type="button"
                className="flex-1 px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                onMouseDown={(e) => {
                  e.preventDefault()
                  setIsPopoverOpen(false)
                  setSearchQuery('')
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop */}
      {isPopoverOpen && (
        <div
          className="fixed inset-0 z-[9998]"
          onClick={() => {
            setIsPopoverOpen(false)
            setSearchQuery('')
          }}
        />
      )}
    </>
  )
}
InputSelect.displayName = 'InputSelect'

export const InputSelectTrigger = memo(
  React.forwardRef<
    HTMLButtonElement,
    InputSelectProvided & {
      className?: string
      children?: (v: SelectOption) => React.ReactNode
      style?: React.CSSProperties
    }
  >(
    (
      {
        options,
        placeholder,
        clearable,
        disabled,
        selectedValue,
        setIsPopoverOpen,
        onClearAllOptions,
        isLoading,
        className,
        style,
        children,
      },
      ref
    ) => {
      // Memoize selected option lookup
      const selectedOption = useMemo(
        () => options.find((o) => o.value === selectedValue),
        [options, selectedValue]
      )

      const handleClick = () => {
        if (!disabled && !isLoading) {
          setIsPopoverOpen((prev) => !prev)
        }
      }

      const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation()
        onClearAllOptions()
      }

      return (
        <button
          ref={ref}
          onClick={handleClick}
          type="button"
          disabled={disabled}
          className={cn(
            'flex h-11 w-full items-center justify-between p-1',
            'border border-input bg-background',
            'rounded-md text-sm',
            'hover:bg-accent hover:text-accent-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
          style={style}
        >
          {selectedValue && selectedOption ? (
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center px-2">
                {children ? (
                  children(selectedOption)
                ) : (
                  <div className="flex items-center">
                    {selectedOption.icon && (
                      <selectedOption.icon className="mr-1 h-3.5 w-3.5" />
                    )}
                    <span className="text-sm">{selectedOption.label}</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1">
              {clearable && (
                  <>
                    <X
                      className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-foreground"
                      onClick={handleClear}
                    />
                    <Separator orientation="vertical" className="h-6" />
                  </>
                )}
              {isLoading ? (
                <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full px-2">
              <span className="text-sm text-muted-foreground">{placeholder}</span>
              {isLoading ? (
                <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          )}
        </button>
      )
    }
  )
)
InputSelectTrigger.displayName = 'InputSelectTrigger'
