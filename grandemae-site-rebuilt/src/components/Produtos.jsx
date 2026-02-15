import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Flame, Heart, Sparkles, Wind, Leaf, Package, Cigarette, Star } from 'lucide-react';

// Importação das imagens reais
import velaPalitoImg from '../assets/produtos/velas-palito-inUGOhoc.jpg';
import repousoVelaImg from '../assets/produtos/repouso-vela-CVE0DZxJ.jpg';
import velas7diasImg from '../assets/produtos/velas7dias-eJLYVqKx.jpg';
import repouso4PalitosImg from '../assets/produtos/repouso-4palitos-5XRvIscz.jpg';
import velasHeaderImg from '../assets/produtos/velas_header-BQI4bbpx.jpg';
import defumadorImg from '../assets/produtos/defumador-B2jx1tFA.jpg';
import alfazemaImg from '../assets/produtos/alfazema-halley.jpg';
import anilImg from '../assets/produtos/anil.jpg';
import logograndemaeImg from '../assets/logograndemae.png';
import charutosImg from '../assets/produtos/charutos.jpg';
import cigarrilhasImg from '../assets/produtos/cigarrilhas.jpg';
import palheirosImg from '../assets/produtos/palheiros.jpg';
import ervasAvulsasImg from '../assets/produtos/ervas-avulsas.jpg';
import copoSuporteImg from '../assets/produtos/copo-suporte-7dias.jpg';
import incensosNirvanaImg from '../assets/produtos/incensos-nirvana.jpg';
import charutoTalvisImg from '../assets/produtos/charuto-talvis.jpg';

const Produtos = () => {
  const [categoriaAtiva, setCategoriaAtiva] = useState('todas');

  const categorias = [
    {
      id: 'velas',
      titulo: "Velas para o seu axé",
      icone: <Flame className="h-6 w-6" />,
      cor: "from-orange-500 to-red-500",
      produtos: [
        { id: 1, nome: "Velas palito (18cm)", descricao: "Monte seu kit misturando as cores como preferir. Caixa com 30 velas.", preco: "R$ 24,00", imagem: velaPalitoImg, icon: <Flame className="h-5 w-5" />, destaque: true },
        { id: 2, nome: "Velas de 7 dias (260g)", descricao: "Queima limpa, dura 7 dias e não apaga antes.", preco: "R$ 7,50", imagem: velas7diasImg, icon: <Heart className="h-5 w-5" />, destaque: false }
      ]
    },
    {
      id: 'tabacaria',
      titulo: "Tabacaria",
      icone: <Cigarette className="h-6 w-6" />,
      cor: "from-amber-600 to-yellow-700",
      produtos: [
        { id: 6, nome: "Charuto Titan", descricao: "Charuto de origem americana, produzido na Filadefia (EUA). Uma escolha especial para seus rituais e oferendas. Caixa com 5 unidades.", preco: "R$ 83,00", imagem: charutosImg, icon: <Cigarette className="h-5 w-5" />, destaque: true },
        { id: 17, nome: "Charutos Talvis", descricao: "Produzido com folhas de tabaco da região do Recôncavo Baiano, ideal para o seu dia a dia. Caixa com 5 unidades", preco: "R$ 28,00", imagem: charutoTalvisImg, icon: <Cigarette className="h-5 w-5" />, destaque: false },
        { id: 8, nome: "Palheiros Crioulos", descricao: "Cigarros de palha selecionados.", preco: "R$ 28,00", imagem: palheirosImg, icon: <Wind className="h-5 w-5" />, destaque: false },
        { id: 7, nome: "Cigarrilhas Baronesa", descricao: "Variedades tradicionais para sua prática.", preco: "R$ 14,00", imagem: cigarrilhasImg, icon: <Cigarette className="h-5 w-5" />, destaque: false }
      ]
    },
    {
      id: 'ervas',
      titulo: "Ervas secas",
      icone: <Leaf className="h-6 w-6" />,
      cor: "from-green-500 to-emerald-600",
      produtos: [
        { id: 11, nome: "Ervas avulsas", descricao: "Alecrim, arruda, guiné, boldo e muito mais.", preco: "R$ 4,50", imagem: ervasAvulsasImg, icon: <Leaf className="h-5 w-5" />, destaque: false },
        { id: 9, nome: "Banhos prontos", descricao: "Misturas especiais para banhos: descarrego, prosperidade, limpeza etc.", preco: "R$ 5,50", imagem: null, icon: <Leaf className="h-5 w-5" />, destaque: true },
        { id: 10, nome: "Ervas para defumação", descricao: "Combinações aromáticas para limpeza espiritual.", preco: "R$ 0,00", imagem: null, icon: <Wind className="h-5 w-5" />, destaque: true },
      ]
    },
    {
      id: 'diversos',
      titulo: "Diversos",
      icone: <Package className="h-6 w-6" />,
      cor: "from-midnight-700 to-midnight-900",
      produtos: [
        { id: 13, nome: "Alfazema", descricao: "Alfazema Halley, a marca mais tradicional do mercado. Embalagem de 1L", preco: "R$ 23,00", imagem: alfazemaImg, icon: <Wind className="h-5 w-5" />, destaque: true },
        { id: 16, nome: "Incensos Nirvana", descricao: "Linha produzida à base de resinas aromáticas, ervas naturais e especiarias, adicionado com fragâncias clássicas e tradicionais. Caixa com 9 varetas.", preco: "R$ 15,90", imagem: incensosNirvanaImg, icon: <Wind className="h-5 w-5" />, destaque: false },
        { id: 15, nome: "Copo suporte vela 7 dias", descricao: "Suporte em vidro e alumínio anti-chamas.", preco: "R$ 13,00", imagem: copoSuporteImg, icon: <Sparkles className="h-5 w-5" />, destaque: false },
        { id: 14, nome: "Wagi/Anil africano", descricao: "Para limpeza espiritual e energética, importado da África.", preco: "R$ 9,90", imagem: anilImg, icon: <Sparkles className="h-5 w-5" />, destaque: false }
      ]
    },
    {
      id: 'concreto',
      titulo: "Linha concreto",
      icone: <Sparkles className="h-6 w-6" />,
      cor: "from-gray-500 to-slate-600",
      produtos: [
        { id: 3, nome: "Repouso vela 7 dias", descricao: "Design minimalista em concreto para uma vela de 7 dias e duas velas palito.", preco: "R$ 55,00", imagem: repousoVelaImg, icon: <Sparkles className="h-5 w-5" />, destaque: false },
        { id: 4, nome: "Repouso velas palito", descricao: "Ideal para altares, oferendas e composições. Comporta 4 velas palito.", preco: "R$ 55,00", imagem: repouso4PalitosImg, icon: <Sparkles className="h-5 w-5" />, destaque: true },
        { id: 5, nome: "Defumador esfera", descricao: "Praticidade e estilo para defumação do ambiente.", preco: "R$ 55,00", imagem: defumadorImg, icon: <Wind className="h-5 w-5" />, destaque: false }
      ]
    }
  ];

  const handleWhatsApp = (produto) => {
    const message = encodeURIComponent(`Olá! Gostaria de mais informações sobre o produto: ${produto}`);
    window.open(`https://wa.me/5511920320766?text=${message}`, '_blank');
  };

  const categoriasFiltradas = categoriaAtiva === 'todas' 
    ? categorias 
    : categorias.filter(cat => cat.id === categoriaAtiva);

  return (
    <>
      <Helmet>
        <title>Grande Mãe - Produtos</title>
        <meta name="description" content="Produtos religiosos: velas, ervas, defumadores, charutos, palheiros e mais. Qualidade garantida para práticas espirituais." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - Produtos" />
        <meta property="og:description" content="Produtos religiosos: velas, ervas, defumadores, charutos, palheiros e mais. Qualidade garantida para práticas espirituais." />
        <meta property="og:url" content="https://grandemae.com.br/produtos" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - Produtos" />
        <meta name="twitter:description" content="Produtos religiosos: velas, ervas, defumadores, charutos, palheiros e mais. Qualidade garantida para práticas espirituais." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      {/* Schema Product para cada produto */}
      {categorias.flatMap(cat => cat.produtos).map((produto, idx) => (
        <script key={idx} type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": produto.nome,
            "image": produto.imagem || "",
            "description": produto.descricao,
            "brand": {
              "@type": "Brand",
              "name": "Grande Mãe"
            }
          })
        }} />
      ))}
      <section 
        className="bg-[#FF4500] relative min-h-[63vh] flex items-center justify-center pt-24"
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center justify-center h-full">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <Flame className="h-10 w-10 text-orange-400" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Nossos produtos</h1>
          <p className="text-lg md:text-2xl text-white mb-8 max-w-3xl mx-auto">
            Artigos religiosos selecionados com carinho para elevar sua espiritualidade e prática religiosa
          </p>
        </div>
      </section>
      <div className="mb-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        {/* Filtro de categorias */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setCategoriaAtiva('todas')}
            className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
              categoriaAtiva === 'todas'
                ? 'bg-midnight-900 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-midnight-100 border border-gray-200'
            }`}
          >
            Todos
          </button>
          {categorias.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoriaAtiva(cat.id)}
              className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                categoriaAtiva === cat.id
                  ? 'bg-midnight-900 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-midnight-100 border border-gray-200'
              }`}
            >
              {cat.icone}
              {cat.titulo}
            </button>
          ))}
        </div>

        {/* Grid de categorias e produtos */}
        {categoriasFiltradas.map((categoria, idx) => (
          <div key={idx} className="mb-16">
            {/* Header da categoria */}
            <div className={`bg-gradient-to-r ${categoria.cor} rounded-lg py-3 px-5 mb-6 shadow-md`}>
              <div className="flex items-center gap-2 text-white">
                {categoria.icone}
                <h2 className="text-xl md:text-2xl font-semibold">{categoria.titulo}</h2>
              </div>
            </div>

            {/* Grid de produtos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoria.produtos.map((produto) => (
                <Card 
                  key={produto.id} 
                  className={`overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
                    produto.destaque ? 'ring-2 ring-midnight-300' : ''
                  }`}
                >
                  {/* Badge de destaque */}
                  {produto.destaque && (
                    <div className="absolute top-3 right-3 z-10 bg-midnight-800 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="h-3 w-3" /> Destaque
                    </div>
                  )}
                  
                  {/* Imagem ou Placeholder */}
                  <div className="aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 relative">
                    {produto.imagem ? (
                      <img 
                        src={produto.imagem} 
                        alt={produto.nome} 
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-midnight-50 to-midnight-100">
                        <div className="text-center p-6">
                          <div className="text-midnight-400 mb-3 flex justify-center">
                            {React.cloneElement(produto.icon, { className: "h-16 w-16" })}
                          </div>
                          <span className="text-midnight-700 font-medium">Consulte disponibilidade</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center mb-3 text-midnight-700">
                      {produto.icon}
                      <h3 className="text-lg font-bold ml-2 text-gray-900">{produto.nome}</h3>
                    </div>
                    <p className="text-midnight-900 font-bold text-base mb-2">{produto.preco}</p>
                    <p className="text-gray-600 mb-6 text-sm leading-relaxed">{produto.descricao}</p>
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white text-lg font-semibold py-3 min-w-[44px] min-h-[44px]" 
                      aria-label={`Comprar ${produto.nome} via Whatsapp`}
                      onClick={() => handleWhatsApp(produto.nome)}
                    >
                      💬 Comprar via Whatsapp
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}

        {/* CTA Final */}
        <div className="mt-16 text-center bg-gradient-to-r from-midnight-800 to-midnight-900 rounded-2xl p-8 md:p-12 shadow-xl">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Não encontrou o que procura?
          </h3>
          <p className="text-midnight-200 mb-6 text-lg">
            Entre em contato conosco! Temos muito mais produtos em nosso estoque.
          </p>
          <Button 
            className="bg-white text-midnight-900 hover:bg-midnight-100 text-xl font-bold px-8 py-4 min-w-[44px] min-h-[44px]"
            aria-label="Falar com a Grande Mãe via Whatsapp"
            onClick={() => handleWhatsApp('catálogo completo')}
          >
            📱 Falar no Whatsapp
          </Button>
        </div>
      </div>
    </>
  );
};

export default Produtos;
