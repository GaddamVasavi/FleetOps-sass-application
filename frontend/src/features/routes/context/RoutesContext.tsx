import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { RoutesEntity } from '../types/routesTypes';

interface RoutesState {
  selectedItem: RoutesEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type RoutesAction =
  | { type: 'SELECT_ITEM'; payload: RoutesEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: RoutesState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function routesReducer(state: RoutesState, action: RoutesAction): RoutesState {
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

const RoutesContext = createContext<{
  state: RoutesState;
  dispatch: React.Dispatch<RoutesAction>;
} | undefined>(undefined);

export const RoutesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(routesReducer, initialState);
  return (
    <RoutesContext.Provider value={{ state, dispatch }}>
      {children}
    </RoutesContext.Provider>
  );
};

export function useRoutesContext() {
  const context = useContext(RoutesContext);
  if (!context) {
    throw new Error('useRoutesContext must be used within a RoutesProvider');
  }
  return context;
}
