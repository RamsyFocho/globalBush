// store/useTravelStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface TravelState {
  passport: string; // e.g. "CN"
  destination: string; // e.g. "ID"
  setPassport: (passport: string) => void;
  setDestination: (destination: string) => void;
  reset: () => void;
}


export const useTravelStore = create(
  persist<TravelState>(
    (set) => ({
      passport: "",
      destination: "",
      setPassport: (passport) => set({ passport }),
      setDestination: (destination) => set({ destination }),
      reset: () => set({ passport: "", destination: "" }),
    }),
    { name: "travel-storage" } // localStorage key
  )
);

