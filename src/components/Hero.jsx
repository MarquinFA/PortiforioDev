import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Hero = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center portfolio-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-white/20 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 text-center text-white relative z-10">
        {/* Foto de Perfil */}
        <div className="mb-8 animate-fade-in-up">
          <div className="w-32 h-32 mx-auto rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30 flex items-center justify-center text-6xl font-bold text-white animate-pulse-blue">
            👨‍💻
          </div>
        </div>

        {/* Texto Principal */}
        <div className="max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Olá, eu sou Marco
            <span className="block text-white/90">Desenvolvedor</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/80 max-w-2xl mx-auto leading-relaxed">
            Estudante apaixonado por tecnologia, criando soluções digitais inovadoras
            e sempre em busca de novos desafios no mundo da programação.
          </p>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              onClick={() => scrollToSection('#projetos')}
              size="lg"
              className="bg-white text-[var(--portfolio-blue-dark)] hover:bg-white/90 px-8 py-3 rounded-full font-semibold transition-all duration-300 portfolio-hover-effect"
            >
              Ver Projetos
            </Button>
            <Button 
              onClick={() => scrollToSection('#contatos')}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[var(--portfolio-blue-dark)] px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              Entre em Contato
            </Button>
          </div>

          {/* Links Sociais */}
          <div className="flex justify-center space-x-6 mb-12">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 portfolio-hover-effect"
            >
              <Github size={24} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 portfolio-hover-effect"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href="marcoantoniofelixalmeida@gmail.com"
              className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 portfolio-hover-effect"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button 
            onClick={() => scrollToSection('#sobre')}
            className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
          >
            <ArrowDown size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
