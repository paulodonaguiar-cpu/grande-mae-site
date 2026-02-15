import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Construction, ArrowLeft, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';

const VelasOrixas = () => {
  // Página em construção - conteúdo original comentado para uso futuro
  /*
  const orixas = [
    { nome: "Oxalá", cor: "Branco", significado: "Paz, pureza e criação." },
    { nome: "Iemanjá", cor: "Azul claro", significado: "Maternidade, proteção e equilíbrio emocional." },
    { nome: "Ogum", cor: "Azul escuro ou vermelho", significado: "Caminhos abertos, coragem e vitória." },
    { nome: "Oxum", cor: "Amarelo ou dourado", significado: "Amor, prosperidade e doçura." },
    { nome: "Xangô", cor: "Marrom ou vermelho e branco", significado: "Justiça, equilíbrio e força." },
    { nome: "Iansã", cor: "Amarelo ou vermelho", significado: "Transformação, ventos e paixão." },
    { nome: "Oxóssi", cor: "Verde", significado: "Fartura, conhecimento e cura." },
    { nome: "Obaluaê/Omolu", cor: "Preto e branco ou palha", significado: "Cura, transmutação e terra." }
  ];
  */

  return (
    <>
      <Helmet>
        <title>Grande Mãe - Velas e Orixás</title>
        <meta name="description" content="Em breve: guia completo sobre as cores das velas e sua relação com os Orixás. Prepare seus rituais com conhecimento e tradição." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - Velas e Orixás" />
        <meta property="og:description" content="Em breve: guia completo sobre as cores das velas e sua relação com os Orixás. Prepare seus rituais com conhecimento e tradição." />
        <meta property="og:url" content="https://grandemae.com.br/velas-orixas" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - Velas e Orixás" />
        <meta name="twitter:description" content="Em breve: guia completo sobre as cores das velas e sua relação com os Orixás. Prepare seus rituais com conhecimento e tradição." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      <div className="min-h-screen pt-32 pb-16 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-midnight-50 to-midnight-100 rounded-3xl p-12 shadow-lg border border-midnight-200">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-midnight-200 rounded-full mb-8">
              <Construction className="h-12 w-12 text-midnight-700" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-midnight-900 mb-4">
              Página em construção
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Estamos preparando um conteúdo especial sobre as cores das velas e sua relação com os Orixás. 
              Em breve você poderá acessar um guia completo para seus rituais.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-midnight-800 hover:bg-midnight-900 text-white font-bold px-6 py-3">
                <Link to="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar ao início
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-midnight-300 text-midnight-800 hover:bg-midnight-100 font-bold px-6 py-3">
                <Link to="/produtos">
                  <Flame className="h-4 w-4 mr-2" />
                  Ver produtos
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VelasOrixas;
