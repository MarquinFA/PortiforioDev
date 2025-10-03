import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--portfolio-blue-dark)] text-white py-12 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Conteúdo Principal */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Sobre */}
            <div>
              <h3 className="text-xl font-bold mb-4 portfolio-text-gradient">
                Portfólio Pessoal
              </h3>
              <p className="text-white/80 leading-relaxed">
                Desenvolvedor apaixonado por criar soluções digitais inovadoras 
                e sempre em busca de novos desafios tecnológicos.
              </p>
            </div>

            {/* Links Rápidos */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                {[
                  { href: '#sobre', label: 'Sobre Mim' },
                  { href: '#curso', label: 'Meu Curso' },
                  { href: '#projetos', label: 'Projetos' },
                  { href: '#contatos', label: 'Contato' }
                ].map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => {
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="text-white/80 hover:text-white transition-colors duration-300"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contato Rápido */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-white/80">
                <p>📧 seu@email.com</p>
                <p>📱 +55 (11) 99999-9999</p>
                <p>📍 São Paulo, SP</p>
              </div>
            </div>
          </div>

          {/* Linha Divisória */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              {/* Copyright */}
              <div className="flex items-center space-x-2 text-white/80 mb-4 md:mb-0">
                <span>© {currentYear} Portfólio Pessoal. Feito com</span>
                <Heart size={16} className="text-red-400 fill-current" />
                <span>e muito ☕</span>
              </div>

              {/* Tecnologias */}
              <div className="flex items-center space-x-4 text-white/60 text-sm">
                <span>Desenvolvido com:</span>
                <div className="flex space-x-2">
                  <span className="px-2 py-1 bg-white/10 rounded text-xs">React</span>
                  <span className="px-2 py-1 bg-white/10 rounded text-xs">Tailwind</span>
                  <span className="px-2 py-1 bg-white/10 rounded text-xs">Vite</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Botão Voltar ao Topo */}
      <button
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all duration-300 portfolio-hover-effect"
        title="Voltar ao topo"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
