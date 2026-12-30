import React, { Suspense } from 'react'
import HomepageLayout from './components/HomepageLayout/HomepageLayout'
import { connection } from 'next/server'
import RevealSection from '@rhode-shop/ui/components/RevealSection'

export async function HomePage() {
  await connection()
  return (
    <HomepageLayout/>
  )
}

export default function page() {
  return (
    <Suspense fallback={null}>
      <HomePage/>
    </Suspense>
  )
}
