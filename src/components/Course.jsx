import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';

const Course = () => {
  const courseInfo = {
    name: 'Análise e Desenvolvimento de Sistemas',
    institution: 'Ceep Theodoro de Bona',
    period: '2022 - 2025',
    status: 'Em andamento',
    location: 'Almirante Tamandaré, PR'
  };

  const subjects = [
    'Programação Web',
    'Banco de Dados',
    'Engenharia de Software',
    'Estruturas de Dados',
    'Programação Orientada a Objetos',
    'Desenvolvimento Mobile',
    'Redes de Computadores',
    'Segurança da Informação'
  ];

  const achievements = [
    {
      title: 'Projeto Destaque',
      description: 'Sistema de gerenciamento acadêmico desenvolvido em React e Node.js',
      period: '2023'
    },
    {
      title: 'Monitor de Programação',
      description: 'Auxiliei colegas em disciplinas de programação web e mobile',
      period: '2023'
    },
    {
      title: 'Hackathon Universitário',
      description: '2º lugar com aplicativo de sustentabilidade urbana',
      period: '2023'
    }
  ];

  return (
    <section id="curso" className="py-20 bg-white portfolio-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Título da Seção */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meu <span className="portfolio-text-gradient">Curso</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Formação acadêmica e conhecimentos adquiridos
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Informações do Curso */}
            <div className="lg:col-span-2 space-y-8">
              {/* Card Principal do Curso */}
              <div className="bg-gradient-to-br from-[var(--portfolio-blue-light)] to-[var(--portfolio-blue-medium)] rounded-2xl p-8 text-white">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
                    <GraduationCap size={32} />
                  </div>
                  <span className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
                    {courseInfo.status}
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  {courseInfo.name}
                </h3>
                
                <div className="space-y-3 text-white/90">
                  <div className="flex items-center space-x-3">
                    <BookOpen size={20} />
                    <span className="text-lg">{courseInfo.institution}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar size={20} />
                    <span>{courseInfo.period}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin size={20} />
                    <span>{courseInfo.location}</span>
                  </div>
                </div>
              </div>

              {/* Principais Disciplinas */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h4 className="text-2xl font-semibold text-gray-900 mb-6">
                  Principais Disciplinas
                </h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  {subjects.map((subject, index) => (
                    <div 
                      key={index}
                      className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <div className="w-2 h-2 bg-[var(--portfolio-blue-medium)] rounded-full"></div>
                      <span className="text-gray-700 font-medium">{subject}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Conquistas e Destaques */}
            <div className="space-y-6">
              <h4 className="text-2xl font-semibold text-gray-900">
                Conquistas e Destaques
              </h4>
              
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 portfolio-hover-effect"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h5 className="text-lg font-semibold text-gray-900">
                      {achievement.title}
                    </h5>
                    <span className="text-sm text-[var(--portfolio-blue-medium)] font-medium bg-blue-50 px-3 py-1 rounded-full">
                      {achievement.period}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              ))}

              {/* Progresso do Curso */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h5 className="text-lg font-semibold text-gray-900 mb-4">
                  Progresso do Curso
                </h5>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Conclusão</span>
                    <span className="font-medium text-[var(--portfolio-blue-medium)]">75%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-[var(--portfolio-blue-light)] to-[var(--portfolio-blue-medium)] h-3 rounded-full transition-all duration-500"
                      style={{ width: '75%' }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Previsão de conclusão: Dezembro 2025
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Course;
