import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'

const isRoadmap = window.location.pathname.replace(/\/$/, '') === '/roadmap'
export const Page = isRoadmap
  ? lazy(() => import('./components/RoadmapApp.jsx'))
  : lazy(() => import('./App.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense fallback={null}><Page /></Suspense>
    <Analytics />
  </StrictMode>,
)
