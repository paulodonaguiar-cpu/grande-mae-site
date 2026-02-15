import React from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  MessageCircle, 
  ShoppingBag, 
  Truck, 
  CreditCard, 
  Clock, 
  CheckCircle,
  Shield,
  Instagram,
  Package,
  Banknote,
  MapPin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import velasHeaderImg from '../assets/produtos/velas_header-BQI4bbpx.jpg';
import logograndemaeImg from '../assets/logograndemae.png';

const ComoComprar = () => {
  // 5 Passos
  const passos = [
    {
      numero: 1,
      icon: <MessageCircle className="h-8 w-8" />,
      titulo: "Entre em contato",
      descricao: "Fale conosco pelo WhatsApp ou Instagram para ver nossos produtos disponíveis"
    },
    {
      numero: 2,
      icon: <ShoppingBag className="h-8 w-8" />,
      titulo: "Escolha seus produtos",
      descricao: "Veja fotos e descrições dos produtos, tire dúvidas e escolha o que deseja"
    },
    {
      numero: 3,
      icon: <CheckCircle className="h-8 w-8" />,
      titulo: "Confirme o pedido",
      descricao: "Confirmamos os produtos, quantidades, endereço de entrega e valor total"
    },
    {
      numero: 4,
      icon: <CreditCard className="h-8 w-8" />,
      titulo: "Realize o pagamento",
      descricao: "Pague via PIX, cartão de crédito/débito ou dinheiro na retirada (apenas para SP capital)"
    },
    {
      numero: 5,
      icon: <Truck className="h-8 w-8" />,
      titulo: "Receba em casa",
      descricao: "Seus produtos são preparados com carinho e enviados para seu endereço"
    }
  ];

  // Formas de Pagamento
  const formasPagamento = [
    {
      icon: <Banknote className="h-8 w-8" />,
      titulo: "PIX",
      descricao: "Pagamento instantâneo e seguro",
      tag: "Mais rápido e econômico",
      tagColor: "bg-green-100 text-green-700"
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      titulo: "Cartão de crédito",
      descricao: "Parcelamento em até 3x",
      tag: "Flexibilidade no pagamento",
      tagColor: "bg-blue-100 text-blue-700"
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      titulo: "Cartão de débito",
      descricao: "Débito direto na conta",
      tag: "Seguro e prático",
      tagColor: "bg-blue-100 text-blue-700"
    },
    {
      icon: <Banknote className="h-8 w-8" />,
      titulo: "Dinheiro na retirada",
      descricao: "Apenas para São Paulo capital",
      tag: "Pague ao retirar seu pedido",
      tagColor: "bg-green-100 text-green-700"
    }
  ];

  // Opções de Entrega
  const opcoesEntrega = [
    {
      icon: <MapPin className="h-6 w-6" />,
      titulo: "Portador (apenas para SP-Capital)",
      prazo: "Até 2 horas",
      valor: "Opção econômica para todo o Brasil",
      destaque: false
    },
    {
      icon: <Truck className="h-6 w-6" />,
      titulo: "Transportadora",
      prazo: "2-5 dias úteis (Sul e Sudeste) / 5-10 dias úteis (demais regiões)",
      valor: "Frete amigo de R$ 9,90",
      destaque: false
    },
    {
      icon: <Package className="h-6 w-6" />,
      titulo: "Entrega própria - SP",
      prazo: "1-3 dias úteis",
      valor: "Frete amigo de R$ 5,90",
      nota: "Apenas para São Paulo capital",
      destaque: true
    }
  ];

  // Garantias
  const garantias = [
    {
      icon: <Shield className="h-10 w-10" />,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      titulo: "Produtos garantidos",
      descricao: "Todos os produtos têm garantia de qualidade. Se houver algum problema, trocamos ou devolvemos seu dinheiro."
    },
    {
      icon: <CreditCard className="h-10 w-10" />,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      titulo: "Pagamento seguro",
      descricao: "Você realiza seu pagamento no próprio app do seu banco. Não temos acesso a seus dados ou transações bancárias."
    },
    {
      icon: <Truck className="h-10 w-10" />,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      titulo: "Entrega garantida",
      descricao: "Seus produtos são embalados com cuidado e enviados com código de rastreamento para acompanhar a entrega."
    }
  ];

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá! Gostaria de fazer um pedido na Grande Mãe.');
    window.open(`https://wa.me/5511920320766?text=${message}`, '_blank');
  };

  const handleInstagram = () => {
    window.open('https://instagram.com/grandemae_ar', '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Grande Mãe - Como Comprar</title>
        <meta name="description" content="Saiba como comprar produtos religiosos na Grande Mãe. Passo a passo simples, pagamento seguro e entrega para todo o Brasil." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - Como Comprar" />
        <meta property="og:description" content="Saiba como comprar produtos religiosos na Grande Mãe. Passo a passo simples, pagamento seguro e entrega para todo o Brasil." />
        <meta property="og:url" content="https://grandemae.com.br/como-comprar" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - Como Comprar" />
        <meta name="twitter:description" content="Saiba como comprar produtos religiosos na Grande Mãe. Passo a passo simples, pagamento seguro e entrega para todo o Brasil." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      {/* Hero Section */}
      <section 
        className="bg-[#9370DB] relative min-h-[63vh] flex items-center justify-center pt-24"
      >
        <div className="absolute inset-0 bg-black/45"></div>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center justify-center h-full">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <ShoppingBag className="h-10 w-10 text-blue-400" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Como comprar</h1>
          <p className="text-lg md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Veja como é fácil comprar aqui e receber em casa
          </p>
          <Button className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 text-base min-w-[44px] min-h-[44px] mt-4" aria-label="Falar com a Grande Mãe via WhatsApp" onClick={handleWhatsApp}>
            Falar no WhatsApp
          </Button>
        </div>
      </section>
          <div className="mb-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        
        {/* Passo a Passo */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Passo a passo</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {passos.map((passo, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
              >
                <div className="bg-blue-50 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  {passo.icon}
                </div>
                <div className="bg-midnight-800 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {passo.numero}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{passo.titulo}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{passo.descricao}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Canais de Atendimento */}
        <section className="mb-20 bg-gray-50 -mx-4 px-4 py-12 rounded-2xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Canais de atendimento</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* WhatsApp */}
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp</h3>
              <p className="text-gray-700 mb-4">Atendimento personalizado, fotos dos produtos e pedidos</p>
              <p className="text-xl font-bold text-gray-900 mb-6">(11) 92032-0766</p>
              <Button 
                className="w-full bg-green-500 hover:bg-green-600 text-white text-lg py-6"
                onClick={handleWhatsApp}
              >
                Abrir WhatsApp
              </Button>
            </div>

            {/* Instagram */}
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Instagram className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Instagram</h3>
              <p className="text-gray-700 mb-4">Veja nossos produtos, stories e entre em contato via direct</p>
              <p className="text-xl font-bold text-gray-900 mb-6">@grandemae_ar</p>
              <Button 
                variant="outline"
                className="w-full border-pink-500 text-pink-500 hover:bg-pink-50 text-lg py-6"
                onClick={handleInstagram}
              >
                Seguir no Instagram
              </Button>
            </div>
          </div>
        </section>

        {/* Formas de Pagamento */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Formas de pagamento</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {formasPagamento.map((forma, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center"
              >
                <div className="bg-blue-50 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  {forma.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{forma.titulo}</h3>
                <p className="text-gray-700 text-sm mb-4">{forma.descricao}</p>
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${forma.tagColor}`}>
                  {forma.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Opções de Entrega */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Opções de entrega</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {opcoesEntrega.map((opcao, index) => (
              <div 
                key={index} 
                className={`bg-white p-6 rounded-2xl shadow-sm border ${opcao.destaque ? 'border-midnight-500 border-2' : 'border-gray-100'}`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-4 mb-4 min-w-[44px] min-h-[44px]" aria-label={`Opção de entrega: ${opcao.titulo}`}>
                    <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      {opcao.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{opcao.titulo}</h3>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Prazo:</span>
                    <span className="font-semibold text-gray-900 text-right">{opcao.prazo}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Valor:</span>
                    <span className="font-semibold text-green-600">{opcao.valor}</span>
                  </div>
                  {opcao.nota && (
                    <p className="text-sm text-gray-600 italic pt-2 border-t border-gray-100">
                      {opcao.nota}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Garantias e Segurança */}
        <section className="mb-20 bg-gray-50 -mx-4 px-4 py-12 rounded-2xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Garantias e segurança</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {garantias.map((garantia, index) => (
              <div key={index} className="text-center">
                <div className={`${garantia.iconBg} ${garantia.iconColor} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6`}>
                  {garantia.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{garantia.titulo}</h3>
                <p className="text-gray-700 leading-relaxed">{garantia.descricao}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Final */}
        <section className="bg-gradient-to-r from-midnight-800 to-midnight-900 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Pronto para fazer seu pedido?
          </h2>
          <p className="text-gray-100 mb-8 text-lg">
            Entre em contato conosco agora mesmo!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-midnight-700 hover:bg-midnight-600 text-white text-lg font-bold px-8 py-6"
              onClick={handleWhatsApp}
            >
              💬 Compre agora pelo WhatsApp
            </Button>
            <Button 
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-midnight-900 text-lg font-bold px-8 py-6"
              onClick={handleInstagram}
            >
              📸 Ver Produtos no Instagram
            </Button>
          </div>
        </section>
      </div>
    </>
  );
};

export default ComoComprar;
