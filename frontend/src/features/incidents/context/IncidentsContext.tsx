import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { IncidentsEntity } from '../types/incidentsTypes';

interface IncidentsState {
  selectedItem: IncidentsEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type IncidentsAction =
  | { type: 'SELECT_ITEM'; payload: IncidentsEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: IncidentsState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function incidentsReducer(state: IncidentsState, action: IncidentsAction): IncidentsState {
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

const IncidentsContext = createContext<{
  state: IncidentsState;
  dispatch: React.Dispatch<IncidentsAction>;
} | undefined>(undefined);

export const IncidentsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(incidentsReducer, initialState);
  return (
    <IncidentsContext.Provider value={{ state, dispatch }}>
      {children}
    </IncidentsContext.Provider>
  );
};

export function useIncidentsContext() {
  const context = useContext(IncidentsContext);
  if (!context) {
    throw new Error('useIncidentsContext must be used within a IncidentsProvider');
  }
  return context;
}
