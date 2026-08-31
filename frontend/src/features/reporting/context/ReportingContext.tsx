import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { ReportingEntity } from '../types/reportingTypes';

interface ReportingState {
  selectedItem: ReportingEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type ReportingAction =
  | { type: 'SELECT_ITEM'; payload: ReportingEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: ReportingState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function reportingReducer(state: ReportingState, action: ReportingAction): ReportingState {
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

const ReportingContext = createContext<{
  state: ReportingState;
  dispatch: React.Dispatch<ReportingAction>;
} | undefined>(undefined);

export const ReportingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reportingReducer, initialState);
  return (
    <ReportingContext.Provider value={{ state, dispatch }}>
      {children}
    </ReportingContext.Provider>
  );
};

export function useReportingContext() {
  const context = useContext(ReportingContext);
  if (!context) {
    throw new Error('useReportingContext must be used within a ReportingProvider');
  }
  return context;
}
