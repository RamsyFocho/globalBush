'use client'

import React, { useState } from 'react'
import FlightForm from '../flight-search-form/FlightSearchForm'
import { MdClose } from 'react-icons/md'
import SearchAndPassengerselection from './SearchAndPassengerselection'

const MultiCityForm = () => {
  const [forms, setForms] = useState<number[]>([0, 1]) // start with 2 forms

  // Add a new form (id = timestamp to keep keys stable)
  const addForm = () => {
    setForms((prev) => [...prev, Date.now()])
  }

  // Remove a form by id
  const removeForm = (id: number) => {
    setForms((prev) => prev.filter((formId) => formId !== id))
  }

  return (
    <div className="space-y-8">
      {forms.map((id, idx) => (
        <div key={id} className="rounded-lg relative shadow-sm">
          <FlightForm journeyType="Circle" />

          {/* Remove button, but only if more than 1 form */}
          {forms.length > 2 && (
            <button
              type="button"
              onClick={() => removeForm(id)}
              className="absolute top-1/2 transform -translate-y-1/2 right-2.5  p-2text-sm bg-red-500 text-white rounded-full hover:bg-red-600"
            >
              <MdClose className="size-8" />
            </button>
          )}
        </div>
      ))}

      {/* Add button */}
      <button
        type="button"
        onClick={addForm}
        className="px-4 py-2 bg-primary text-white rounded-full hover:bg-primary/80"
      >
        + Addflight
      </button>

      <SearchAndPassengerselection />
    </div>
  )
}

export default MultiCityForm
