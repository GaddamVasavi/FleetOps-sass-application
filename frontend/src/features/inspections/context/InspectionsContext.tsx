import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { InspectionsEntity } from '../types/inspectionsTypes';

interface InspectionsState {
  selectedItem: InspectionsEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type InspectionsAction =
  | { type: 'SELECT_ITEM'; payload: InspectionsEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: InspectionsState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function inspectionsReducer(state: InspectionsState, action: InspectionsAction): InspectionsState {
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

const InspectionsContext = createContext<{
  state: InspectionsState;
  dispatch: React.Dispatch<InspectionsAction>;
} | undefined>(undefined);

export const InspectionsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(inspectionsReducer, initialState);
  return (
    <InspectionsContext.Provider value={{ state, dispatch }}>
      {children}
    </InspectionsContext.Provider>
  );
};

export function useInspectionsContext() {
  const context = useContext(InspectionsContext);
  if (!context) {
    throw new Error('useInspectionsContext must be used within a InspectionsProvider');
  }
  return context;
}
