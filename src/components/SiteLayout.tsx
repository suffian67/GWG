
import { Outlet } from 'react-router-dom'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MobileBookBar } from '@/components/mobile-book-bar'

export function SiteLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" className="pb-16 md:pb-0">
        <Outlet />
      </main>

      <SiteFooter />

      <MobileBookBar />
    </>
  )
}
