import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AssignmentsEntity } from '../types/assignmentsTypes';

interface AssignmentsState {
  selectedItem: AssignmentsEntity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type AssignmentsAction =
  | { type: 'SELECT_ITEM'; payload: AssignmentsEntity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: AssignmentsState = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function assignmentsReducer(state: AssignmentsState, action: AssignmentsAction): AssignmentsState {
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

const AssignmentsContext = createContext<{
  state: AssignmentsState;
  dispatch: React.Dispatch<AssignmentsAction>;
} | undefined>(undefined);

export const AssignmentsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(assignmentsReducer, initialState);
  return (
    <AssignmentsContext.Provider value={{ state, dispatch }}>
      {children}
    </AssignmentsContext.Provider>
  );
};

export function useAssignmentsContext() {
  const context = useContext(AssignmentsContext);
  if (!context) {
    throw new Error('useAssignmentsContext must be used within a AssignmentsProvider');
  }
  return context;
}
