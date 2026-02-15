import React, { useEffect, useState } from 'react'

const SitePopup = () => {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(true)
  }, [])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-popup-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="site-popup-title" className="text-xl font-bold text-gray-900">
              Bem-vindo(a) ao Grande Mãe
            </h2>
            <p className="mt-2 text-gray-700">
              Velas, ervas e artigos religiosos com entrega para todo o Brasil.
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="rounded-full px-3 py-1 text-sm font-semibold text-gray-700 hover:bg-gray-100"
            aria-label="Fechar"
          >
            Fechar
          </button>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="/produtos"
            className="rounded-lg bg-midnight-900 px-4 py-2 text-sm font-semibold text-white hover:bg-midnight-800"
          >
            Ver produtos
          </a>
          <a
            href="https://wa.me/5511920320766"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

export default SitePopup
