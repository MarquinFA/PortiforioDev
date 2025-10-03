import { Code, Coffee, Music, Gamepad2 } from 'lucide-react';

const About = () => {
  const skills = [
    'JavaScript', 'React', 'Node.js', 'Python', 'HTML/CSS', 'Git',
    'MongoDB', 'Express', 'Tailwind CSS', 'TypeScript'
  ];

  const interests = [
    { icon: Code, title: 'Programação', description: 'Desenvolvimento web e mobile' },
    { icon: Coffee, title: 'Café', description: 'Combustível para longas sessões de código' },
    { icon: Music, title: 'Música', description: 'Trilha sonora perfeita para programar' },
    { icon: Gamepad2, title: 'Games', description: 'Relaxamento e inspiração criativa' }
  ];

  return (
    <section id="sobre" className="py-20 bg-gray-50 portfolio-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Título da Seção */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sobre <span className="portfolio-text-gradient">Mim</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Conheça um pouco mais sobre minha jornada e paixões
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Texto Sobre */}
            <div className="space-y-6">
              <div className="prose prose-lg">
                <p className="text-gray-700 leading-relaxed">
                  Sou um estudante apaixonado por tecnologia e desenvolvimento de software. 
                  Minha jornada na programação começou com curiosidade e evoluiu para uma 
                  verdadeira paixão por criar soluções digitais que fazem a diferença.
                </p>
                
                <p className="text-gray-700 leading-relaxed">
                  Atualmente, estou focado em aprender as mais modernas tecnologias web, 
                  sempre buscando as melhores práticas e mantendo-me atualizado com as 
                  tendências do mercado. Acredito que a programação é uma forma de arte 
                  que combina lógica, criatividade e resolução de problemas.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Quando não estou programando, gosto de explorar novas tecnologias, 
                  ouvir música, jogar videogames e tomar um bom café enquanto planejo 
                  meus próximos projetos.
                </p>
              </div>

              {/* Habilidades */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Habilidades</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-white rounded-full text-[var(--portfolio-blue-dark)] font-medium shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interesses */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Meus Interesses</h3>
              <div className="grid gap-6">
                {interests.map((interest, index) => {
                  const Icon = interest.icon;
                  return (
                    <div 
                      key={index}
                      className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 portfolio-hover-effect"
                    >
                      <div className="p-3 bg-gradient-to-br from-[var(--portfolio-blue-light)] to-[var(--portfolio-blue-medium)] rounded-lg text-white">
                        <Icon size={24} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                          {interest.title}
                        </h4>
                        <p className="text-gray-600">
                          {interest.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
