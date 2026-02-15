import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Flame, Shield, Heart, Eye, Lightbulb, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BlogArtigo2 = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá! Vi o artigo sobre medo de acender vela e gostaria de conhecer as velas da Grande Mãe.');
    window.open(`https://wa.me/5511920320766?text=${message}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Grande Mãe - Tenho medo de acender vela e ver espírito</title>
        <meta name="description" content="Entenda o medo de acender vela e ver espírito. Saiba por que você está seguro e como as velas podem ser usadas com proteção e confiança." />
        {/* Open Graph */}
        <meta property="og:title" content="Grande Mãe - Tenho medo de acender vela e ver espírito" />
        <meta property="og:description" content="Entenda o medo de acender vela e ver espírito. Saiba por que você está seguro e como as velas podem ser usadas com proteção e confiança." />
        <meta property="og:url" content="https://grandemae.com.br/blog/medo-acender-vela-ver-espirito" />
        <meta property="og:image" content="https://grandemae.com.br/assets/logograndemae.png" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grande Mãe - Tenho medo de acender vela e ver espírito" />
        <meta name="twitter:description" content="Entenda o medo de acender vela e ver espírito. Saiba por que você está seguro e como as velas podem ser usadas com proteção e confiança." />
        <meta name="twitter:image" content="https://grandemae.com.br/assets/logograndemae.png" />
      </Helmet>
      <div className="min-h-screen pt-32 pb-16">
        {/* Hero do Artigo */}
        <section className="bg-[#ADD8E6] text-white py-16 mb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              to="/" 
              className="inline-flex items-center text-midnight-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar ao início
            </Link>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                Espiritualidade
              </span>
              <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                Proteção
              </span>
              <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                Guia Completo
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Tenho medo de acender vela e ver espírito: entenda esse medo e por que você está seguro
            </h1>
            
            <p className="text-xl text-midnight-200 mb-8">
              Acolhendo o medo e desvendando a verdade sobre velas e espiritualidade
            </p>
            
            <div className="flex items-center gap-6 text-midnight-300">
              <div className="flex items-center gap-2 min-w-[44px] min-h-[44px]" aria-label="Data do artigo">
                <Calendar className="h-4 w-4" />
                <span>21 de Janeiro, 2026</span>
              </div>
              <div className="flex items-center gap-2 min-w-[44px] min-h-[44px]" aria-label="Tempo de leitura">
                <Clock className="h-4 w-4" />
                <span>15 min de leitura</span>
              </div>
            </div>
          </div>
        </section>

        {/* Conteúdo do Artigo */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Introdução */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              "Tenho medo de acender vela e ver espírito."
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Se você já pensou isso — ou até disse em voz alta — saiba que você não está sozinho. Esse é um dos medos mais comuns relacionados à espiritualidade, e afeta pessoas de todas as idades, religiões e backgrounds.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Mas de onde vem esse medo? Será que ele é justificado? E mais importante: existe alguma verdade nisso, ou é apenas fruto de crenças limitantes e histórias assustadoras que ouvimos ao longo da vida?
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Neste artigo, vamos explorar esse medo de forma honesta, respeitosa e esclarecedora. Não vamos minimizar seus sentimentos nem alimentar paranoia. Vamos simplesmente olhar para a verdade — e você vai descobrir que pode acender velas com muito mais tranquilidade do que imagina.
            </p>
            <p className="text-gray-700 font-medium italic">
              Respira fundo. Vamos conversar sobre isso.
            </p>
          </div>

          {/* Seção 1 - Medo Real */}
          <section className="mb-12 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-purple-100 p-3 rounded-full">
                <Heart className="h-6 w-6 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Esse medo é real — e válido</h2>
            </div>
            
            <p className="text-gray-700 mb-6">
              Antes de qualquer coisa, é importante validar o que você está sentindo: <strong>seu medo é real, e merece ser acolhido</strong>.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">De onde vem esse medo?</h3>
            <p className="text-gray-700 mb-4">O medo de acender vela e "ver espírito" geralmente vem de algumas fontes:</p>
            
            <ol className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                <span className="text-gray-700"><strong>Histórias de terror</strong> — filmes, séries, livros que retratam velas como "portais" para o sobrenatural</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                <span className="text-gray-700"><strong>Crenças culturais</strong> — a ideia de que acender vela "chama" espíritos ou entidades</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                <span className="text-gray-700"><strong>Experiências de terceiros</strong> — histórias que você ouviu de pessoas que alegam ter visto ou sentido "algo"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                <span className="text-gray-700"><strong>Medo do desconhecido</strong> — simplesmente não saber o que acontece no plano espiritual gera ansiedade</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">5</span>
                <span className="text-gray-700"><strong>Ensinamentos religiosos</strong> — algumas vertentes religiosas criam medo do "mundo espiritual" como forma de controle</span>
              </li>
            </ol>
            
            <div className="bg-white/70 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Validando sem alimentar</h3>
              <p className="text-gray-700 mb-4">
                É fundamental entender: <strong>ter medo não significa que você está errado ou que há algo de errado com você</strong>.
              </p>
              <p className="text-gray-700 mb-4">
                O medo é uma resposta natural do ser humano ao que não compreende. E o mundo espiritual, por definição, escapa à nossa compreensão racional completa.
              </p>
              <p className="text-gray-700">
                Mas existe uma diferença gigantesca entre <strong>respeitar o desconhecido</strong> (saudável) e <strong>viver em terror do desconhecido</strong> (paralisante).
              </p>
            </div>
          </section>

          {/* Seção 2 - Eles já estão aí */}
          <section className="mb-12 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6 min-w-[44px] min-h-[44px]" aria-label="Seção vela ou não">
              <div className="bg-blue-100 p-3 rounded-full">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Vela ou não, eles já estão aí</h2>
            </div>
            
            <p className="text-gray-700 mb-6">
              Agora vem a primeira verdade que pode parecer assustadora, mas na verdade é libertadora: <strong>vela acesa ou apagada, o mundo espiritual já está presente</strong>.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">A ilusão da separação</h3>
            <p className="text-gray-700 mb-4">
              Muitas pessoas acreditam que acender uma vela "abre um portal" ou "chama" espíritos que não estavam ali antes. Mas essa é uma compreensão equivocada de como a espiritualidade funciona.
            </p>
            <p className="text-gray-700 mb-6">
              A verdade é que não existe uma separação rígida entre o mundo físico e o mundo espiritual. Eles coexistem. Sempre coexistiram.
            </p>
            
            <div className="bg-blue-100/50 rounded-xl p-6 mb-6">
              <p className="text-gray-800 text-lg font-medium">
                Seus ancestrais, seus guias espirituais, a energia dos que já partiram — tudo isso já está presente em sua vida, com vela ou sem vela.
              </p>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Então por que acender vela?</h3>
            <p className="text-gray-700 mb-4">
              Se os espíritos já estão aí, qual a função da vela?
            </p>
            <p className="text-gray-700 mb-4">
              A vela não "chama" ninguém. <strong>A vela ilumina o que já existe.</strong>
            </p>
            <p className="text-gray-700">
              É como acender a luz de um quarto que estava escuro. A luz não cria os móveis — ela apenas permite que você os veja. Da mesma forma, acender uma vela com intenção não cria presenças espirituais — ela apenas cria um momento de conexão consciente com o que sempre esteve ali.
            </p>
          </section>

          {/* Seção 3 - Luz atrai luz */}
          <section className="mb-12 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-amber-100 p-3 rounded-full">
                <Lightbulb className="h-6 w-6 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Luz atrai luz — não o que você teme</h2>
            </div>
            
            <p className="text-gray-700 mb-6">
              A segunda verdade é profundamente reconfortante: <strong>luz atrai luz, sempre</strong>.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">O princípio energético básico</h3>
            <p className="text-gray-700 mb-4">
              Existe um princípio fundamental em todas as tradições espirituais do mundo: energia semelhante atrai energia semelhante.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-800 font-medium mb-2">Se você acende com:</p>
                <p className="text-red-700">Medo, raiva, intenções negativas → você pode atrair energias baixas</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-green-800 font-medium mb-2">Se você acende com:</p>
                <p className="text-green-700">Fé, amor, gratidão, paz → você atrai energias elevadas</p>
              </div>
            </div>
            
            <div className="bg-amber-100/50 rounded-xl p-6 mb-6">
              <p className="text-gray-800">
                <strong>Mas aqui está o detalhe crucial:</strong> a própria luz da vela já é uma energia elevada. O fogo é transformador, purificador, sagrado.
              </p>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Por que você não precisa ter medo</h3>
            <p className="text-gray-700 mb-4">
              Pensa comigo: você tem medo quando o sol nasce? Não, certo? Porque luz é proteção natural. Luz afasta sombras. Luz clareia. Luz transforma.
            </p>
            <p className="text-gray-700 mb-4">
              <strong>A vela funciona da mesma forma.</strong>
            </p>
            <p className="text-gray-700 mb-4">
              Quando você acende uma vela com uma intenção sincera — seja para orar, agradecer, pedir proteção, ou simplesmente meditar — você está criando um campo de luz. E luz repele o que é denso, pesado, negativo.
            </p>
            <p className="text-gray-700">
              Espíritos de luz respeitam sua intenção. Espíritos elevados não vêm te assustar — vêm te acompanhar, te proteger, te guiar. E espíritos baixos? <strong>Luz os afasta. Simples assim.</strong>
            </p>
          </section>

          {/* Seção 4 - Intenção como proteção */}
          <section className="mb-12 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6 min-w-[44px] min-h-[44px]" aria-label="Seção proteção">
              <div className="bg-green-100 p-3 rounded-full">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Sua intenção é sua maior proteção</h2>
            </div>
            
            <p className="text-gray-700 mb-6">
              A terceira verdade talvez seja a mais importante deste artigo: <strong>sua intenção clara é sua proteção mais poderosa</strong>.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">O poder da intenção</h3>
            <p className="text-gray-700 mb-4">
              Muitas pessoas acham que precisam de "conhecimentos secretos", de "palavras mágicas", de "rituais complexos" para se proteger espiritualmente.
            </p>
            <p className="text-gray-700 mb-6">
              Mas a verdade é muito mais simples — e muito mais acessível:
            </p>
            
            <div className="bg-green-100/50 rounded-xl p-6 mb-6">
              <p className="text-gray-800 text-lg font-medium">
                Se você acende uma vela e diz (mesmo que só no pensamento): "Essa luz é para minha proteção, para o meu bem, para quem me ama" — pronto. Você já se protegeu.
              </p>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Como funciona na prática</h3>
            <p className="text-gray-600 mb-4">Quando você acende uma vela, você pode simplesmente pensar ou dizer em voz baixa:</p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-3 min-w-[44px] min-h-[44px]" aria-label="Proteção: Que essa luz me proteja e ilumine meu caminho">
                <Flame className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">"Que essa luz me proteja e ilumine meu caminho"</span>
              </li>
              <li className="flex items-center gap-3 min-w-[44px] min-h-[44px]" aria-label="Proteção: Que apenas o que é bom e elevado se aproxime">
                <Flame className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">"Que apenas o que é bom e elevado se aproxime"</span>
              </li>
              <li className="flex items-center gap-3 min-w-[44px] min-h-[44px]" aria-label="Proteção: Que essa chama traga paz para mim e para os que amo">
                <Flame className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">"Que essa chama traga paz para mim e para os que amo"</span>
              </li>
              <li className="flex items-center gap-3">
                <Flame className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">"Agradeço pela proteção dos meus ancestrais e guias de luz"</span>
              </li>
            </ul>
            
            <p className="text-gray-700 font-medium">
              Não precisa decorar frases. Não precisa ser eloquente. <strong>Precisa ser verdadeiro.</strong>
            </p>
          </section>

          {/* Seção 5 - O desconhecido */}
          <section className="mb-12 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-100 p-3 rounded-full">
                <CheckCircle className="h-6 w-6 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">O desconhecido assusta, mas você está seguro</h2>
            </div>
            
            <p className="text-gray-700 mb-6">
              A quarta verdade aborda diretamente a raiz do medo: <strong>o que realmente assusta não é o espírito — é o desconhecido</strong>.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Medo do que não controlamos</h3>
            <p className="text-gray-700 mb-4">
              Nós, seres humanos, gostamos de controle. Gostamos de entender, de prever, de ter certeza.
            </p>
            <p className="text-gray-700 mb-4">
              E o mundo espiritual, por natureza, escapa do nosso controle racional. A gente não vê. Não toca. Não pode "provar" cientificamente.
            </p>
            <p className="text-gray-700 mb-6">
              Isso gera ansiedade. E a ansiedade se manifesta como medo. <strong>Mas veja: você não precisa controlar tudo para estar seguro.</strong>
            </p>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">A diferença entre estar desprotegido e não entender</h3>
            <p className="text-gray-700 mb-4">
              Muitas pessoas confundem "não entender" com "estar em perigo". Mas pense em quantas coisas você não entende completamente, mas que funcionam perfeitamente na sua vida:
            </p>
            
            <ul className="space-y-2 mb-6 text-gray-700">
              <li>• Você não entende como o WiFi funciona, mas usa todo dia</li>
              <li>• Você não entende completamente como seu coração bate, mas confia nele</li>
              <li>• Você não entende todos os processos do universo, mas acorda todo dia confiando que o sol vai nascer</li>
            </ul>
            
            <div className="bg-indigo-100/50 rounded-xl p-6">
              <p className="text-gray-800 font-medium">
                Da mesma forma, você não precisa entender TUDO sobre espiritualidade para estar seguro ao acender uma vela.
              </p>
            </div>
          </section>

          {/* Guia Prático */}
          <section className="mb-12 bg-gradient-to-r from-midnight-50 to-midnight-100 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-midnight-200 p-3 rounded-full">
                <Flame className="h-6 w-6 text-midnight-700" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Como acender vela com confiança</h2>
            </div>
            
            <p className="text-gray-700 mb-8">
              Depois de entender essas verdades, aqui está um guia simples e acolhedor:
            </p>
            
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-midnight-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">1</span>
                  <h3 className="text-lg font-bold text-gray-900">Prepare o ambiente</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Um lugar tranquilo, superfície segura (longe de cortinas, papéis), um momento em que você não será interrompido.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-midnight-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">2</span>
                  <h3 className="text-lg font-bold text-gray-900">Respire e se centre</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Antes de acender, respire fundo três vezes. Sinta seu corpo. Sinta que você está presente, aqui e agora.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-midnight-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">3</span>
                  <h3 className="text-lg font-bold text-gray-900">Defina sua intenção</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Pense ou diga em voz baixa para que você está acendendo essa vela: Gratidão? Pedido de proteção? Memória de alguém? Meditação? Não tem resposta errada.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-midnight-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">4</span>
                  <h3 className="text-lg font-bold text-gray-900">Acenda com calma</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Acenda a vela. Observe a chama por alguns segundos. Veja como ela dança, como ela ilumina. Lembre-se: <strong>essa luz é sua aliada, não sua inimiga.</strong>
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-midnight-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">5</span>
                  <h3 className="text-lg font-bold text-gray-900">Confie</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Se vier medo, reconheça ele. "Estou sentindo medo, e tudo bem." Mas depois, gentilmente, volte para sua intenção. Para a luz. Para a confiança. <strong>Você está seguro. Você sempre esteve.</strong>
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-midnight-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">6</span>
                  <h3 className="text-lg font-bold text-gray-900">Agradeça</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Quando for apagar a vela (ou deixá-la queimar até o fim, se for seguro), agradeça. Simples assim. "Obrigado pela luz. Obrigado pela proteção. Obrigado pela paz."
                </p>
              </div>
            </div>
          </section>

          {/* E se eu ver algo? */}
          <section className="mb-12 bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">E se eu realmente sentir ou ver algo?</h2>
            
            <p className="text-gray-700 mb-6">Essa é a pergunta que muitas pessoas têm medo de fazer. Então vamos abordá-la diretamente:</p>
            
            <div className="space-y-4">
              <div className="bg-white/70 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2">Primeiro: é raro</h3>
                <p className="text-gray-700">A vasta maioria das pessoas nunca "vê" espíritos ao acender velas. Elas sentem paz, conexão, gratidão — mas não veem aparições.</p>
              </div>
              
              <div className="bg-white/70 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2">Segundo: se acontecer, não entre em pânico</h3>
                <p className="text-gray-700">Se você realmente sentir uma presença, isso NÃO significa que algo ruim está acontecendo. Na maioria dos casos, significa que você está mais sensível espiritualmente ou que alguém que te ama está se fazendo presente.</p>
              </div>
              
              <div className="bg-white/70 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2">Terceiro: confie na sua intuição</h3>
                <p className="text-gray-700">Seu corpo sabe diferenciar entre presença amorosa (sensação de paz) e presença pesada (sensação de desconforto). Se a sensação for de paz — isso é BOM. Se for ruim, simplesmente diga: "Só aceito o que vem em luz e amor."</p>
              </div>
              
              <div className="bg-white/70 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2">Quarto: você sempre pode parar</h3>
                <p className="text-gray-700">Se em qualquer momento você se sentir desconfortável, você pode simplesmente apagar a vela e parar. Não há obrigação. Você tem controle.</p>
              </div>
            </div>
          </section>

          {/* Conclusão */}
          <section className="mb-12 bg-gradient-to-r from-midnight-800 to-midnight-900 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">Conclusão: acenda com intenção, não com medo</h2>
            
            <p className="text-gray-100 mb-6">
              Depois de tudo que exploramos neste artigo, a mensagem central é clara:
            </p>
            
            <p className="text-xl font-medium text-white mb-8">
              Você pode acender velas. Você está seguro. Seu medo é compreensível, mas não precisa te paralisar.
            </p>
            
            <h3 className="text-xl font-semibold mb-4">Recapitulando as verdades:</h3>
            <ol className="space-y-2 mb-8 text-gray-200">
              <li>1. <strong className="text-white">Esse medo é real e válido</strong> — mas não precisa te controlar</li>
              <li>2. <strong className="text-white">Espíritos já estão presentes</strong> — vela só ilumina o que já existe</li>
              <li>3. <strong className="text-white">Luz atrai luz</strong> — energia elevada afasta o que é baixo</li>
              <li>4. <strong className="text-white">Sua intenção te protege</strong> — você sempre teve esse poder</li>
              <li>5. <strong className="text-white">O desconhecido assusta, mas você está seguro</strong> — confiança é aprendida</li>
            </ol>
            
            <div className="border-t border-midnight-700 pt-6">
              <p className="text-midnight-200 mb-4">
                <strong className="text-white">Próximo passo:</strong> Experimente. Escolha um momento tranquilo. Respire. Defina uma intenção simples. Acenda uma vela.
              </p>
              <p className="text-xl font-medium text-white">
                Acenda com intenção. Respire fundo. E confie no seu caminho. ✨
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Perguntas frequentes</h2>
            
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2">É perigoso acender vela sozinho em casa?</h3>
                <p className="text-gray-600">Não espiritualmente. Fisicamente, apenas tome cuidados básicos: superfície segura, longe de materiais inflamáveis, nunca deixe vela sozinha acesa se for sair.</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2">Preciso saber orações específicas?</h3>
                <p className="text-gray-600">Não. Sua intenção sincera, em suas próprias palavras (ou até em pensamento), é suficiente.</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2">E se eu for de uma religião que não usa velas?</h3>
                <p className="text-gray-600">Vela é universal. Não pertence a uma religião específica. Você pode usar do jeito que fizer sentido para você.</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2">Posso acender vela todos os dias?</h3>
                <p className="text-gray-600">Sim! Muitas pessoas fazem disso um ritual diário de conexão e gratidão.</p>
              </div>
            </div>
          </section>

          {/* CTA Final */}
          <section className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">
              Pronto para começar sua jornada com confiança?
            </h2>
            <p className="text-green-100 mb-6">
              Conheça as velas da Grande Mãe — feitas com qualidade e intenção para sua prática espiritual.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-white text-green-600 hover:bg-green-50 font-bold px-8 py-6 text-lg"
                onClick={handleWhatsApp}
              >
                💬 Falar no WhatsApp
              </Button>
              <Link to="/produtos">
                <Button 
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600 font-bold px-8 py-6 text-lg w-full"
                >
                  Ver Produtos
                </Button>
              </Link>
            </div>
          </section>

          {/* Artigos Relacionados */}
          <section className="mt-12 pt-12 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Artigos relacionados</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link 
                to="/blog/acender-vela-5-verdades" 
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm text-midnight-600 font-medium">Artigo em destaque</span>
                <h3 className="text-lg font-bold text-gray-900 mt-2">Acender vela é coisa de macumbeiro? 5 verdades que ninguém te contou</h3>
                <p className="text-gray-600 mt-2">Desconstruindo preconceitos e revelando a beleza universal das velas.</p>
              </Link>
              <Link 
                to="/velas-orixas" 
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm text-midnight-600 font-medium">Guia</span>
                <h3 className="text-lg font-bold text-gray-900 mt-2">Cores de velas e seus significados espirituais</h3>
                <p className="text-gray-600 mt-2">Entenda o significado de cada cor e como escolher a vela certa.</p>
              </Link>
            </div>
          </section>
        </article>
      </div>
    </>
  );
};

export default BlogArtigo2;
