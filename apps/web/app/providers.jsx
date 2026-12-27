'use client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

//////tanstackQuery configuration

export default function Providers({children}) {
       const [queryClient] = useState(()=>new QueryClient)
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}


// - QueryClient: creates the object that manages our queries and cache.
// - useState: creates one QueryClient instance for this provider rather than recreating it on every render.
// - QueryClientProvider: makes that instance available to components underneath it.

// Why a separate file? Because QueryClientProvider needs React client-side functionality, while your root layout can remain a Server Component.