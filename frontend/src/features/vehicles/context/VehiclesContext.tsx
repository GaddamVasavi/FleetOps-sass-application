import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { VehiclesEntity } from '../types/vehiclesTypes';

interface VehiclesState {
  selectedItem: VehiclesEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type VehiclesAction =
  | { type: 'SELECT_ITEM'; payload: VehiclesEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: VehiclesState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function vehiclesReducer(state: VehiclesState, action: VehiclesAction): VehiclesState {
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

const VehiclesContext = createContext<{
  state: VehiclesState;
  dispatch: React.Dispatch<VehiclesAction>;
} | undefined>(undefined);

export const VehiclesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(vehiclesReducer, initialState);
  return (
    <VehiclesContext.Provider value={{ state, dispatch }}>
      {children}
    </VehiclesContext.Provider>
  );
};

export function useVehiclesContext() {
  const context = useContext(VehiclesContext);
  if (!context) {
    throw new Error('useVehiclesContext must be used within a VehiclesProvider');
  }
  return context;
}
