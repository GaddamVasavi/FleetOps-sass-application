import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { ShipmentsEntity } from '../types/shipmentsTypes';

interface ShipmentsState {
  selectedItem: ShipmentsEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type ShipmentsAction =
  | { type: 'SELECT_ITEM'; payload: ShipmentsEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: ShipmentsState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function shipmentsReducer(state: ShipmentsState, action: ShipmentsAction): ShipmentsState {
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

const ShipmentsContext = createContext<{
  state: ShipmentsState;
  dispatch: React.Dispatch<ShipmentsAction>;
} | undefined>(undefined);

export const ShipmentsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(shipmentsReducer, initialState);
  return (
    <ShipmentsContext.Provider value={{ state, dispatch }}>
      {children}
    </ShipmentsContext.Provider>
  );
};

export function useShipmentsContext() {
  const context = useContext(ShipmentsContext);
  if (!context) {
    throw new Error('useShipmentsContext must be used within a ShipmentsProvider');
  }
  return context;
}
