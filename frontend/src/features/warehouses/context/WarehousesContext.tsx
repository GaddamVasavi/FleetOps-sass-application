import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { WarehousesEntity } from '../types/warehousesTypes';

interface WarehousesState {
  selectedItem: WarehousesEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type WarehousesAction =
  | { type: 'SELECT_ITEM'; payload: WarehousesEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: WarehousesState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function warehousesReducer(state: WarehousesState, action: WarehousesAction): WarehousesState {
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

const WarehousesContext = createContext<{
  state: WarehousesState;
  dispatch: React.Dispatch<WarehousesAction>;
} | undefined>(undefined);

export const WarehousesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(warehousesReducer, initialState);
  return (
    <WarehousesContext.Provider value={{ state, dispatch }}>
      {children}
    </WarehousesContext.Provider>
  );
};

export function useWarehousesContext() {
  const context = useContext(WarehousesContext);
  if (!context) {
    throw new Error('useWarehousesContext must be used within a WarehousesProvider');
  }
  return context;
}
