'use client'

import { AuthProvider } from '@/contexts/AuthContext'
import dynamic from 'next/dynamic'

const ConsentBanner = dynamic(() => import('@/components/ConsentBanner'), { ssr: false })
const RecentPosts = dynamic(() => import('@/components/RecentPosts'), { ssr: false })
const HeroContactPopup = dynamic(() => import('@/components/HeroContactPopup'), { ssr: false })

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <div className="relative isolate min-h-[100dvh] w-full flex flex-col">
        <>
          <ConsentBanner />
          <RecentPosts />
          <HeroContactPopup />
        </>
        <div className="relative z-0 flex-1 flex flex-col min-h-0 w-full">{children}</div>
      </div>
    </AuthProvider>
  )
}
