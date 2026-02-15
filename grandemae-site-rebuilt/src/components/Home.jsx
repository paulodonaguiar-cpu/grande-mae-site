import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Cigarette, Flame, Heart, Sparkles, Star } from 'lucide-react'
import CandleColors from './CandleColors'
import BlogSection from './BlogSection'
import { Helmet } from 'react-helmet-async'

// Importação das imagens reais recuperadas do backup
import velaPalitoImg from '../assets/produtos/velas-palito-inUGOhoc.jpg'
import charutosImg from '../assets/produtos/charutos.jpg'
import alfazemaImg from '../assets/produtos/alfazema-halley.jpg'
import velasHeaderImg from '../assets/produtos/velas_header-BQI4bbpx.jpg'
import logograndemaeImg from '../assets/logograndemae.png'

const Home = () => {
  const [popupOpen, setPopupOpen] = useState(false)

  const produtosDestaque = [
    {
      id: 1,
      nome: 'Velas palito',
      descricao: '18cm, diversas cores',
      imagem: velaPalitoImg,
      icon: <Flame className="h-6 w-6" />
    },
    {
      id: 2,
      nome: 'Charuto Titan',
      descricao: 'Origem americana, caixa com 5 unidades',
      imagem: charutosImg,
      icon: <Cigarette className="h-6 w-6" />
    },
    {
      id: 3,
      nome: 'Alfazema',
      descricao: 'Alfazema Halley, embalagem de 1L',
      imagem: alfazemaImg,
      icon: <Sparkles className="h-6 w-6" />
    }
  ]

  const handleWhatsApp = (produto) => {
    const message = encodeURIComponent(`Olá! Tenho interesse no produto: ${produto}`)
    window.open(`https://wa.me/5511920320766?text=${message}`, '_blank')
  }

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('gm_queridinhos_popup')
    if (!alreadyShown) {
      setPopupOpen(true)
      sessionStorage.setItem('gm_queridinhos_popup', '1')
    }
  }, [])

  return (
    <>
      <Helmet>
        <title>Grande Mãe Armazém Religioso: Velas, Ervas e Artigos para o seu Axé.</title>
        <meta name="description" content="Armazém religioso: velas, ervas, defumadores, produtos para Umbanda e Candomblé. Entregas em todo Brasil." />
        <link rel="canonical" href="https://grandemae.com.br/" />
        <link rel="preload" as="image" href={velasHeaderImg} fetchpriority="high" />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe Armazém Religioso: Velas, Ervas e Artigos para o seu Axé." />
        <meta property="og:description" content="Armazém religioso: velas, ervas, defumadores, produtos para Umbanda e Candomblé. Entregas em todo Brasil." />
        <meta property="og:url" content="https://grandemae.com.br/" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe Armazém Religioso: Velas, Ervas e Artigos para o seu Axé." />
        <meta name="twitter:description" content="Armazém religioso: velas, ervas, defumadores, produtos para Umbanda e Candomblé. Entregas em todo Brasil." />
      </Helmet>
      {/* Schema Organization */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Grande Mãe",
          "url": "https://grandemae.com.br",
          "logo": "https://grandemae.com.br/assets/logograndemae.png",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+55-11-92032-0766",
            "contactType": "customer service"
          }
        })
      }} />
      {/* Hero Section */}
      <section className="hero-critical relative min-h-[63vh] flex items-center justify-center pt-24">
        <div className="absolute inset-0 w-full h-full z-0">
          <img src={velasHeaderImg} alt="Banner Grande Mãe" className="w-full h-full object-cover" loading="eager" fetchpriority="high" />
        </div>
        <div className="hero-overlay absolute inset-0 bg-black/50 z-10"></div>
        <div className="hero-content w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20 flex flex-col items-center justify-center h-full">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Velas e artigos para o seu axé
          </h1>
          <p className="text-lg md:text-2xl text-white mb-8 max-w-3xl mx-auto whitespace-nowrap">
            Aqui, sua jornada espiritual é respeitada e valorizada
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-8 py-3 min-w-[44px] min-h-[44px] text-white" aria-label="Ver Produtos">
              <Link to="/produtos">Ver Produtos</Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-3 min-w-[44px] min-h-[44px] bg-white/10 text-white border-white hover:bg-white hover:text-primary"
              aria-label="Falar no WhatsApp"
              onClick={() => handleWhatsApp('Catálogo completo')}
            >
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </section>
      {popupOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="queridinhos-title"
        >
          <div className="w-full max-w-4xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="queridinhos-title" className="text-2xl font-bold text-gray-900">
                  Os queridinhos do momento
                </h2>
                <p className="mt-2 text-gray-700">
                  Descubra alguns dos nossos produtos mais populares e essenciais para seus rituais.
                </p>
              </div>
              <button
                onClick={() => setPopupOpen(false)}
                className="rounded-full px-3 py-1 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                aria-label="Fechar"
              >
                Fechar
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {produtosDestaque.map((produto) => (
                <Card key={produto.id} className="border-gray-100 shadow-sm">
                  <CardContent className="p-4">
                    <img
                      src={produto.imagem}
                      alt={produto.nome}
                      className="h-40 w-full rounded-lg object-cover"
                      loading="lazy"
                    />
                    <div className="mt-4 flex items-center gap-2 text-midnight-900">
                      {produto.icon}
                      <h3 className="text-lg font-semibold">{produto.nome}</h3>
                    </div>
                    <p className="mt-2 text-sm text-gray-700">{produto.descricao}</p>
                    <button
                      onClick={() => handleWhatsApp(produto.nome)}
                      className="mt-4 w-full rounded-lg bg-midnight-900 px-4 py-2 text-sm font-semibold text-white hover:bg-midnight-800"
                    >
                      Quero este
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="mb-12" />

      {/* Produtos em Destaque */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Os queridinhos do momento
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Descubra alguns dos nossos produtos mais populares e essenciais para seus rituais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {produtosDestaque.map((produto) => (
              <Card key={produto.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="aspect-square mb-4 overflow-hidden rounded-lg bg-gray-100">
                    <img
                      src={produto.imagem}
                      alt={produto.nome}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-center mb-2">
                    <div className="text-primary mr-2">
                      {produto.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {produto.nome}
                    </h3>
                  </div>
                  <p className="text-gray-700 mb-4">{produto.descricao}</p>
                  <Button 
                    className="w-full text-xl text-white min-w-[44px] min-h-[44px]"
                    onClick={() => handleWhatsApp(produto.nome)}
                  >
                    Comprar via WhatsApp
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cores de Velas Disponíveis */}
      <CandleColors />

      {/* Nosso Blog */}
      <BlogSection />

      {/* Sobre a Marca */}
      <section className="py-16 bg-gray-50 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Nossa história e valores
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Aqui, você encontra mais do que velas e artigos religiosos: encontra cumplicidade com a sua fé. Nossos produtos são ferramentas de conexão — iluminam intenções, firmam propósitos e fortalecem seu axé no dia a dia.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Nossas velas de 7 dias de 260g e velas palito são fabricadas com 100% de parafina de alta qualidade, assegurando uma queima uniforme, duradoura e eficaz.
              </p>
              <Button asChild size="lg" className="text-xl text-white min-w-[44px] min-h-[44px]">
                <Link to="/sobre-nos">Saiba Mais</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                <Heart className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Amor</h3>
                <p className="text-sm text-gray-700">Cada pedido é forjado com amor e dedicação</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                <Star className="h-8 w-8 text-secondary mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Preço justo</h3>
                <p className="text-sm text-gray-700">Todos têm direito a produtos de qualidade</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                <Sparkles className="h-8 w-8 text-pink-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Comunidade</h3>
                <p className="text-sm text-gray-700">Conectando pessoas através da espiritualidade</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                <Flame className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Tradição</h3>
                <p className="text-sm text-gray-700">Respeitando fundamentos, diferenças e a sua história</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para começar sua jornada espiritual?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e descubra como nossos produtos podem transformar seus rituais
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg" 
              className="text-xl px-8 py-3 text-white"
              onClick={() => handleWhatsApp('Informações sobre produtos')}
            >
              Falar no WhatsApp
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-xl px-8 py-3 border-white text-white hover:bg-white hover:text-primary"
              onClick={() => window.open('https://instagram.com/grandemae_ar', '_blank')}
            >
              Seguir no Instagram
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
