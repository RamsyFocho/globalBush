import React, { useRef, useState, useEffect } from 'react'

const PassportRanking = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const allPassports = [
    {
      id: 1,
      rank: 1,
      country: 'Singapore',
      image: '/images/singapore.jpg',
      flag: '🇸🇬',
    },
    {
      id: 2,
      rank: 2,
      country: 'Japan',
      image: '/images/japan.jpg',
      flag: '🇯🇵',
    },
    {
      id: 3,
      rank: 3,
      country: 'South Korea',
      image: '/images/southkorea.jpg',
      flag: '🇰🇷',
    },
    {
      id: 4,
      rank: 3,
      country: 'Spain',
      image: '/images/espana.jpg',
      flag: '🇪🇸',
    },
    {
      id: 5,
      rank: 4,
      country: 'Switzerland',
      image: '/images/switzerland.jpg',
      flag: '🇨🇭',
    },
    {
      id: 6,
      rank: 4,
      country: 'France',
      image: '/images/france.jpg',
      flag: '🇫🇷',
    },
    {
      id: 7,
      rank: 5,
      country: 'Italy',
      image: '/images/italy.jpg',
      flag: '🇮🇹',
    },
    {
      id: 8,
      rank: 6,
      country: 'Finland',
      image: '/images/finland.jpg',
      flag: '🇫🇮',
    },
    {
      id: 9,
      rank: 7,
      country: 'Netherlands',
      image: '/images/netherlands.jpg',
      flag: '🇳🇱',
    },
    {
      id: 10,
      rank: 8,
      country: 'Sweden',
      image: '/images/sweden.jpg',
      flag: '🇸🇪',
    },
  ]

  const filteredPassports = allPassports.filter((passport) =>
    passport.country.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // --- Scroll progress updater ---
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const updateProgress = () => {
      const scrollLeft = container.scrollLeft
      const scrollWidth = container.scrollWidth - container.clientWidth
      const progress = (scrollLeft / scrollWidth) * 100
      setScrollProgress(progress)
      requestAnimationFrame(updateProgress)
    }

    requestAnimationFrame(updateProgress)
  }, [])

  // --- Handle click or drag on progress bar ---
  const scrollToRatio = (ratio: number) => {
    if (!scrollContainerRef.current) return
    const container = scrollContainerRef.current
    const scrollWidth = container.scrollWidth - container.clientWidth
    container.scrollLeft = scrollWidth * ratio
    setScrollProgress(ratio * 100)
  }

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const ratio = clickX / rect.width
    scrollToRatio(ratio)
  }

  // --- Draggable logic ---
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragMove = (e: MouseEvent | TouchEvent) => {
    if (!isDragging) return
    const bar = document.getElementById('progress-bar')
    const container = scrollContainerRef.current
    if (!bar || !container) return
    const rect = bar.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1)
    scrollToRatio(ratio)
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove)
      window.addEventListener('mouseup', handleDragEnd)
      window.addEventListener('touchmove', handleDragMove)
      window.addEventListener('touchend', handleDragEnd)
    } else {
      window.removeEventListener('mousemove', handleDragMove)
      window.removeEventListener('mouseup', handleDragEnd)
      window.removeEventListener('touchmove', handleDragMove)
      window.removeEventListener('touchend', handleDragEnd)
    }
    return () => {
      window.removeEventListener('mousemove', handleDragMove)
      window.removeEventListener('mouseup', handleDragEnd)
      window.removeEventListener('touchmove', handleDragMove)
      window.removeEventListener('touchend', handleDragEnd)
    }
  }, [isDragging])

  return (
    <div className="w-full bg-[#fafaf9] py-16 px-4 sm:px-8 lg:px-12 overflow-hidden">
      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Explore passport ranking
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Discover the strength of your passport, which countries you can visit
          without a visa, and explore the strongest passports in the world.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12 relative">
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
        />
        <div className="absolute right-4 top-3.5 text-gray-400">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Title Bar */}
      <div className="flex justify-between items-center mb-6 px-2 sm:px-12">
        <h2 className="text-2xl font-bold text-gray-900">
          Most Powerful Passports
        </h2>
        <button className="text-gray-600 hover:text-gray-900 font-medium">
          View all passports
        </button>
      </div>

      {/* Cards Scroll Section */}
      <div className="relative w-full mb-6">
        <div
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide pb-6 w-full snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredPassports.map((passport) => (
            <div
              key={passport.id}
              className="flex-shrink-0 w-[280px] md:w-[320px] rounded-xl border border-gray-200 overflow-hidden bg-white hover:shadow-lg transition-shadow snap-start"
            >
              <div className="h-[380px] w-full bg-gray-100">
                <img
                  src={passport.image}
                  alt={`${passport.country} passport`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-center">
                <div className="text-gray-900 font-medium flex justify-center items-center gap-2 text-base">
                  <span className="text-lg">{passport.flag}</span>
                  {passport.country}
                </div>
                <div className="text-gray-700 font-semibold text-sm mt-1">
                  Rank: {passport.rank}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Draggable Progress Bar */}
        <div
          id="progress-bar"
          className="w-full h-2 bg-gray-200 rounded-full mt-4 relative cursor-pointer"
          onClick={handleBarClick}
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
        >
          <div
            className="h-2 bg-orange-500 rounded-full absolute top-0 left-0"
            style={{ width: `${scrollProgress}%` }}
          ></div>

          {/* Small draggable thumb */}
          <div
            className="w-4 h-4 bg-orange-500 rounded-full absolute top-1/2 -translate-y-1/2 cursor-grab"
            style={{
              left: `calc(${scrollProgress}% - 8px)`,
              transition: isDragging ? 'none' : 'left 0.05s linear',
            }}
          ></div>
        </div>
      </div>
    </div>
  )
}

export default PassportRanking
