import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Flame, Clock, ArrowLeft, Share2, Heart } from 'lucide-react';

const BlogArtigo1 = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá! Gostaria de conhecer as velas da Grande Mãe.');
    window.open(`https://wa.me/5511920320766?text=${message}`, '_blank');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Acender vela é coisa de macumbeiro? 5 verdades que ninguém te contou',
        text: 'Descubra por que acender vela não é "coisa de macumbeiro" e como essa prática espiritual é universal.',
        url: window.location.href,
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Grande Mãe - Acender vela é coisa de macumbeiro?</title>
        <meta name="description" content="Descubra por que acender vela não é 'coisa de macumbeiro' e como essa prática espiritual é universal. Veja 5 verdades sobre o uso das velas." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - Acender vela é coisa de macumbeiro?" />
        <meta property="og:description" content="Descubra por que acender vela não é 'coisa de macumbeiro' e como essa prática espiritual é universal. Veja 5 verdades sobre o uso das velas." />
        <meta property="og:url" content="https://grandemae.com.br/blog/acender-vela-macumbeiro" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - Acender vela é coisa de macumbeiro?" />
        <meta name="twitter:description" content="Descubra por que acender vela não é 'coisa de macumbeiro' e como essa prática espiritual é universal. Veja 5 verdades sobre o uso das velas." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      <div className="min-h-screen pt-32 pb-16">
        {/* Hero do Artigo */}
        <section className="bg-[#ADD8E6] text-white py-16 mb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/" className="inline-flex items-center gap-2 text-midnight-300 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Voltar para Home
            </Link>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-white/20 text-white text-sm px-3 py-1 rounded-full">Espiritualidade</span>
              <span className="bg-white/20 text-white text-sm px-3 py-1 rounded-full">Velas</span>
              <span className="bg-white/20 text-white text-sm px-3 py-1 rounded-full">Ancestralidade</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Acender vela é coisa de macumbeiro? 5 verdades que ninguém te contou
            </h1>
            
            <p className="text-xl text-midnight-200 mb-8">
              Desconstruindo preconceitos sobre o uso espiritual das velas
            </p>
            
            <div className="flex items-center gap-6 text-midnight-300">
              <span className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                8 min de leitura
              </span>
              <button onClick={handleShare} className="flex items-center gap-2 hover:text-white transition-colors">
                <Share2 className="h-5 w-5" />
                Compartilhar
              </button>
            </div>
          </div>
        </section>

        {/* Conteúdo do Artigo */}
        <article className="article-contrast max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Introdução */}
            <section className="mb-12">
              <p className="text-2xl text-gray-700 font-medium italic border-l-4 border-midnight-500 pl-6 mb-8">
                "Não sou macumbeiro pra acender vela."
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Se você já disse isso — ou pelo menos pensou — respira fundo, porque este artigo vai te contar algumas verdades que podem mudar completamente sua perspectiva sobre acender velas.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                O preconceito em torno do uso de velas na espiritualidade é antigo e profundamente enraizado em nossa sociedade. Muitas pessoas associam automaticamente velas acesas a religiões de matriz africana, como se essa fosse uma prática exclusiva ou "proibida" para quem não pertence a essas tradições.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                Mas a realidade é bem diferente — e muito mais rica — do que esse pensamento limitante sugere. Neste artigo, vamos explorar <strong>cinco verdades fundamentais</strong> sobre acender velas que vão te mostrar que essa prática transcende religiões, culturas e rótulos.
              </p>
            </section>

            {/* Verdade 1 */}
            <section className="mb-12 bg-gradient-to-r from-orange-50 to-yellow-50 p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">1</div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 m-0">Vela acesa é oração viva</h2>
              </div>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                A primeira verdade que precisamos reconhecer é simples, mas poderosa: <strong>uma vela acesa é uma forma de oração</strong>.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                E não estamos falando apenas de um tipo específico de oração ou de uma religião em particular. Estamos falando de um gesto universal de fé que atravessa culturas, continentes e épocas.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">A universalidade da vela como oração</h3>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <Flame className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700"><strong>Católicos</strong> acendem velas para santos nas igrejas</span>
                </li>
                <li className="flex items-start gap-3">
                  <Flame className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700"><strong>Evangélicos</strong> usam velas em cultos e momentos de adoração</span>
                </li>
                <li className="flex items-start gap-3">
                  <Flame className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700"><strong>Budistas</strong> acendem velas e incenso durante meditações</span>
                </li>
                <li className="flex items-start gap-3">
                  <Flame className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700"><strong>Judeus</strong> acendem velas no Shabat</span>
                </li>
                <li className="flex items-start gap-3">
                  <Flame className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700"><strong>Espíritas</strong> utilizam velas em sessões e passes</span>
                </li>
              </ul>

              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                A chama de uma vela é movimento, é vida, é transformação contínua. Quando você acende uma vela com uma intenção — seja para agradecer, pedir, lembrar ou simplesmente se conectar — você está materializando sua fé em forma de luz.
              </p>

              <div className="bg-white p-6 rounded-xl border-l-4 border-orange-500">
                <p className="text-midnight-800 font-medium m-0">
                  💡 <strong>Não importa para quem ou para o quê você está orando.</strong> O que importa é que você está orando — do seu jeito, na sua linguagem espiritual.
                </p>
              </div>
            </section>

            {/* Verdade 2 */}
            <section className="mb-12 bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">2</div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 m-0">Ancestralidade não tem religião</h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                A segunda verdade pode soar óbvia, mas é frequentemente esquecida: <strong>honrar ancestrais não pertence a uma religião específica</strong>.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Acender uma vela para lembrar de quem já partiu é um gesto profundamente humano, que existe muito antes de qualquer religião organizada existir.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">A memória como ritual universal</h3>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Sua avó acendia vela para os que já se foram? Sua mãe acende vela no Dia de Finados? Você mesmo já acendeu uma vela pensando em alguém que você perdeu?
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Isso não é "macumba". Isso é <strong>memória viva</strong>. É <strong>amor que continua</strong>. É <strong>respeito aos que vieram antes de você</strong>.
              </p>

              <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500">
                <p className="text-midnight-800 font-medium m-0">
                  💙 Acender uma vela para um avô que se foi, para uma amiga que você perdeu, para um filho que não chegou a nascer — isso não tem rótulo religioso. <strong>Tem humanidade. Tem saudade. Tem amor.</strong>
                </p>
              </div>
            </section>

            {/* Verdade 3 */}
            <section className="mb-12 bg-gradient-to-r from-red-50 to-orange-50 p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">3</div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 m-0">Fogo sempre foi ritual</h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                A terceira verdade nos leva ainda mais longe no tempo: <strong>o fogo é o ritual humano mais antigo que existe</strong>.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Antes de existir religião, antes de existir templos, antes de existir qualquer estrutura espiritual organizada, já existia o fogo. E o fogo sempre foi sagrado.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">O fogo primordial</h3>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Pense nos primeiros humanos reunidos ao redor de uma fogueira. Aquele fogo não era apenas fonte de calor ou luz — era <strong>proteção, era comunhão, era o centro da tribo</strong>.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                As histórias eram contadas ao redor do fogo. Os mortos eram homenageados com fogo. Os deuses eram invocados através do fogo.
              </p>

              <div className="bg-white p-6 rounded-xl border-l-4 border-red-500">
                <p className="text-midnight-800 font-medium m-0">
                  🔥 <strong>A vela é apenas a versão moderna e domesticada do fogo primordial.</strong> Mas a essência é a mesma: transformação, luz nas trevas, conexão com algo maior. Isso não é exclusivo de nenhuma religião porque veio ANTES de qualquer religião.
                </p>
              </div>
            </section>

            {/* Verdade 4 */}
            <section className="mb-12 bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">4</div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 m-0">Intenção é tudo</h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                A quarta verdade talvez seja a mais importante de todas: <strong>o que define um ritual não é a forma, mas a intenção</strong>.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Muitas pessoas têm medo de "fazer errado", de "ofender" alguma entidade, de "entrar em território proibido" ao acender uma vela. Mas a verdade é que você não precisa de curso, de iniciação ou de permissão para ter intenção sincera.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">O que é um ritual?</h3>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Um ritual não precisa ser complexo. Um ritual não precisa seguir regras rígidas. Um ritual não precisa de objetos específicos ou palavras mágicas.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                <strong>Um ritual é simplesmente um momento em que você para, respira, e se conecta conscientemente com algo que importa para você.</strong>
              </p>

              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Quando você acende uma vela no aniversário de alguém que você ama, durante um banho relaxante depois de um dia difícil, em uma noite de gratidão pelo que você conquistou, ou para pedir força em um momento de desafio... você está fazendo um ritual.
              </p>

              <div className="bg-white p-6 rounded-xl border-l-4 border-purple-500">
                <p className="text-midnight-800 font-medium m-0">
                  ✨ Se você acende uma vela com fé, com amor, com respeito, com gratidão — é isso que você está colocando no mundo. É isso que você está atraindo. <strong>Sua intenção clara é sua maior proteção.</strong>
                </p>
              </div>
            </section>

            {/* Verdade 5 */}
            <section className="mb-12 bg-gradient-to-r from-midnight-50 to-blue-50 p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-midnight-800 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">5</div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 m-0">Acender vela te define por fé, não por religião</h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                E chegamos à quinta e última verdade, que sintetiza todas as anteriores: <strong>acender vela não te coloca em uma caixinha religiosa. Te define por algo muito maior: fé</strong>.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">Fé além dos rótulos</h3>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Não importa se você acende vela na igreja, no terreiro, em casa ou no quintal. Se é para Jesus, para Iemanjá, para seus ancestrais ou para o universo.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                <strong>O que importa não é o nome que você dá. É a verdade do seu coração.</strong>
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">A armadilha do preconceito</h3>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Chamar o ato de acender vela de "coisa de macumbeiro" é:
              </p>
              
              <ol className="space-y-3 mb-6 list-decimal list-inside">
                <li className="text-gray-600"><strong>Preconceituoso</strong> — desrespeita as religiões de matriz africana ao usar o termo "macumbeiro" de forma pejorativa</li>
                <li className="text-gray-600"><strong>Limitante</strong> — ignora que dezenas de outras tradições também usam velas</li>
                <li className="text-gray-600"><strong>Desonesto</strong> — nega a própria experiência de quem acende vela mas não quer admitir que isso também é espiritualidade</li>
              </ol>

              <div className="bg-midnight-800 p-6 rounded-xl text-white">
                <p className="font-medium m-0">
                  🙏 <strong>A mensagem mais importante deste artigo é esta: sua fé não precisa de permissão.</strong> Você pode simplesmente reconhecer que acender uma vela é um gesto humano, universal, sagrado — e que é SEU por direito.
                </p>
              </div>
            </section>

            {/* Conclusão */}
            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Conclusão: libertando-se do preconceito</h2>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Depois de explorarmos essas cinco verdades, fica claro que o problema nunca foi acender velas. O problema sempre foi o preconceito — tanto o preconceito externo (contra religiões de matriz africana) quanto o preconceito interno (contra nossa própria espiritualidade).
              </p>

              <div className="bg-gray-100 p-6 rounded-xl mb-6">
                <p className="text-lg text-gray-700 font-medium mb-4">Quando você entende que:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> Vela é oração em todas as tradições
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> Honrar ancestrais é humano, não religioso
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> Fogo sempre foi sagrado
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> Sua intenção define seu ritual
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> Fé não cabe em rótulos
                  </li>
                </ul>
                <p className="text-lg text-gray-700 font-medium mt-4">...você se liberta.</p>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">A Grande Mãe e o respeito às tradições</h3>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Na Grande Mãe, honramos todas as formas de espiritualidade. Nosso nome vem das grandes Yabás cultuadas nas religiões de matriz africana — e carregamos esse nome com profundo respeito e reverência.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Mas também reconhecemos que velas transcendem qualquer tradição específica. Elas são ferramentas de conexão universal.
              </p>
              
              <p className="text-xl text-midnight-800 font-bold leading-relaxed">
                Por isso, convidamos você a acender velas da forma que fizer sentido para VOCÊ. Sem medo. Sem preconceito. Só fé.
              </p>
            </section>

          </div>

          {/* CTA Final */}
          <section className="bg-gradient-to-r from-midnight-800 to-midnight-900 rounded-2xl p-8 md:p-12 text-center text-white mt-12">
            <Flame className="h-12 w-12 text-orange-400 mx-auto mb-4" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Acenda sua vela. Respire fundo. E confie.
            </h3>
            <p className="text-midnight-200 mb-8 text-lg max-w-2xl mx-auto">
              Sua fé não precisa de permissão. Explore nossa loja e encontre velas de qualidade para seus rituais pessoais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-white text-midnight-900 hover:bg-midnight-100 text-lg font-bold px-8 py-4"
                onClick={handleWhatsApp}
              >
                💬 Fale Conosco no WhatsApp
              </Button>
              <Button 
                asChild
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-midnight-900 text-lg font-bold px-8 py-4"
              >
                <Link to="/produtos">Ver Produtos</Link>
              </Button>
            </div>
          </section>

          {/* Autor */}
          <div className="mt-12 p-6 bg-gray-50 rounded-2xl">
            <p className="text-gray-600 text-center">
              <strong>Sobre a Grande Mãe:</strong> A Grande Mãe é uma loja especializada em velas artesanais de qualidade, criada para honrar todas as formas de espiritualidade. Oferecemos velas palito e velas de 7 dias, produzidas com respeito e intenção.
            </p>
          </div>
        </article>
      </div>
    </>
  );
};

export default BlogArtigo1;
