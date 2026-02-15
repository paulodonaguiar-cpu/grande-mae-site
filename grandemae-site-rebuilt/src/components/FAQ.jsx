import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronDown, ChevronUp, MessageCircle, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import velasHeaderImg from '../assets/produtos/velas_header-BQI4bbpx.jpg';
import logograndemaeImg from '../assets/logograndemae.png';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      pergunta: "Como faço para comprar os produtos?",
      resposta: "É muito simples! Você pode entrar em contato conosco pelo WhatsApp (11) 92032-0766 ou pelo Instagram @grandemae_ar. Enviamos fotos dos produtos disponíveis e você escolhe o que deseja. O pagamento pode ser feito via PIX, cartão ou dinheiro na entrega (para São Paulo capital)."
    },
    {
      pergunta: "Vocês fazem entrega?",
      resposta: "Sim! Fazemos entregas para todo o Brasil. Para São Paulo capital, também oferecemos entrega própria. Os custos de frete são calculados de acordo com o CEP de destino e peso dos produtos."
    },
    {
      pergunta: "Quanto tempo duram as velas de 7 dias?",
      resposta: "Nossas velas de 7 dias têm 260g e queimam por aproximadamente 168 horas (7 dias x 24 horas). O tempo pode variar ligeiramente dependendo das condições ambientais como vento, temperatura e umidade."
    },
    {
      pergunta: "Posso escolher as cores das velas?",
      resposta: "Claro! Trabalhamos com uma ampla variedade de cores. Entre em contato conosco informando as cores desejadas e verificaremos a disponibilidade."
    },
    {
      pergunta: "Os produtos em concreto são resistentes?",
      resposta: "Sim, nossos produtos em concreto são de alta resistência e durabilidade. Utilizamos tamanhos diferentes de pedras e areia em sua composição, o que garante beleza e resistência. As peças lisas ou em granilite são impermeabilizadas, facilitando a limpeza para remoção de cera e também protege contra a umidade."
    },
    {
      pergunta: "Vocês fazem produtos personalizados?",
      resposta: "Sim! Podemos criar produtos personalizados de acordo com suas necessidades. Entre em contato conosco com sua ideia e faremos um orçamento personalizado. Trabalhamos com diferentes tamanhos, cores e formatos."
    },
    {
      pergunta: "Como devo cuidar dos produtos de concreto?",
      resposta: "Os produtos de concreto são fáceis de cuidar. Para limpeza, use apenas um pano macio e úmido. Evite produtos abrasivos. Para maior durabilidade, mantenha em local seco quando não estiver em uso, evite exposição direta ao sol, evite quedas ou impactos para que não cause trincas ou ranhaduras. Por se tratar de produtos artesanais, as peças podem apresentar pequenos furinhos, que é uma característica normal do concreto."
    },
    {
      pergunta: "Qual a diferença entre acabamento liso e granilite?",
      resposta: "O acabamento liso tem superfície uniforme e suave, ideal para ambientes mais minimalistas. Já no granilite após o lixamento as pedrinhas ficam a mostra, criando uma textura única e mais rústica. Ambos possuem a mesma resistência e cada um com a sua beleza."
    },
    {
      pergunta: "Vocês têm loja física?",
      resposta: "Atualmente trabalhamos apenas online e com entregas. Isso nos permite oferecer preços mais acessíveis e atender clientes de todo o Brasil. Todo atendimento é feito pelo WhatsApp e Instagram, onde você pode ver fotos dos produtos e tirar dúvidas."
    },
    {
      pergunta: "Qual o prazo de entrega?",
      resposta: "Para produtos em estoque, o prazo é de 5 dias úteis para produção + tempo de entrega (3-10 dias úteis dependendo da região). Para produtos personalizados, o prazo pode ser de 5-15 dias úteis + entrega."
    }
  ];

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá! Tenho uma dúvida sobre os produtos da Grande Mãe.");
    window.open(`https://wa.me/5511920320766?text=${message}`, '_blank');
  };

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Helmet>
        <title>Grande Mãe - FAQ - Dúvidas Frequentes</title>
        <meta name="description" content="Perguntas frequentes sobre produtos religiosos, compras, entregas e cuidados. Tire suas dúvidas sobre velas, concreto e tabacaria." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - FAQ - Dúvidas Frequentes" />
        <meta property="og:description" content="Perguntas frequentes sobre produtos religiosos, compras, entregas e cuidados. Tire suas dúvidas sobre velas, concreto e tabacaria." />
        <meta property="og:url" content="https://grandemae.com.br/faq" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - FAQ - Dúvidas Frequentes" />
        <meta name="twitter:description" content="Perguntas frequentes sobre produtos religiosos, compras, entregas e cuidados. Tire suas dúvidas sobre velas, concreto e tabacaria." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      {/* Hero Section */}
      <section 
        className="bg-[#D2691E] relative min-h-[63vh] flex items-center justify-center pt-24"
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center justify-center h-full">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Dúvidas frequentes</h1>
          <p className="text-lg md:text-2xl text-white mb-8 max-w-3xl mx-auto">
            Encontre respostas para as perguntas mais comuns sobre nossos produtos, compras e entregas
          </p>
          <Button className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 min-w-[44px] min-h-[44px] mt-4" aria-label="Falar com a Grande Mãe via WhatsApp" onClick={handleWhatsApp}>
            Falar no WhatsApp
          </Button>
        </div>
      </section>
      <div className="mb-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-50 py-12 rounded-lg">

        {/* FAQ Acordeão */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-md"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">{faq.pergunta}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  )}
                </button>
                <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <div className="px-6 pb-4">
                    <p className="text-gray-700 leading-relaxed">{faq.resposta}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA WhatsApp */}
        <div className="mt-16 bg-primary/5 rounded-2xl p-8 text-center border border-primary/10">
          <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Ainda tem dúvidas?</h2>
          <p className="text-gray-700 mb-6">
            Nossa equipe está pronta para ajudar você! Entre em contato pelo WhatsApp.
          </p>
          <Button 
            size="lg" 
            className="text-xl text-white px-8 py-3"
            onClick={handleWhatsApp}
          >
            Falar no WhatsApp
          </Button>
        </div>
      </div>
      </div>
    </>
  );
};

export default FAQ;
