import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { ComplianceEntity } from '../types/complianceTypes';

interface ComplianceState {
  selectedItem: ComplianceEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type ComplianceAction =
  | { type: 'SELECT_ITEM'; payload: ComplianceEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: ComplianceState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function complianceReducer(state: ComplianceState, action: ComplianceAction): ComplianceState {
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

const ComplianceContext = createContext<{
  state: ComplianceState;
  dispatch: React.Dispatch<ComplianceAction>;
} | undefined>(undefined);

export const ComplianceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(complianceReducer, initialState);
  return (
    <ComplianceContext.Provider value={{ state, dispatch }}>
      {children}
    </ComplianceContext.Provider>
  );
};

export function useComplianceContext() {
  const context = useContext(ComplianceContext);
  if (!context) {
    throw new Error('useComplianceContext must be used within a ComplianceProvider');
  }
  return context;
}
