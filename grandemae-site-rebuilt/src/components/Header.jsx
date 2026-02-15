
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logoImg from '../assets/logograndemae.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Produtos', path: '/produtos' },
    { name: 'Sobre', path: '/sobre-nos' },
    { name: 'Como comprar', path: '/como-comprar' },
    { name: 'Velas & orixás', path: '/velas-orixas' },
    { name: 'Aluzinda', path: '/aluzinda' },
    { name: 'Depoimentos', path: '/depoimentos' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Blog', path: '/blog/acender-vela-5-verdades' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo/Nome da Marca */}
          <Link to="/" className="flex items-center">
            <img src={logoImg} alt="Grande Mãe" className="h-16" />
          </Link>

          {/* Navegação Desktop */}
          <nav className="hidden md:flex space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-gray-700 hover:text-midnight-900 transition-colors font-medium min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Botão de Menu Mobile */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block text-gray-700 hover:text-midnight-900 transition-colors font-medium py-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

