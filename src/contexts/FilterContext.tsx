import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FilterState {
  gradeClass: string;
  gender: string;
  parentalEducation: string;
  studyTimeRange: [number, number];
  tutoring: boolean;
  sports: boolean;
  music: boolean;
  volunteering: boolean;
}

interface FilterContextType {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
}

const defaultFilters: FilterState = {
  gradeClass: 'all',
  gender: 'all',
  parentalEducation: 'all',
  studyTimeRange: [0, 30],
  tutoring: false,
  sports: false,
  music: false,
  volunteering: false,
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider = ({ children }: { children: ReactNode }) => {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <FilterContext.Provider value={{ filters, setFilters, resetFilters }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within FilterProvider');
  }
  return context;
};
