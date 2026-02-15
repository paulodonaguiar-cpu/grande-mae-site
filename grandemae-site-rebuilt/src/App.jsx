import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import ScrollToTop from './components/ScrollToTop'
import WhatsAppButton from './components/WhatsAppButton'

const Produtos = lazy(() => import('./components/Produtos'))
const SobreNos = lazy(() => import('./components/SobreNos'))
const FAQ = lazy(() => import('./components/FAQ'))
const ComoComprar = lazy(() => import('./components/ComoComprar'))
const VelasOrixas = lazy(() => import('./components/VelasOrixas'))
const ALuzInda = lazy(() => import('./components/ALuzInda'))
const Depoimentos = lazy(() => import('./components/Depoimentos'))
const BlogArtigo1 = lazy(() => import('./components/BlogArtigo1'))
const BlogArtigo2 = lazy(() => import('./components/BlogArtigo2'))

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<div className="px-4 py-12 text-center text-gray-700">Carregando...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produtos" element={<Produtos />} />
            <Route path="/sobre-nos" element={<SobreNos />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/depoimentos" element={<Depoimentos />} />
            <Route path="/como-comprar" element={<ComoComprar />} />
            <Route path="/velas-orixas" element={<VelasOrixas />} />
            <Route path="/aluzinda" element={<ALuzInda />} />
            <Route path="/blog/acender-vela-5-verdades" element={<BlogArtigo1 />} />
            <Route path="/blog/medo-acender-vela-ver-espirito" element={<BlogArtigo2 />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
