function CoverageGrid() {
  const covers = [
    { 
      title: 'Medical Expenses', 
      desc: 'In case of illness or injury (up to €30,000) with a €50 deductible',
      additional: 'Emergency dental expenses up to €160 with €50 deductible and other serious and unpredictable health issues',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      color: 'red'
    },
    { 
      title: 'Medical Repatriation', 
      desc: 'In case of illness or injury (Actual Cost)',
      additional: 'Transfer of mortal remains included',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7l4-4m0 0l4 4m-4-4v18m8-10a6 6 0 01-6 6m6-6a6 6 0 00-6-6m0 0v6" />
        </svg>
      ),
      color: 'blue'
    },
    { 
      title: 'Travel assistance', 
      desc: '24/7 Before and during your trip(s)',
      additional: 'Information, Support, and Services',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'green'
    },
    { 
      title: 'Luggage & Valuables', 
      desc: 'Theft, loss, destruction or delivery delayed',
      additional: 'Advance bail up to €2000 and legal costs up to €400',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      color: 'purple'
    },
    { 
      title: 'Sports', 
      desc: 'Search & rescue costs',
      additional: '',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      color: 'orange'
    },
    { 
      title: 'Personal Liability Abroad', 
      desc: 'Covers damages caused to third parties during your trip',
      additional: '(bodily, material, or immaterial)',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      color: 'indigo'
    },
  ]

  const colorClasses = {
    red: 'bg-red-50 border-red-200 group-hover:bg-red-100',
    blue: 'bg-blue-50 border-blue-200 group-hover:bg-blue-100',
    green: 'bg-green-50 border-green-200 group-hover:bg-green-100',
    purple: 'bg-purple-50 border-purple-200 group-hover:bg-purple-100',
    orange: 'bg-orange-50 border-orange-200 group-hover:bg-orange-100',
    indigo: 'bg-indigo-50 border-indigo-200 group-hover:bg-indigo-100'
  }

  const iconColorClasses = {
    red: 'text-red-600',
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    indigo: 'text-indigo-600'
  }

  const textColorClasses = {
    red: 'group-hover:text-red-900',
    blue: 'group-hover:text-blue-900',
    green: 'group-hover:text-green-900',
    purple: 'group-hover:text-purple-900',
    orange: 'group-hover:text-orange-900',
    indigo: 'group-hover:text-indigo-900'
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
          We can cover you for
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {covers.map((cover) => (
          <article 
            key={cover.title} 
            className={`group p-6 border-2 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${colorClasses[cover.color]}`}
          >
            <div className="flex items-start space-x-4">
              <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${iconColorClasses[cover.color]} bg-white border`}>
                {cover.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`font-bold text-gray-900 text-lg mb-2 transition-colors duration-300 ${textColorClasses[cover.color]}`}>
                  {cover.title}
                </h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  {cover.desc}
                </p>
                {cover.additional && (
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {cover.additional}
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200 text-center">
        <button className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 group">
          View More Coverage Details
          <svg 
            className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default CoverageGrid