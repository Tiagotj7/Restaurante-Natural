import { useState } from 'react';

const categories = ['Todos', 'Saladas', 'Bowls', 'Sucos', 'Sobremesas'];

const menuItems = [
  {
    id: 1,
    name: 'Salada Mediterranean',
    description: 'Mix de folhas, tomate cereja, pepino, azeitonas, queijo feta e molho de azeite',
    price: 'R$ 32,90',
    category: 'Saladas',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    tags: ['Vegetariano', 'Low Carb'],
  },
  {
    id: 2,
    name: 'Bowl de Quinoa',
    description: 'Quinoa, grão de bico, abacate, tomate, cenoura ralada e tahine',
    price: 'R$ 38,90',
    category: 'Bowls',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    tags: ['Vegano', 'Proteico'],
  },
  {
    id: 3,
    name: 'Suco Verde Detox',
    description: 'Couve, maçã verde, gengibre, limão e hortelã',
    price: 'R$ 16,90',
    category: 'Sucos',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    tags: ['Detox', 'Sem Açúcar'],
  },
  {
    id: 4,
    name: 'Buddha Bowl',
    description: 'Arroz integral, edamame, cenoura, repolho roxo, abacate e molho de amendoim',
    price: 'R$ 42,90',
    category: 'Bowls',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    tags: ['Vegano', 'Completo'],
  },
  {
    id: 5,
    name: 'Salada Caesar Fit',
    description: 'Alface romana, frango grelhado, parmesão, croutons integrais e molho caesar light',
    price: 'R$ 36,90',
    category: 'Saladas',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    tags: ['Proteico', 'Light'],
  },
  {
    id: 6,
    name: 'Açaí Natural',
    description: 'Açaí puro batido com banana, granola caseira, mel e frutas frescas',
    price: 'R$ 24,90',
    category: 'Sobremesas',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    tags: ['Energético', 'Sem Açúcar'],
  },
  {
    id: 7,
    name: 'Smoothie de Frutas Vermelhas',
    description: 'Morango, mirtilo, framboesa, iogurte natural e mel',
    price: 'R$ 18,90',
    category: 'Sucos',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    tags: ['Antioxidante', 'Proteico'],
  },
  {
    id: 8,
    name: 'Mousse de Abacate',
    description: 'Mousse cremoso de abacate com cacau e mel, sem açúcar refinado',
    price: 'R$ 19,90',
    category: 'Sobremesas',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    tags: ['Vegano', 'Low Carb'],
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredItems =
    activeCategory === 'Todos'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="cardapio" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Nosso Cardápio
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-4">
            Pratos Deliciosos e Saudáveis
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Cada prato é cuidadosamente preparado com ingredientes frescos e orgânicos, 
            pensando no equilíbrio entre sabor e nutrição.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-dark hover:bg-primary/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  {item.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-white/90 backdrop-blur-sm text-primary text-xs font-medium px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-dark text-lg">{item.name}</h3>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold text-xl">{item.price}</span>
                  <button className="w-10 h-10 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-full flex items-center justify-center transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu Button */}
        <div className="text-center mt-12">
          <button className="bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-full font-semibold text-lg transition-all inline-flex items-center gap-2">
            Ver Cardápio Completo
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
