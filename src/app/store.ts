import { configureStore } from '@reduxjs/toolkit'
import { postsApi } from '../features/api/postsApi'
import { counterReducer } from '../features/redux/counterSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    [postsApi.reducerPath]: postsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
