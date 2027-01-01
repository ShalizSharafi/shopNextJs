
'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { useState } from 'react'
import Notification from './components/notifications/Notifications'

import { store, persistor } from '@/lib/store/store'

export default function Providers({ children }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          {children}
            <Notification />
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  )
}
