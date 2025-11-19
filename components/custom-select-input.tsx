'use client'

import React, {
  ChangeEvent,
  MouseEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'
import { ChevronDown, LucideIcon, Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

export interface CustomSelectProps {
  value: string | number
  label: string | number
  description?: string
  active?: boolean
  icon?: LucideIcon
}

// Types and Interfaces
export type Option = CustomSelectProps
//  & { [key: string]: any };

export type OptionChangeValue = Option | Option[] | string

interface SelectInputProps {
  selectedDisplay: ReactNode
  onClick?: () => void
  chevronOpen: boolean
  // name?: string;
  // id?: string;
  // others?: Record<string, any>;
  // value: string;
}

interface SearchInputProps {
  searchPlaceholder?: string
  searchValue: string
  onSearch: (e: ChangeEvent<HTMLInputElement>) => void
  searchRef: React.RefObject<HTMLInputElement | null>
}

interface OptionItemProps {
  option: Option
  onClick?: () => void
  isSelected: boolean
}

interface SelectedTagsProps {
  selectedOptions: Option[]
  onTagRemove: (e: MouseEvent<HTMLSpanElement>, option: Option) => void
}

interface DropdownMenuProps {
  // style?: any;
  options: Option[]
  isSearchable: boolean
  searchPlaceholder?: string
  searchValue: string
  onSearch: (e: ChangeEvent<HTMLInputElement>) => void
  searchRef: React.RefObject<HTMLInputElement | null>
  selectBtnRef: React.RefObject<HTMLDivElement | null>
  onItemClick: (option: Option) => void
  isSelected: (option: Option) => boolean
  customOption?: (data: OptionItemProps & { index: number }) => ReactNode
}

interface CustomInput {
  display: any
  name: any
}
interface FormCustomSelectProps {
  placeholder?: string
  searchPlaceholder?: string
  options?: Option[]
  optionsList?: string[]
  multiple?: boolean
  isSearchable?: boolean
  onOptionChange?: (value: CustomSelectProps) => void
  onOptionsChange?: (value: CustomSelectProps[]) => void
  label?: ReactNode
  description?: ReactNode
  error?: ReactNode
  id?: string
  name?: string
  className?: string
  value?: string
  style?: React.CSSProperties
  customInput?: (data: CustomInput) => ReactNode
  customOption?: (data: OptionItemProps & { index: number }) => ReactNode
  // [key: string]: any;
}

// Custom Hooks
// const useOutsideClick = (
//   ref: React.RefObject<HTMLElement | null>,
//   callback: () => void
// ) => {
//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (ref.current && !ref.current.contains(e.target as Node)) {
//         callback();
//       }
//     };

//     // @ts-ignore
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       // @ts-ignore
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [ref, callback]);
// };

interface MenuStyle {
  width?: any
  height?: any
  right?: any
  top?: any
  bottom?: any
  left?: any
  transform?: any
}
const useDropdownPosition = (
  ref: React.RefObject<HTMLDivElement | null>,
  menuHeight: number,
  menuWidth: number
) => {
  const [menuStyle, setMenuStyle] = useState<MenuStyle | null>(null)
  useEffect(() => {
    const generateMenuHeight = () => {
      if (ref.current) {
        // Add event listener for window resize
        window.addEventListener('resize', generateMenuHeight)

        const divEl = ref.current
        const { width, left, top, y } = divEl.getBoundingClientRect()
        const { innerHeight, innerWidth } = window
        const spaceAbove = top
        const spaceBelow = innerHeight - y

        // console.warn("DIX");
        // console.log({
        //   spaceAbove,
        //   spaceBelow,
        //   winH: innerHeight,
        //   winW: innerWidth,
        //   width,
        //   left,
        //   top,
        //   y,
        // });

        const newMenuWidth =
          innerWidth >= menuWidth ? menuWidth : innerWidth - 20
        setMenuStyle({
          width: newMenuWidth,
          left: left + width / 2 - newMenuWidth / 2,
          ...(spaceBelow < menuHeight && spaceAbove > spaceBelow
            ? { bottom: spaceBelow, top: '' }
            : { top: top + 40, bottom: '' }),
        })
      }
    }

    generateMenuHeight()

    // Cleanup function to remove the event listener
    return () => {
      window.removeEventListener('resize', generateMenuHeight)
    }
  }, [ref, menuHeight, menuWidth])

  // useEffect(() => {
  //   if (ref.current) {
  //     const areaRect = ref.current.getBoundingClientRect();
  //     const windowHeight = window.innerHeight;

  //     // Calculate available space above and below the button
  //     const spaceBelow = windowHeight - areaRect.bottom;
  //     const spaceAbove = areaRect.top;

  //     // Determine the positioning
  //     let top: number | string = "auto";
  //     let bottom: number | string = "auto";

  //     if (spaceBelow < menuHeight && spaceAbove > spaceBelow) {
  //       // Position above the button
  //       bottom = windowHeight - areaRect.top;
  //     } else {
  //       // Position below the button
  //       top = areaRect.bottom;
  //     }

  //     // Set the menu style
  //     setMenuStyle({
  //       width: areaRect.width,
  //       top,
  //       bottom,
  //       left: areaRect.left,
  //     });
  //   }
  // }, [ref, menuHeight]);

  return menuStyle
}

// Sub-components
const SelectInput = ({
  selectedDisplay,
  onClick,
  chevronOpen,
}: // name,
// id,
// others,
// value,
SelectInputProps) => {
  return (
    <div className="lcg_dropdown-input w-full" onClick={onClick}>
      <div className="input-stream relative flex-center">
        <div
          className={`lcg_dropdown-selected-value text-sm f__input font-normal border-input h-12_ m-1 flex items-center w-full pr-8`}
        >
          <p className="line-clamp-1 py-1">{selectedDisplay}</p>
        </div>
        <div className="lcg_dropdown-tools absolute right-4 gap-2">
          <div className="lcg_dropdown-tool">
            <ChevronDown
              className={`transition-transform w-5 duration-300 ${
                chevronOpen ? 'rotate-180' : ''
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

const SearchInput = ({
  searchPlaceholder,
  searchValue,
  onSearch,
  searchRef,
}: SearchInputProps) => {
  useEffect(() => {
    if (searchRef?.current) searchRef.current.focus()
  }, [searchRef])

  return (
    <div className="sticky top-0 lcg_search-box flex-center">
      <Input
        className="form-control"
        placeholder={searchPlaceholder || 'Search list'}
        onChange={onSearch}
        value={searchValue}
        ref={searchRef}
      />
      <div className="lcg_dropdown-tools absolute right-4">
        <div className="lcg_dropdown-tool">
          <Search className="w-4" />
        </div>
      </div>
    </div>
  )
}

const OptionItem = ({ option, onClick, isSelected }: OptionItemProps) => {
  return (
    <div
      onClick={onClick}
      className={`w-full lcg_dropdown-item cursor-pointer py-2 px-3 transition-colors hover:bg-theme-muted/5 rounded-md font-semibold text-sm ${
        isSelected && 'selected font-bold bg-theme-muted/10'
      }`}
    >
      {option.label}
    </div>
  )
}

const SelectedTags = ({ selectedOptions, onTagRemove }: SelectedTagsProps) => {
  return (
    <div className="lcg_dropdown-tags flex gap-1 flex-wrap">
      {selectedOptions.map((option, index) => (
        <div
          key={`${option.value}-${index}`}
          className="lcg_dropdown-tag-item bg-danger rounded-md p-1 text-xs font-bold text-light flex gap-1"
        >
          {option.label}
          <span
            onClick={(e) => onTagRemove(e, option)}
            className="lcg_dropdown-tag-close bg-dark flex-center rounded-full"
          >
            <X fontSize={14} />
          </span>
        </div>
      ))}
    </div>
  )
}

const DropdownMenu = ({
  // style,
  searchPlaceholder,
  selectBtnRef,
  options,
  isSearchable,
  searchValue,
  onSearch,
  searchRef,
  onItemClick,
  isSelected,
  customOption,
}: DropdownMenuProps) => {
  const MENU_HEIGHT = 288 + 80
  const menuStyle = useDropdownPosition(selectBtnRef, MENU_HEIGHT, 320)

  if (!menuStyle) return null

  return (
    <div
      style={{
        ...menuStyle,
        height: options.length ? MENU_HEIGHT : 'auto',
        paddingRight: 0,
        zIndex: 20000,
      }}
      className={`lcg_dropdown-menu fixed bg-light w-[220px] mt-2 p-2 sm:p-4 rounded-xl h-full max-h-72 shadow-md border border-muted/50 z-[20000]`}
    >
      <ScrollArea className="h-full w-full flex-1 pr-4">
        {isSearchable && (
          <SearchInput
            searchPlaceholder={searchPlaceholder}
            searchValue={searchValue}
            onSearch={onSearch}
            searchRef={searchRef}
          />
        )}
        <div data-list className="mt-2">
          {options.map((option, index) => (
            <div key={index} onClick={() => onItemClick(option)}>
              {customOption ? (
                customOption?.({
                  option,
                  index,
                  isSelected: isSelected(option),
                })
              ) : (
                <OptionItem
                  key={option.value}
                  option={option}
                  isSelected={isSelected(option)}
                />
              )}
            </div>
          ))}
          {!options.length && (
            <div className="w-full lcg_dropdown-item cursor-pointer py-2 px-3 transition-colors hover:bg-muted/5 text-dark rounded-md font-semibold text-sm">
              ..
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

const FormCustomSelect = ({
  placeholder,
  searchPlaceholder,
  options = [],
  optionsList = [],
  multiple,
  isSearchable = true,
  onOptionChange,
  onOptionsChange,
  label,
  description,
  error,
  id,
  name,
  className,
  value = '',
  style = {},
  customInput,
  customOption,
  ...others
}: FormCustomSelectProps) => {
  const [showMenu, setShowMenu] = useState(false)
  const [optionsData, setOptionsData] = useState<Option[]>(
    optionsList.length
      ? optionsList.map((val) => ({ value: val, label: val }))
      : options
  )

  useEffect(() => {
    // console.log("OPTION DAA LEN", optionsData.length);
    // console.log("OPTION LEN", options.length);

    setOptionsData(
      optionsList.length
        ? optionsList.map((val) => ({ value: val, label: val }))
        : options
    )

    // if (value) setShowMenu(false);
  }, [options, optionsData, optionsList, value])

  const [selectedOption, setSelectedOption] = useState<Option[]>([])
  const [searchValue, setSearchValue] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const selectBtnRef = useRef<HTMLDivElement>(null)
  const optionInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setSearchValue('')
    if (showMenu && searchRef.current) {
      searchRef.current.focus()
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        document.body.style.overflow = 'hidden'
        setShowMenu(false)
      }
    }

    if (showMenu) {
      // Prevent scrolling
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      // Allow scrolling
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }

    // Cleanup function to reset the overflow when the component unmounts or menu closes
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [showMenu])

  // useOutsideClick(inputRef, () => setShowMenu(false));

  const handleOnChange = (options: Option[]) => {
    setShowMenu(false)

    if (multiple) {
      onOptionsChange?.(options)
    } else if (optionInputRef.current) {
      optionInputRef.current.value = options[0].value as string
    }
    onOptionChange?.(options[0])
  }

  const getDisplay = () => {
    if (!selectedOption.length) {
      return (
        optionsData.find((o) => o.value === value)?.label || (
          <span className="text-theme-muted text-sm">{placeholder}</span>
        )
      )
    }
    return multiple ? (
      <SelectedTags
        selectedOptions={selectedOption}
        onTagRemove={onTagRemove}
      />
    ) : (
      selectedOption[0].label
    )
  }

  const removeOption = (option: Option) => {
    return selectedOption.filter((o) => o.value !== option.value)
  }

  const onTagRemove = (e: MouseEvent<HTMLSpanElement>, option: Option) => {
    e.stopPropagation()
    const newValue = removeOption(option)
    setSelectedOption(newValue)
    handleOnChange(newValue)
  }

  const onItemClick = (option: Option) => {
    let newValue
    if (multiple) {
      newValue =
        selectedOption.findIndex((o) => o.value === option.value) >= 0
          ? removeOption(option)
          : [...selectedOption, option]
    } else {
      newValue = [option]
    }

    setSelectedOption(newValue)
    handleOnChange(newValue)
  }

  const isSelected = (option: Option) => {
    return multiple
      ? selectedOption.some((o) => o.value === option.value)
      : selectedOption[0]?.value === option.value
  }

  const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }

  const getOptions = () => {
    return searchValue
      ? optionsData.filter(
          (option) =>
            option.label
              .toString()
              .toLowerCase()
              .includes(searchValue.toLowerCase()) ||
            (option?.description || '')
              .toString()
              .toLowerCase()
              .includes(searchValue.toLowerCase())
        )
      : optionsData
  }

  const handleOptionToString = (): string => {
    return selectedOption.length
      ? selectedOption.map((opt) => opt.value + '').join(',')
      : value.toString()
  }

  return (
    <>
      <div className="lcg_custom--dropdown-container relative">
        {label && (
          <label
            className="capitalize block mb-1 text-sm font-normal"
            htmlFor={id || name}
          >
            {label}
          </label>
        )}
        <div
          id="select-entry"
          ref={selectBtnRef}
          className="cursor-pointer"
          onClick={() => setShowMenu(!showMenu)}
        >
          {customInput ? (
            customInput?.({
              display: getDisplay(),
              name: name,
            })
          ) : (
            <SelectInput
              selectedDisplay={getDisplay()}
              // inputRef={inputRef}
              chevronOpen={showMenu}
              // name={name}
              // id={id}
              // others={others}
              // value={handleOptionToString()}
            />
          )}
          <Input
            className={`size-0 scale-0 hidden`}
            name={name}
            readOnly
            id={id}
            {...others}
            value={value}
          />
        </div>
        {description && (
          <div className="mt-0.5 text-xs opacity-80">{description}</div>
        )}
        {error && (
          <p className="help mt-1 text-xs text-red" data-js="error-message">
            {error}
          </p>
        )}
      </div>

      {showMenu && (
        <div
          data-label="modal-overlay"
          className={cn('fixed w-full h-[100dvh] inset-0 bg-black/80')}
          onClick={() => setShowMenu(false)}
        ></div>
      )}
      {showMenu && (
        <DropdownMenu
          // style={menuStyle}
          searchPlaceholder={searchPlaceholder}
          selectBtnRef={selectBtnRef}
          options={getOptions()}
          isSearchable={isSearchable}
          searchValue={searchValue}
          onSearch={onSearch}
          searchRef={searchRef}
          onItemClick={onItemClick}
          isSelected={isSelected}
          customOption={customOption}
        />
      )}
    </>
  )
}

export default FormCustomSelect
