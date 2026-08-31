import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { DriversEntity } from '../types/driversTypes';

interface DriversState {
  selectedItem: DriversEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type DriversAction =
  | { type: 'SELECT_ITEM'; payload: DriversEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: DriversState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function driversReducer(state: DriversState, action: DriversAction): DriversState {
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

const DriversContext = createContext<{
  state: DriversState;
  dispatch: React.Dispatch<DriversAction>;
} | undefined>(undefined);

export const DriversProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(driversReducer, initialState);
  return (
    <DriversContext.Provider value={{ state, dispatch }}>
      {children}
    </DriversContext.Provider>
  );
};

export function useDriversContext() {
  const context = useContext(DriversContext);
  if (!context) {
    throw new Error('useDriversContext must be used within a DriversProvider');
  }
  return context;
}
