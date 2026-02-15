import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Construction, ArrowLeft, Sparkles, Gift } from 'lucide-react';

// Página em construção - conteúdo original comentado para uso futuro
/*
import { Card, CardContent } from '@/components/ui/card';
import { Flame, Leaf } from 'lucide-react';

const aluzindaInfo = {
  title: "Aluzinda Velas Artesanais",
  tagline: "Feitas com tempo, amor e capricho",
  description: "Aluzinda nasce de uma homenagem à minha avó portuguesa, Adozinda. O nome também brinca com 'a luz linda' porque é exatamente isso que cada vela traz para sua casa.",
  sellingPoints: [
    { icon: <Sparkles className="h-6 w-6 text-midnight-700" />, text: "100% artesanal: feitas à mão, sem pressa" },
    { icon: <Leaf className="h-6 w-6 text-green-600" />, text: "Cera de coco natural: queima limpa, sem parafina" },
    { icon: <Flame className="h-6 w-6 text-red-600" />, text: "Essências premium: aromas sofisticados" },
    { icon: <Gift className="h-6 w-6 text-pink-600" />, text: "Embalagem presente: pronta para presentear" },
  ],
  products: [
    {
      id: 1,
      name: "Kit trio minivelas",
      price: "R$ 69,90",
      details: "3 velas de 40g, Cera de coco 100% natural, Essências premium, Caixa gaveta elegante.",
      imagePlaceholder: "https://via.placeholder.com/400x300/9370DB/FFFFFF?text=KIT+TRIO+MINIVELAS",
    },
    {
      id: 2,
      name: "Kit duo 70ml",
      price: "R$ 79,90",
      details: "2 velas de 70g, Cera de coco 100% natural, Essências premium, Caixa gaveta elegante.",
      imagePlaceholder: "https://via.placeholder.com/400x300/8A2BE2/FFFFFF?text=KIT+DUO+70ML",
    },
    {
      id: 3,
      name: "Kit duo lata",
      price: "R$ 99,90",
      details: "2 velas de 90g, Cera de coco 100% natural, Essências premium, Caixa gaveta elegante.",
      imagePlaceholder: "https://via.placeholder.com/400x300/4B0082/FFFFFF?text=KIT+DUO+LATA",
    },
  ],
  whatsappNumber: "5511980886270",
};
*/

const ALuzInda = () => {
  return (
    <>
      <Helmet>
        <title>Grande Mãe - Aluzinda Velas Artesanais</title>
        <meta name="description" content="Em breve: conheça a linha exclusiva de velas artesanais Aluzinda. Feitas à mão, com amor e tradição para seus rituais e presentes." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - Aluzinda Velas Artesanais" />
        <meta property="og:description" content="Em breve: conheça a linha exclusiva de velas artesanais Aluzinda. Feitas à mão, com amor e tradição para seus rituais e presentes." />
        <meta property="og:url" content="https://grandemae.com.br/aluzinda" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - Aluzinda Velas Artesanais" />
        <meta name="twitter:description" content="Em breve: conheça a linha exclusiva de velas artesanais Aluzinda. Feitas à mão, com amor e tradição para seus rituais e presentes." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      <div className="min-h-screen pt-32 pb-16 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-12 shadow-lg border border-pink-200">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-pink-100 rounded-full mb-8">
              <Construction className="h-12 w-12 text-pink-600" />
            </div>
            
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-pink-500" />
              <span className="text-pink-600 font-semibold">Aluzinda Velas Artesanais</span>
              <Sparkles className="h-6 w-6 text-pink-500" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Página em construção
            </h1>
            
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Estamos preparando algo especial para você! Em breve você conhecerá nossa linha exclusiva de <strong>velas artesanais</strong> para momentos únicos.
            </p>
            
            <div className="bg-white/70 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Gift className="h-5 w-5 text-pink-500" />
                <span className="font-semibold text-gray-800">Lembrancinhas personalizadas para:</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm">Aniversários</span>
                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">Casamentos</span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Chá de bebê</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Batizados</span>
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">Eventos corporativos</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-6 py-3">
                <Link to="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar ao início
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-pink-300 text-pink-700 hover:bg-pink-50 font-bold px-6 py-3">
                <Link to="/produtos">
                  Ver produtos disponíveis
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ALuzInda;
