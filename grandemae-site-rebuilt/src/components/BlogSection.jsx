import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Flame, Clock, ArrowRight } from 'lucide-react';

const BlogSection = () => {
  const artigoDestaque = {
    id: 1,
    title: 'Acender vela é coisa de macumbeiro? 5 verdades que ninguém te contou',
    excerpt: 'Descubra por que acender vela não é "coisa de macumbeiro" e como essa prática espiritual é universal. Entenda as 5 verdades que desmistificam esse preconceito.',
    image: null,
    link: '/blog/acender-vela-5-verdades',
    readTime: '8 min de leitura',
    tags: ['Espiritualidade', 'Velas', 'Ancestralidade']
  };

  const blogPosts = [
    {
      id: 2,
      title: 'Tenho medo de acender vela e ver espírito: entenda esse medo',
      excerpt: 'Descubra por que o medo de acender vela e ver espíritos é comum, o que realmente acontece quando você acende uma vela, e como sua intenção te protege.',
      image: null,
      link: '/blog/medo-acender-vela-ver-espirito',
      readTime: '15 min',
      tags: ['Proteção', 'Espiritualidade']
    },
    {
      id: 3,
      title: 'Cores e seus significados na espiritualidade',
      excerpt: 'Explore o simbolismo das cores das velas e como elas podem influenciar suas intenções e rituais.',
      image: null,
      link: '/blog/cores-e-seus-significados',
      readTime: '6 min',
      tags: ['Cores', 'Rituais']
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Blog da Grande Mãe
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Fique por dentro de temas relevantes sobre espiritualidade, rituais e bem-estar.
          </p>
        </div>

        {/* Artigo em Destaque */}
        <div className="mb-12">
          <Link to={artigoDestaque.link} className="block group">
            <div className="bg-gradient-to-br from-midnight-800 to-midnight-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="p-8 md:p-12">
                <div className="flex flex-wrap gap-2 mb-4">
                  {artigoDestaque.tags.map((tag, idx) => (
                    <span key={idx} className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                  <span className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                    ✨ Destaque
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-orange-300 transition-colors">
                  {artigoDestaque.title}
                </h3>
                <p className="text-midnight-200 text-lg mb-6 max-w-3xl">
                  {artigoDestaque.excerpt}
                </p>
                <div className="flex items-center gap-6">
                  <span className="flex items-center gap-2 text-midnight-300 min-w-[44px] min-h-[44px]" aria-label="Tempo de leitura">
                    <Clock className="h-4 w-4" />
                    {artigoDestaque.readTime}
                  </span>
                  <span className="flex items-center gap-2 text-orange-400 font-semibold group-hover:gap-4 transition-all min-w-[44px] min-h-[44px]" aria-label="Ler artigo completo">
                    Ler artigo completo
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Outros Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.id} className="group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-midnight-100 p-3 rounded-lg">
                    <Flame className="h-6 w-6 text-midnight-700" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded min-w-[44px] min-h-[44px]" aria-label={`Tag: ${tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-midnight-700 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-700 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </span>
                  <Button asChild variant="link" className="p-0 text-midnight-700">
                    <Link to={post.link}>Leia Mais →</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
