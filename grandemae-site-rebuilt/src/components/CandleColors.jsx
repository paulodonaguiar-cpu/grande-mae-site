import React from 'react';

const CandleColors = () => {
  const colors = [
    { name: 'Branco', meaning: 'Paz, purificação, harmonia', hex: '#FFFFFF' },
    { name: 'Amarelo', meaning: 'Alegria, prosperidade, sabedoria', hex: '#FFD700' },
    { name: 'Vermelho', meaning: 'Paixão, força, coragem', hex: '#DC143C' },
    { name: 'Azul', meaning: 'Tranquilidade, saúde, proteção', hex: '#4169E1' },
    { name: 'Verde', meaning: 'Esperança, cura, crescimento', hex: '#228B22' },
    { name: 'Roxo', meaning: 'Espiritualidade, transmutação, intuição', hex: '#8B008B' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Cores de velas e seus significados
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {colors.map((color) => (
            <div key={color.name} className="text-center p-4 border rounded-lg shadow-sm">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full border-2 border-gray-300" style={{ backgroundColor: color.hex }}></div>
              <h3 className="text-lg font-semibold text-gray-800">{color.name}</h3>
              <p className="text-sm text-gray-700 mt-1">{color.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CandleColors;
