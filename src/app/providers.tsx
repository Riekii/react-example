import { Provider } from 'react-redux'
import { store } from './store'
import { AppStateProvider } from '../features/context/AppStateContext'
import type { PropsWithChildren } from 'react'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <Provider store={store}>
      <AppStateProvider>{children}</AppStateProvider>
    </Provider>
  )
}
