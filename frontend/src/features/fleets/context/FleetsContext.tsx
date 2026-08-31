import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { FleetsEntity } from '../types/fleetsTypes';

interface FleetsState {
  selectedItem: FleetsEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type FleetsAction =
  | { type: 'SELECT_ITEM'; payload: FleetsEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: FleetsState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function fleetsReducer(state: FleetsState, action: FleetsAction): FleetsState {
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

const FleetsContext = createContext<{
  state: FleetsState;
  dispatch: React.Dispatch<FleetsAction>;
} | undefined>(undefined);

export const FleetsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(fleetsReducer, initialState);
  return (
    <FleetsContext.Provider value={{ state, dispatch }}>
      {children}
    </FleetsContext.Provider>
  );
};

export function useFleetsContext() {
  const context = useContext(FleetsContext);
  if (!context) {
    throw new Error('useFleetsContext must be used within a FleetsProvider');
  }
  return context;
}
