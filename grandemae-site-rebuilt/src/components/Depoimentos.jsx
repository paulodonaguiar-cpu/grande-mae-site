import React from 'react';
import { Helmet } from 'react-helmet-async';
import { MessageCircle, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import depo1 from '../assets/depoimentos/depo1.jpg';
import depo2 from '../assets/depoimentos/depo2.jpg';
import depo3 from '../assets/depoimentos/depo3.jpg';
import velasHeaderImg from '../assets/produtos/velas_header-BQI4bbpx.jpg';
import logograndemaeImg from '../assets/logograndemae.png';

const Depoimentos = () => {
  // Array de depoimentos - adicione novos prints aqui
  // Para adicionar um novo depoimento:
  // 1. Salve a imagem na pasta src/assets/depoimentos/
  // 2. Importe a imagem no topo do arquivo
  // 3. Adicione um novo objeto no array abaixo
  const depoimentos = [
    {
      id: 1,
      imagem: depo1,
      cliente: "Cliente satisfeito",
      descricao: "Print de conversa no WhatsApp",
      destaque: true
    },
    {
      id: 2,
      imagem: depo2,
      cliente: "Cliente satisfeito",
      descricao: "Print de Story no Instagram",
      destaque: false
    },
    {
      id: 3,
      imagem: depo3,
      cliente: "Cliente satisfeito",
      descricao: "Print de avaliação no Google",
      destaque: false
    }
  ];

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá! Gostaria de conhecer os produtos da Grande Mãe.');
    window.open(`https://wa.me/5511920320766?text=${message}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Grande Mãe - Depoimentos de Clientes</title>
        <meta name="description" content="Veja depoimentos reais de clientes satisfeitos com os produtos religiosos da Grande Mãe. Qualidade, confiança e tradição." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - Depoimentos de Clientes" />
        <meta property="og:description" content="Veja depoimentos reais de clientes satisfeitos com os produtos religiosos da Grande Mãe. Qualidade, confiança e tradição." />
        <meta property="og:url" content="https://grandemae.com.br/depoimentos" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - Depoimentos de Clientes" />
        <meta name="twitter:description" content="Veja depoimentos reais de clientes satisfeitos com os produtos religiosos da Grande Mãe. Qualidade, confiança e tradição." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      {/* Hero Section */}
      <section 
        className="bg-[#FFD700] relative min-h-[63vh] flex items-center justify-center pt-24"
      >
        <div className="absolute inset-0 bg-black/45"></div>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center justify-center h-full">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <Heart className="h-10 w-10 text-pink-400" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Depoimentos</h1>
          <p className="text-lg md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Veja o que nossos clientes dizem sobre o Grande Mãe
          </p>
          <Button className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-6 py-3 text-base min-w-[44px] min-h-[44px] mt-4" aria-label="Falar com a Grande Mãe via WhatsApp" onClick={handleWhatsApp}>
            Falar no WhatsApp
          </Button>
        </div>
      </section>
      <div className="mb-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Estatísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-pink-600 mb-2">100%</div>
              <p className="text-gray-700 font-medium">Satisfação dos clientes</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                <Star className="h-8 w-8 inline text-yellow-500" />
                <Star className="h-8 w-8 inline text-yellow-500" />
                <Star className="h-8 w-8 inline text-yellow-500" />
                <Star className="h-8 w-8 inline text-yellow-500" />
                <Star className="h-8 w-8 inline text-yellow-500" />
              </div>
              <p className="text-gray-700 font-medium">Avaliação 5 estrelas</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">💚</div>
              <p className="text-gray-700 font-medium">Clientes que voltam</p>
            </div>
          </div>

          {/* Grid de Depoimentos */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Conversas com nossos <span className="text-midnight-900">clientes</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {depoimentos.map((depoimento) => (
                <div 
                  key={depoimento.id}
                  className={`bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border-2 ${depoimento.destaque ? 'border-pink-300' : 'border-gray-100'}`}
                >
                  {/* Área da imagem */}
                  <div className="aspect-[9/16] bg-gray-100 relative">
                    {depoimento.imagem ? (
                      <img 
                        src={depoimento.imagem} 
                        alt={`Depoimento de ${depoimento.cliente}`}
                        className="w-full h-full object-cover transform scale-80"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-600 p-4">
                        <MessageCircle className="h-16 w-16 mb-4" />
                        <p className="text-center text-sm">
                          Adicione uma imagem do print da conversa aqui
                        </p>
                        <p className="text-xs mt-2 text-gray-500">
                          (Importe no topo do arquivo)
                        </p>
                      </div>
                    )}
                    {depoimento.destaque && (
                      <div className="absolute top-3 right-3 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        ⭐ Destaque
                      </div>
                    )}
                  </div>
                  
                  {/* Info do cliente */}
                  <div className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 min-w-[44px] min-h-[44px]" aria-label={`Cliente: ${depoimento.cliente}`}>
                        <Heart className="h-4 w-4 text-pink-500" />
                        <span className="font-medium text-gray-900">{depoimento.cliente}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mt-1">{depoimento.descricao}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-midnight-800 to-midnight-900 rounded-2xl p-8 md:p-12 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Quer fazer parte dos nossos clientes satisfeitos?
            </h3>
            <p className="text-gray-100 mb-8 text-lg max-w-2xl mx-auto">
              Entre em contato pelo WhatsApp e descubra a qualidade dos nossos produtos!
            </p>
            <Button 
              className="bg-white text-midnight-900 hover:bg-midnight-100 text-lg font-bold px-8 py-4"
              onClick={handleWhatsApp}
            >
              💬 Fale Conosco no WhatsApp
            </Button>
          </section>
        </div>
      </div>
    </>
  );
};

export default Depoimentos;
