import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { DeliveriesEntity } from '../types/deliveriesTypes';

interface DeliveriesState {
  selectedItem: DeliveriesEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type DeliveriesAction =
  | { type: 'SELECT_ITEM'; payload: DeliveriesEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: DeliveriesState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function deliveriesReducer(state: DeliveriesState, action: DeliveriesAction): DeliveriesState {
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

const DeliveriesContext = createContext<{
  state: DeliveriesState;
  dispatch: React.Dispatch<DeliveriesAction>;
} | undefined>(undefined);

export const DeliveriesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(deliveriesReducer, initialState);
  return (
    <DeliveriesContext.Provider value={{ state, dispatch }}>
      {children}
    </DeliveriesContext.Provider>
  );
};

export function useDeliveriesContext() {
  const context = useContext(DeliveriesContext);
  if (!context) {
    throw new Error('useDeliveriesContext must be used within a DeliveriesProvider');
  }
  return context;
}
