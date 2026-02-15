import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import logoFooterImg from '../assets/logograndemaefooter.png';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Coluna 1: Logo e Descrição */}
          <div>
            <img src={logoFooterImg} alt="Grande Mãe" className="h-20 mb-4" />
            <p className="text-gray-200 text-sm">
              Nunca foi sorte, sempre foi Orixá. Mantenha sua espiritulidade em alta - com preço acessível e qualidade garantida.
            </p>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Links rápidos</h2>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-200 hover:text-white transition-colors min-w-[44px] min-h-[44px] flex items-center" aria-label="Ir para Home">Home</Link></li>
              <li><Link to="/produtos" className="text-gray-200 hover:text-white transition-colors min-w-[44px] min-h-[44px] flex items-center" aria-label="Ir para Produtos">Produtos</Link></li>
              <li><Link to="/sobre-nos" className="text-gray-200 hover:text-white transition-colors min-w-[44px] min-h-[44px] flex items-center" aria-label="Ir para Sobre nós">Sobre nós</Link></li>
              <li><Link to="/aluzinda" className="text-gray-200 hover:text-white transition-colors min-w-[44px] min-h-[44px] flex items-center" aria-label="Ir para Aluzinda">Aluzinda</Link></li>
            </ul>
          </div>

          {/* Coluna 3: Contato */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Contato</h2>
            <ul className="space-y-2">
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-midnight-400" />
                <span className="text-gray-200">(11) 92032-0766</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-midnight-400" />
                <span className="text-gray-200">contato@grandemae.com.br</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-1 text-midnight-400 flex-shrink-0" />
                <span className="text-gray-200">São Paulo, SP</span>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Redes Sociais */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Siga-nos</h2>
            <div className="flex space-x-4">
              <a href="https://instagram.com/grandemae_ar" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition-colors" aria-label="Instagram da Grande Mãe">
                <Instagram className="h-6 w-6" />
              </a>
              {/* Adicionar mais ícones de redes sociais conforme necessário */}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-700 text-center">
          <p className="text-sm text-gray-300">
            &copy; {new Date().getFullYear()} Grande Mãe Armazém Religioso. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
