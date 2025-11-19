// components/visa/custom-passport-ranking.tsx
'use client'

import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { visaService } from '@/lib/api/visa/visaService'
import { Countries } from '@/lib/utils/countries'

interface CustomRankingProps {
  weights: {
    'Visa-free': number
    'Visa on arrival': number
    'Visa required': number
    'eVisa': number
    'eTA': number
    'Tourist card': number
    'Freedom of movement': number
    'Not admitted': number
  }
}

const CustomPassportRanking = ({ weights }: CustomRankingProps) => {
  const [showAll, setShowAll] = useState(false)
  const [selectedPassport, setSelectedPassport] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const {
    data: rankingData,
    isLoading,
    error,
    isFetching
  } = useQuery({
    queryKey: ['custom-passport-ranking', weights],
    queryFn: () => visaService.getCustomPassportRank(weights),
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
  })

  const openModal = (passport: any) => {
    setSelectedPassport(passport)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedPassport(null)
  }

  if (isLoading) {
    return <RankingSkeleton />
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-red-800 mb-2">Failed to Load Ranking</h3>
        <p className="text-red-600 mb-4">Unable to fetch passport ranking data. Please try again.</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Retry
        </button>
      </div>
    )
  }

  if (!rankingData?.data?.length) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">No Ranking Data</h3>
        <p className="text-yellow-600">No passport ranking data available for the specified weights.</p>
      </div>
    )
  }

  const { data: passports, meta } = rankingData
  const displayedPassports = showAll ? passports : passports.slice(0, 5)

  return (
    <div className="space-y-8 mt-4">
      {/* Header with Weights Info */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Custom Passport Power Ranking</h1>
            <p className="text-gray-600 mt-1">
              Ranking based on your custom weighting preferences
            </p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>Generated: {new Date(meta.generated_at).toLocaleDateString()}</span>
            {isFetching && (
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>Updating...</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900">Global Passport Ranking</h2>
          <p className="text-gray-600 text-sm mt-1">
            Sorted by custom score calculation
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Rank
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Passport
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Category Breakdown
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {displayedPassports.map((passport, index) => (
                <RankingRow 
                  key={passport.passport.code} 
                  passport={passport} 
                  isTopThree={index < 3}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Show More/Less Button */}
        {passports.length > 5 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              {showAll ? `Show Less (Top 5)` : `Show All ${passports.length} Passports`}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Global Passport Ranking</h2>
          <p className="text-gray-600 text-sm">Tap on any passport to view full details</p>
        </div>

        {displayedPassports.map((passport, index) => (
          <MobilePassportCard
            key={passport.passport.code}
            passport={passport}
            isTopThree={index < 3}
            onClick={() => openModal(passport)}
          />
        ))}

        {/* Show More/Less Button for Mobile */}
        {passports.length > 5 && (
          <div className="text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium w-full max-w-sm"
            >
              {showAll ? `Show Less (Top 5)` : `Show All ${passports.length} Passports`}
            </button>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Understanding the Scoring</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <p className="text-gray-600">
              <strong>Score Calculation:</strong> Each passport's score is calculated by multiplying the count of countries in each category by your specified weight, then summing all values.
            </p>
            <p className="text-gray-600">
              <strong>Formula:</strong> Score = Σ(Count × Weight) across all categories
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-gray-600">
              <strong>Positive Weights:</strong> Increase score (better access)
            </p>
            <p className="text-gray-600">
              <strong>Negative Weights:</strong> Decrease score (restricted access)
            </p>
            <p className="text-gray-600">
              <strong>Zero Weights:</strong> No impact on final score
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Modal */}
      {isModalOpen && selectedPassport && (
        <PassportModal
          passport={selectedPassport}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

// Desktop Ranking Row Component
const RankingRow = ({ passport, isTopThree }: { passport: any; isTopThree: boolean }) => {
  const country = Countries.find(c => c.code === passport.passport.code)
  
  return (
    <tr className={`hover:bg-gray-50 transition-colors ${isTopThree ? 'bg-gradient-to-r from-blue-50 to-indigo-50' : ''}`}>
      {/* Rank */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          {isTopThree ? (
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
              passport.rank === 1 ? 'bg-yellow-500' :
              passport.rank === 2 ? 'bg-gray-400' :
              'bg-amber-600'
            }`}>
              {passport.rank}
            </div>
          ) : (
            <span className="text-lg font-semibold text-gray-700">{passport.rank}</span>
          )}
        </div>
      </td>

      {/* Passport */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{country?.flag || '🏴'}</span>
          <div>
            <div className="font-semibold text-gray-900">{passport.passport.name}</div>
            <div className="text-sm text-gray-500">{passport.passport.code}</div>
          </div>
        </div>
      </td>

      {/* Score */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-center">
          <div className={`text-2xl font-bold ${
            passport.score > 200 ? 'text-green-600' :
            passport.score > 150 ? 'text-blue-600' :
            passport.score > 100 ? 'text-indigo-600' :
            'text-gray-600'
          }`}>
            {passport.score.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500 mt-1">Total Score</div>
        </div>
      </td>

      {/* Category Breakdown */}
      <td className="px-6 py-4">
        <div className="grid grid-cols-2 gap-2 min-w-[300px]">
          {Object.entries(passport.categories).map(([category, count]: [string, any]) => (
            <div key={category} className="flex items-center justify-between text-sm">
              <span className="text-gray-600 truncate">{category}:</span>
              <span className="font-semibold text-gray-900 ml-2">{count}</span>
            </div>
          ))}
        </div>
      </td>
    </tr>
  )
}

// Mobile Passport Card Component
const MobilePassportCard = ({ passport, isTopThree, onClick }: { passport: any; isTopThree: boolean; onClick: () => void }) => {
  const country = Countries.find(c => c.code === passport.passport.code)
  
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-lg border border-gray-200 p-4 cursor-pointer hover:shadow-xl transition-all duration-200 ${
        isTopThree ? 'border-2 border-blue-200' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          {isTopThree && (
            <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-white text-xs ${
              passport.rank === 1 ? 'bg-yellow-500' :
              passport.rank === 2 ? 'bg-gray-400' :
              'bg-amber-600'
            }`}>
              {passport.rank}
            </div>
          )}
          <span className="text-3xl">{country?.flag || '🏴'}</span>
          <div>
            <div className="font-semibold text-gray-900">{passport.passport.name}</div>
            <div className="text-sm text-gray-500">Rank #{passport.rank}</div>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-xl font-bold ${
            passport.score > 200 ? 'text-green-600' :
            passport.score > 150 ? 'text-blue-600' :
            passport.score > 100 ? 'text-indigo-600' :
            'text-gray-600'
          }`}>
            {passport.score.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500">Score</div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2 text-center border-t border-gray-100 pt-3">
        <div>
          <div className="font-semibold text-gray-900">{passport.categories['Visa-free'] || 0}</div>
          <div className="text-xs text-gray-500">Visa Free</div>
        </div>
        <div>
          <div className="font-semibold text-gray-900">{passport.categories['Visa on arrival'] || 0}</div>
          <div className="text-xs text-gray-500">VoA</div>
        </div>
        <div>
          <div className="font-semibold text-gray-900">
            {Object.values(passport.categories).reduce((sum: number, count: any) => sum + count, 0)}
          </div>
          <div className="text-xs text-gray-500">Total</div>
        </div>
      </div>
    </div>
  )
}

// Mobile Modal Component
const PassportModal = ({ passport, onClose }: { passport: any; onClose: () => void }) => {
  const country = Countries.find(c => c.code === passport.passport.code)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 lg:hidden">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <span className="text-4xl">{country?.flag || '🏴'}</span>
              <div>
                <h2 className="text-xl font-bold">{passport.passport.name}</h2>
                <p className="text-blue-100">{passport.passport.code}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-blue-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-white bg-opacity-20 rounded-xl p-3">
              <div className="text-2xl font-bold">{passport.rank}</div>
              <div className="text-blue-100 text-sm">Global Rank</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-3">
              <div className="text-2xl font-bold">{passport.score.toFixed(1)}</div>
              <div className="text-blue-100 text-sm">Total Score</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Category Breakdown</h3>
          <div className="space-y-3">
            {Object.entries(passport.categories).map(([category, count]: [string, any]) => (
              <div key={category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-700">{category}</span>
                <span className="font-semibold text-gray-900">{count}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">About This Score</h4>
            <p className="text-blue-800 text-sm">
              The score is calculated by multiplying the number of countries in each category by custom weights you've set, then summing all values together.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Loading Skeleton (updated for mobile)
const RankingSkeleton = () => (
  <div className="space-y-8">
    {/* Header Skeleton */}
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
      </div>
    </div>

    {/* Desktop Table Skeleton */}
    <div className="hidden lg:block bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
      <div className="p-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="animate-pulse flex items-center space-x-4 mb-4 last:mb-0">
            <div className="h-12 bg-gray-200 rounded w-16"></div>
            <div className="h-12 bg-gray-200 rounded w-48"></div>
            <div className="h-12 bg-gray-200 rounded w-24"></div>
            <div className="h-12 bg-gray-200 rounded flex-1"></div>
          </div>
        ))}
      </div>
    </div>

    {/* Mobile Cards Skeleton */}
    <div className="lg:hidden space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4 animate-pulse">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div>
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
            <div>
              <div className="h-6 bg-gray-200 rounded w-12 mb-1"></div>
              <div className="h-3 bg-gray-200 rounded w-8"></div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-gray-100 pt-3">
            <div className="h-8 bg-gray-200 rounded"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
)

export default CustomPassportRanking