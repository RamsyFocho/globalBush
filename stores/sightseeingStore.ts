// import { create } from "zustand";

// export type PaxInfo = {
//   adults: number;
//   children: number;
//   child_ages: number[];
// };

// export type SearchFilters = {
//   cities?: City;
//   hotel_code?: string;
//   geo_code?: string;
//   paxes: PaxInfo;
//   currency: string;
//   from?: Date;
//   to?: Date;
// };

// export type Activity = {
//   activity_code: string;
//   option_code: string;
//   name: string;
//   price: number;
//   [key: string]: any;
// };

// export type BookingDetails = {
//   confirmation_id: string;
//   status: string;
//   lead_passenger: any;
//   activities: Activity[];
//   [key: string]: any;
// };
// export interface City {
//   code: string
//   name: string
//   country: string
//   countryCode: string
// }

// interface SightseeingState {
//   // 🔹 Session
//   sessionId?: string;

//   // 🔹 Static Data
//   cities: City;
//   currencies: any[];
//   languages: any[];
//   hotels: any[];

//   // 🔹 Search
//   searchFilters?: SearchFilters;
//   searchResults: Activity[];

//   // 🔹 Booking
//   selectedActivity?: Activity;
//   leadPassenger?: any;
//   bookingConfirmation?: BookingDetails;

//   // 🔹 Loading & errors
//   loading: boolean;
//   error?: string;

//   // 🔹 Actions
//   setSessionId: (sessionId: string) => void;

//   setCities: (cities: any[]) => void;
//   setCurrencies: (currencies: any[]) => void;
//   setLanguages: (languages: any[]) => void;
//   setHotels: (hotels: any[]) => void;

//   setSearchFilters: (filters: SearchFilters) => void;
//   setSearchResults: (results: Activity[]) => void;

//   setSelectedActivity: (activity: Activity) => void;
//   setLeadPassenger: (passenger: any) => void;
//   setBookingConfirmation: (details: BookingDetails) => void;

//   setLoading: (loading: boolean) => void;
//   setError: (error?: string) => void;

//   resetBooking: () => void;
//   resetAll: () => void;
// }

// export const useSightseeingStore = create<SightseeingState>((set) => ({
//   // Initial state
//   cities: [],
//   currencies: [],
//   languages: [],
//   hotels: [],
//   searchResults: [],
//   loading: false,

//   // 🔹 Session
//   setSessionId: (sessionId) => set({ sessionId }),

//   // 🔹 Static Data
//   setCities: (cities) => set({ cities }),
//   setCurrencies: (currencies) => set({ currencies }),
//   setLanguages: (languages) => set({ languages }),
//   setHotels: (hotels) => set({ hotels }),

//   // 🔹 Search
//   setSearchFilters: (filters) => set({ searchFilters: filters }),
//   setSearchResults: (results) => set({ searchResults: results }),

//   // 🔹 Booking
//   setSelectedActivity: (activity) => set({ selectedActivity: activity }),
//   setLeadPassenger: (passenger) => set({ leadPassenger: passenger }),
//   setBookingConfirmation: (details) => set({ bookingConfirmation: details }),

//   // 🔹 UI
//   setLoading: (loading) => set({ loading }),
//   setError: (error) => set({ error }),

//   // 🔹 Reset flows
//   resetBooking: () =>
//     set({ selectedActivity: undefined, leadPassenger: undefined, bookingConfirmation: undefined }),

//   resetAll: () =>
//     set({
//       sessionId: undefined,
//       cities: [],
//       currencies: [],
//       languages: [],
//       hotels: [],
//       searchFilters: undefined,
//       searchResults: [],
//       selectedActivity: undefined,
//       leadPassenger: undefined,
//       bookingConfirmation: undefined,
//       loading: false,
//       error: undefined,
//     }),
// }));



// "../activity-types"
import { create } from "zustand";
import { persist } from 'zustand/middleware';
import { Activity, SearchFilters, City, BookingDetails, SearchResponse } from "../lib/activity-types";

// Interface remains the same
interface SightseeingState {
  // 🔹 Session
  sessionId?: string;

  // 🔹 Static Data
  cities: City[];
  currencies: any[];
  languages: any[];
  hotels: any[];

  // 🔹 Search
  searchFilters?: SearchFilters;
  searchResults: Activity[];
  totalResults: number;
  wishlist: Activity[];
  bookingReq?:any;

  // 🔹 Booking
  leadPassenger?: any;
  selectedActivity?: Activity;
  bookingConfirmation?: BookingDetails;

  // 🔹 Loading & errors
  loading: boolean;
  error?: string;

  // 🔹 Actions
  setSessionId: (sessionId: string) => void;
  setCities: (cities: City[]) => void;
  setCurrencies: (currencies: any[]) => void;
  setLanguages: (languages: any[]) => void;
  setHotels: (hotels: any[]) => void;
  setSearchFilters: (filters: SearchFilters) => void;
  setSelectedActivity: (activity: Activity) => void;
  setSearchResults: (response: SearchResponse) => void;
  setBookingReq: (response: any) => void;
  setLeadPassenger: (passenger: any) => void;
  setBookingConfirmation: (details: BookingDetails) => void;
  setLoading: (loading: boolean) => void;
  setError: (error?: string) => void;
  addToWishlist: (activity: Activity) => void;
  removeFromWishlist: (activityCode: string) => void;
  isInWishlist: (activityCode: string) => boolean;
  resetBooking: () => void;
  resetAll: () => void;
}

export const useSightseeingStore = create<SightseeingState>()(
  persist(
    (set, get) => ({
      // ✅ FIX: Provide an initial value for EVERY property in the interface
      // --------------------------------------------------------------------
      // 🔹 Initial State
      sessionId: undefined,
      cities: [],
      currencies: [],
      languages: [],
      hotels: [],
      searchFilters: undefined,
      selectedActivity: undefined,
      searchResults: [],
      bookingReq:[],
      totalResults: 0,
      wishlist: [],
      leadPassenger: undefined,
      bookingConfirmation: undefined,
      loading: false,
      error: undefined,
      // --------------------------------------------------------------------

      // 🔹 Actions
      setSessionId: (sessionId) => set({ sessionId }),
      setCities: (cities) => set({ cities }),
      setCurrencies: (currencies) => set({ currencies }),
      setLanguages: (languages) => set({ languages }),
      setHotels: (hotels) => set({ hotels }),
      setSelectedActivity: (activity) => set({ selectedActivity: activity }),
      setSearchFilters: (filters) => set({ searchFilters: filters }),
      setSearchResults: (response) => set({
        searchResults: response.activities,
        totalResults: response.totalResults,
        sessionId: response.sessionId
      }),
      setBookingReq: (response) => set({ bookingReq: response }),
       setLeadPassenger: (passenger) => set({ leadPassenger: passenger }),
      setBookingConfirmation: (details) => set({ bookingConfirmation: details }),
      addToWishlist: (activity) =>
        set((state) => ({
          wishlist: [...state.wishlist, activity]
        })),
      removeFromWishlist: (activityCode) =>
        set((state) => ({
          wishlist: state.wishlist.filter(activity => activity.code !== activityCode)
        })),
      isInWishlist: (activityCode) => {
        const state = get();
        return state.wishlist.some(activity => activity.code === activityCode);
      },
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      resetBooking: () =>
        set({ leadPassenger: undefined, bookingConfirmation: undefined }),
      resetAll: () =>
        set({
          sessionId: undefined,
          cities: [],
          currencies: [],
          languages: [],
          hotels: [],
          searchFilters: undefined,
          searchResults: [],
          totalResults: 0,
          wishlist: [],
          leadPassenger: undefined,
          bookingConfirmation: undefined,
          loading: false,
          error: undefined,
        }),
    }),
    {
      name: 'sightseeing-storage',
    }
  )
);