import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type PropsWithChildren,
} from 'react'

export type Role = 'guest' | 'admin'

interface AppState {
  role: Role
  notes: string[]
}

type AppAction =
  | { type: 'setRole'; payload: Role }
  | { type: 'addNote'; payload: string }

const initialState: AppState = {
  role: 'guest',
  notes: [],
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'setRole':
      return { ...state, role: action.payload }
    case 'addNote':
      return { ...state, notes: [...state.notes, action.payload] }
    default:
      return state
  }
}

interface AppStateContextValue {
  state: AppState
  dispatch: React.Dispatch<AppAction>
}

const AppStateContext = createContext<AppStateContextValue | null>(null)

export function AppStateProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const context = useContext(AppStateContext)
  if (!context) {
    throw new Error('useAppState must be used inside AppStateProvider')
  }
  return context
}
