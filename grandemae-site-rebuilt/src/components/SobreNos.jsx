import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Heart, Star, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import velasHeaderImg from '../assets/produtos/velas_header-BQI4bbpx.jpg';
import logograndemaeImg from '../assets/logograndemae.png';

const SobreNos = () => {
  // Cards laterais da seção Nossa História
  const cardsHistoria = [
    {
      icon: <Heart className="h-6 w-6" />,
      titulo: "Amor",
      descricao: "Cada pedido é forjado com amor e dedicação",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-500"
    },
    {
      icon: <Star className="h-6 w-6" />,
      titulo: "Preço justo",
      descricao: "Todos têm direito a produtos de qualidade",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-500"
    },
    {
      icon: <Users className="h-6 w-6" />,
      titulo: "Comunidade",
      descricao: "Conectando pessoas através da espiritualidade",
      iconBg: "bg-pink-100",
      iconColor: "text-pink-500"
    },
    {
      icon: <Award className="h-6 w-6" />,
      titulo: "Tradição",
      descricao: "Respeitando fundamentos, diferenças e a sua história",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-500"
    }
  ];

  // Cards da seção Nossos Valores
  const nossosValores = [
    {
      icon: <Heart className="h-8 w-8" />,
      titulo: "Espiritualidade",
      descricao: "Acreditamos no poder da espiritualidade para transformar vidas e conectar pessoas com sua essência mais profunda.",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-500"
    },
    {
      icon: <Star className="h-8 w-8" />,
      titulo: "Exclusividade",
      descricao: "Atendimento personalizado refletindo a singularidade de cada cliente.",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-500"
    },
    {
      icon: <Users className="h-8 w-8" />,
      titulo: "Comunidade",
      descricao: "Construímos uma comunidade de pessoas que compartilham valores espirituais e buscam produtos autênticos e significativos.",
      iconBg: "bg-pink-50",
      iconColor: "text-pink-500"
    }
  ];

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá! Gostaria de saber mais sobre o Grande Mãe Armazém Religioso.');
    window.open(`https://wa.me/5511920320766?text=${message}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Grande Mãe - Sobre Nós</title>
        <meta name="description" content="Conheça a história da Grande Mãe Armazém Religioso. Nossa missão é fornecer produtos de qualidade para práticas espirituais com preços justos." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - Sobre Nós" />
        <meta property="og:description" content="Conheça a história da Grande Mãe Armazém Religioso. Nossa missão é fornecer produtos de qualidade para práticas espirituais com preços justos." />
        <meta property="og:url" content="https://grandemae.com.br/sobre-nos" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - Sobre Nós" />
        <meta name="twitter:description" content="Conheça a história da Grande Mãe Armazém Religioso. Nossa missão é fornecer produtos de qualidade para práticas espirituais com preços justos." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      {/* Hero Section */}
      <section 
        className="bg-[#00CED1] relative min-h-[63vh] flex items-center justify-center pt-24"
      >
        <div className="absolute inset-0 bg-black/45"></div>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center justify-center h-full">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <Star className="h-10 w-10 text-yellow-400" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Sobre nós</h1>
          <p className="text-lg md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Nossa missão é contribuir na sua conexão com o sagrado
          </p>
          <Button className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 text-base min-w-[44px] min-h-[44px] mt-4" aria-label="Falar com a Grande Mãe via WhatsApp" onClick={handleWhatsApp}>
            Falar no WhatsApp
          </Button>
        </div>
      </section>
      <div className="mb-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Nossa História Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Coluna esquerda - Texto */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Nossa história</h2>
              <div className="space-y-5 text-gray-600 leading-relaxed">
                <p>
                  O Grande Mãe - Armazém Religioso nasceu da profunda paixão e vivência de uma família que entende, pratica e, acima de tudo, respeita as religiões de matrizes africanas. Nossa jornada começou de forma íntima, com a busca por velas para rituais e práticas espirituais pessoais, sempre priorizando a mais alta qualidade e a energia genuína em cada item.
                </p>
                <p>
                  Nossa compreensão das necessidades da comunidade nos levou a estabelecer uma política de preços justos, facilitando o acesso a todos que desejam reforçar sua fé e sua ligação com o divino. Acreditamos que a espiritualidade não deve ter barreiras financeiras, e é por isso que nos esforçamos para tornar nossos produtos disponíveis para todos.
                </p>
                <p>
                  Atualmente, nossos principais produtos são velas palito e velas de 7 dias tradicionais, disponíveis em diversas cores e produzidas com parafina de alta qualidade, além de acessórios em concreto artesanal. Cada item é cuidadosamente elaborado para trazer carinho e energia positiva aos seus rituais e ao seu altar, refletindo nossa essência e o profundo respeito pelas tradições que nos inspiram.
                </p>
                <p>
                  E o futuro reserva ainda mais! Em breve, a Grande Mãe expandirá seu catálogo para incluir uma variedade ainda maior de artigos religiosos, como ervas para banho e defumação, tabacaria e muitos outros produtos que complementarão sua jornada. Nosso compromisso é continuar crescendo junto com você, sempre com a mesma dedicação e respeito às suas crenças.
                </p>
              </div>
            </div>
            
            {/* Coluna direita - Cards */}
            <div className="grid grid-cols-2 gap-4">
              {cardsHistoria.map((card, index) => (
                <div 
                  key={index}
                  className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className={`${card.iconBg} ${card.iconColor} w-12 h-12 rounded-full flex items-center justify-center`}>
                      {card.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{card.titulo}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{card.descricao}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Nossos Valores Section */}
        <section className="bg-gray-50 -mx-4 px-4 py-16 mb-20 rounded-lg">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Nossos valores
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {nossosValores.map((valor, index) => (
                <div 
                  key={index}
                  className="text-center"
                >
                  <div className="flex justify-center mb-5">
                    <div className={`${valor.iconBg} ${valor.iconColor} w-16 h-16 rounded-full flex items-center justify-center`}>
                      {valor.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{valor.titulo}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed px-2">{valor.descricao}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-midnight-800 to-midnight-900 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Faça parte da nossa história
          </h3>
          <p className="text-midnight-200 mb-8 text-lg max-w-2xl mx-auto">
            Estamos aqui para ajudar você em sua jornada espiritual. Entre em contato e conheça nossos produtos!
          </p>
          <Button 
            className="bg-white text-midnight-900 hover:bg-midnight-100 text-lg font-bold px-8 py-4"
            onClick={handleWhatsApp}
          >
            💬 Fale conosco no WhatsApp
          </Button>

        </section>
      </div>

    </>
  );
};

export default SobreNos;
