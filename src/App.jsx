import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'

// Home ships in the main bundle; other pages load when visited.
const Packages = lazy(() => import('@/pages/Packages'))
const PackageDetail = lazy(() => import('@/pages/PackageDetail'))
const About = lazy(() => import('@/pages/About'))
const Contact = lazy(() => import('@/pages/Contact'))
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'))
const Terms = lazy(() => import('@/pages/Terms'))
const NotFound = lazy(() => import('@/pages/NotFound'))

const page = (el) => <Suspense fallback={<div className="min-h-svh bg-night" />}>{el}</Suspense>

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="packages" element={page(<Packages />)} />
        <Route path="packages/:slug" element={page(<PackageDetail />)} />
        <Route path="about" element={page(<About />)} />
        <Route path="contact" element={page(<Contact />)} />
        <Route path="privacy-policy" element={page(<PrivacyPolicy />)} />
        <Route path="terms" element={page(<Terms />)} />
        <Route path="*" element={page(<NotFound />)} />
      </Route>
    </Routes>
  )
}
