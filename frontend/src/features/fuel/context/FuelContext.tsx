import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { FuelEntity } from '../types/fuelTypes';

interface FuelState {
  selectedItem: FuelEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type FuelAction =
  | { type: 'SELECT_ITEM'; payload: FuelEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: FuelState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function fuelReducer(state: FuelState, action: FuelAction): FuelState {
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

const FuelContext = createContext<{
  state: FuelState;
  dispatch: React.Dispatch<FuelAction>;
} | undefined>(undefined);

export const FuelProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(fuelReducer, initialState);
  return (
    <FuelContext.Provider value={{ state, dispatch }}>
      {children}
    </FuelContext.Provider>
  );
};

export function useFuelContext() {
  const context = useContext(FuelContext);
  if (!context) {
    throw new Error('useFuelContext must be used within a FuelProvider');
  }
  return context;
}
