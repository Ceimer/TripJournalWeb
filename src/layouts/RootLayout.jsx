import { Outlet } from 'react-router-dom'
import ScrollManager from '../components/ScrollManager.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'

export default function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollManager />
      <a
        href="#contenido"
        className="sr-only bg-primary px-4 py-2 font-ui text-xs font-bold uppercase tracking-wider text-dark-2 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
      >
        Saltar al contenido
      </a>

      <SiteHeader />

      <main id="contenido" className="flex-1">
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  )
}
