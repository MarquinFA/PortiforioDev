import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Send } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'marcoantoniofelixalmeida@gmail.com',
      href: 'mailto:marcoantoniofelixalmeida@gmail.com'
    },
    {
      icon: Phone,
      label: 'Telefone',
      value: '+55 (41) 9884-1033',
      href: 'tel:+554198841033'
    },
    {
      icon: MapPin,
      label: 'Localização',
      value: 'Almirante Tamandaré, PR',
      href: 'https://maps.google.com/?q=Almirante+Tamandaré,PR'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/seuusuario',
      color: 'hover:text-gray-900'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/seuusuario',
      color: 'hover:text-blue-600'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://instagram.com/seuusuario',
      color: 'hover:text-pink-600'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui você pode implementar a lógica de envio do formulário
    alert('Mensagem enviada! Entrarei em contato em breve.');
  };

  return (
    <section id="contatos" className="py-20 bg-white portfolio-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Título da Seção */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Entre em <span className="portfolio-text-gradient">Contato</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Vamos conversar sobre projetos, oportunidades ou apenas trocar ideias sobre tecnologia
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Informações de Contato */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Vamos nos conectar!
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Estou sempre aberto a novas oportunidades, colaborações e conversas interessantes. 
                  Se você tem um projeto em mente, quer discutir tecnologia ou simplesmente quer 
                  dizer olá, não hesite em entrar em contato!
                </p>
              </div>

              {/* Informações de Contato */}
              <div className="space-y-6">
                {contactInfo.map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <a
                      key={index}
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300 group"
                    >
                      <div className="p-3 bg-gradient-to-br from-[var(--portfolio-blue-light)] to-[var(--portfolio-blue-medium)] rounded-lg text-white group-hover:scale-110 transition-transform duration-300">
                        <Icon size={24} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">{contact.label}</p>
                        <p className="text-gray-900 font-semibold">{contact.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Redes Sociais */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  Me siga nas redes sociais
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-4 bg-gray-50 rounded-xl text-gray-600 ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-md`}
                        title={social.label}
                      >
                        <Icon size={24} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Formulário de Contato */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Envie uma mensagem
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--portfolio-blue-medium)] focus:border-transparent transition-all duration-300"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--portfolio-blue-medium)] focus:border-transparent transition-all duration-300"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Assunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--portfolio-blue-medium)] focus:border-transparent transition-all duration-300"
                    placeholder="Sobre o que você gostaria de conversar?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--portfolio-blue-medium)] focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Escreva sua mensagem aqui..."
                  ></textarea>
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-[var(--portfolio-blue-light)] to-[var(--portfolio-blue-medium)] hover:from-[var(--portfolio-blue-medium)] hover:to-[var(--portfolio-blue-dark)] text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 portfolio-hover-effect"
                >
                  <Send size={20} className="mr-2" />
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
