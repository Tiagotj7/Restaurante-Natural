import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <span className="font-playfair text-2xl font-bold text-primary">Verde Vida</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-dark hover:text-primary transition-colors font-medium">Início</a>
            <a href="#sobre" className="text-dark hover:text-primary transition-colors font-medium">Sobre</a>
            <a href="#cardapio" className="text-dark hover:text-primary transition-colors font-medium">Cardápio</a>
            <a href="#depoimentos" className="text-dark hover:text-primary transition-colors font-medium">Depoimentos</a>
            <a href="#contato" className="text-dark hover:text-primary transition-colors font-medium">Contato</a>
          </nav>

          {/* CTA Button */}
          <a
            href="#reserva"
            className="hidden md:block bg-primary hover:bg-primary-light text-white px-6 py-2.5 rounded-full font-medium transition-colors"
          >
            Reserve uma Mesa
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-4">
              <a href="#inicio" className="text-dark hover:text-primary transition-colors font-medium">Início</a>
              <a href="#sobre" className="text-dark hover:text-primary transition-colors font-medium">Sobre</a>
              <a href="#cardapio" className="text-dark hover:text-primary transition-colors font-medium">Cardápio</a>
              <a href="#depoimentos" className="text-dark hover:text-primary transition-colors font-medium">Depoimentos</a>
              <a href="#contato" className="text-dark hover:text-primary transition-colors font-medium">Contato</a>
              <a
                href="#reserva"
                className="bg-primary hover:bg-primary-light text-white px-6 py-2.5 rounded-full font-medium transition-colors text-center"
              >
                Reserve uma Mesa
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
