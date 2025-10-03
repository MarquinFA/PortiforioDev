import { useState } from 'react';
import { ExternalLink, Github, Smartphone, Globe, Database, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Aplicação Mern Stack',
      description: 'Plataforma completa de uma biblioteca, onde podemos adicionar livros e retirar. Desenvolvido com React, Node.js e MongoDB.',
      image: '🛒',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
      category: 'Web',
      icon: ShoppingCart,
      github: 'https://github.com/chgasparoto/mern-curso-intensivo',
      demo: 'https://righteous-asp-ef7.notion.site/Aplica-o-MERN-Stack-1ebb1f43454581d99883c08c3657d8d7',
      featured: true
    },
    {
      id: 2,
      title: 'App de Gerenciamento de Tarefas',
      description: 'Aplicativo mobile para organização pessoal com sincronização em nuvem, notificações e interface intuitiva.',
      image: '📱',
      technologies: ['React Native', 'Firebase', 'TypeScript', 'Expo'],
      category: 'Mobile',
      icon: Smartphone,
      github: 'https://github.com/usuario/task-app',
      demo: 'https://task-app-demo.com',
      featured: true
    },
    {
      id: 3,
      title: 'Sistema Acadêmico',
      description: 'Plataforma web para gestão acadêmica com controle de notas, frequência e comunicação entre professores e alunos.',
      image: '🎓',
      technologies: ['Vue.js', 'Express', 'PostgreSQL', 'JWT'],
      category: 'Web',
      icon: Globe,
      github: 'https://github.com',
      demo: '',
      featured: false
    },
    {
      id: 4,
      title: 'API de Gerenciamento',
      description: 'API RESTful robusta para gerenciamento de recursos com autenticação, validação e documentação completa.',
      image: '🔧',
      technologies: ['Node.js', 'Express', 'MongoDB', 'Swagger', 'Jest'],
      category: 'Backend',
      icon: Database,
      github: 'https://github.com/usuario/management-api',
      demo: 'https://api-docs-demo.com',
      featured: false
    },
    {
      id: 5,
      title: 'Dashboard Analytics',
      description: 'Painel de controle interativo com gráficos e métricas em tempo real para análise de dados empresariais.',
      image: '📊',
      technologies: ['React', 'D3.js', 'Chart.js', 'Material-UI'],
      category: 'Web',
      icon: Globe,
      github: 'https://github.com/usuario/analytics-dashboard',
      demo: 'https://dashboard-demo.com',
      featured: false
    },
    {
      id: 6,
      title: 'Chat em Tempo Real',
      description: 'Aplicação de chat com mensagens instantâneas, salas temáticas e notificações push.',
      image: '💬',
      technologies: ['Socket.io', 'React', 'Node.js', 'Redis'],
      category: 'Web',
      icon: Globe,
      github: 'https://github.com/usuario/realtime-chat',
      demo: 'https://chat-demo.com',
      featured: false
    }
  ];

  const categories = ['Todos', 'Web', 'Mobile', 'Backend'];
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredProjects = selectedCategory === 'Todos' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="projetos" className="py-20 bg-gray-50 portfolio-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Título da Seção */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meus <span className="portfolio-text-gradient">Projetos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Alguns dos projetos que desenvolvi durante minha jornada acadêmica
            </p>
          </div>

          {/* Projetos em Destaque */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
              Projetos em Destaque
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => {
                const Icon = project.icon;
                return (
                  <div 
                    key={project.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 portfolio-hover-effect"
                  >
                    {/* Header do Card */}
                    <div className="bg-gradient-to-br from-[var(--portfolio-blue-light)] to-[var(--portfolio-blue-medium)] p-8 text-white">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-4xl">{project.image}</div>
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <Icon size={24} />
                        </div>
                      </div>
                      <h4 className="text-2xl font-bold mb-2">{project.title}</h4>
                      <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>

                    {/* Conteúdo do Card */}
                    <div className="p-6">
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tecnologias */}
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Links */}
                      <div className="flex space-x-4">
                        <Button 
                          asChild
                          className="bg-[var(--portfolio-blue-medium)] hover:bg-[var(--portfolio-blue-dark)] text-white flex-1"
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={16} className="mr-2" />
                            Demo
                          </a>
                        </Button>
                        <Button 
                          asChild
                          variant="outline"
                          className="border-gray-300 text-gray-700 hover:bg-gray-50 flex-1"
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github size={16} className="mr-2" />
                            Código
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filtros de Categoria */}
          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-4 p-2 bg-white rounded-full shadow-sm">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-[var(--portfolio-blue-medium)] text-white shadow-md'
                      : 'text-gray-600 hover:text-[var(--portfolio-blue-medium)] hover:bg-gray-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Todos os Projetos */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const Icon = project.icon;
              return (
                <div 
                  key={project.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 portfolio-hover-effect"
                >
                  {/* Header Compacto */}
                  <div className="bg-gradient-to-r from-[var(--portfolio-blue-light)] to-[var(--portfolio-blue-medium)] p-6 text-white">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-2xl">{project.image}</div>
                      <Icon size={20} />
                    </div>
                    <h4 className="text-lg font-bold mb-1">{project.title}</h4>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Conteúdo Compacto */}
                  <div className="p-4">
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tecnologias Compactas */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Links Compactos */}
                    <div className="flex space-x-2">
                      <Button 
                        asChild
                        size="sm"
                        className="bg-[var(--portfolio-blue-medium)] hover:bg-[var(--portfolio-blue-dark)] text-white flex-1 text-xs"
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={14} className="mr-1" />
                          Demo
                        </a>
                      </Button>
                      <Button 
                        asChild
                        variant="outline"
                        size="sm"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50 flex-1 text-xs"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github size={14} className="mr-1" />
                          Código
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
