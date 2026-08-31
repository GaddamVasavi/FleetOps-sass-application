import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { TripsEntity } from '../types/tripsTypes';

interface TripsState {
  selectedItem: TripsEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type TripsAction =
  | { type: 'SELECT_ITEM'; payload: TripsEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: TripsState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function tripsReducer(state: TripsState, action: TripsAction): TripsState {
  switch (action.type) {
    case 'SELECT_ITEM':
      return { ...state, selectedItem: action.payload, isDrawerOpen: !!action.payload };
    case 'SET_FILTER':
      return { ...state, filterKeyword: action.payload };
    case 'TOGGLE_DRAWER':
      return { ...state, isDrawerOpen: action.payload };
    case 'TOGGLE_MODAL':
      return { ...state, isModalOpen: action.payload };
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };
    default:
      return state;
  }
}

const TripsContext = createContext<{
  state: TripsState;
  dispatch: React.Dispatch<TripsAction>;
} | undefined>(undefined);

export const TripsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(tripsReducer, initialState);
  return (
    <TripsContext.Provider value={{ state, dispatch }}>
      {children}
    </TripsContext.Provider>
  );
};

export function useTripsContext() {
  const context = useContext(TripsContext);
  if (!context) {
    throw new Error('useTripsContext must be used within a TripsProvider');
  }
  return context;
}
