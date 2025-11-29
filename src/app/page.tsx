'use client';

import { useState } from 'react';
import { ContactForm } from './components/ContactForm';
import { MobileMenu } from './components/MobileMenu';
import { ScrollToTop } from './components/ScrollToTop';

export default function Home() {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  
  const heroImages = [
    { src: '/Muestras2.png', alt: 'Empaque Premium - Reina Cremavena' },
    { src: '/Muestras3.png', alt: 'Cremavena Lista para Disfrutar' },
   
  ];

  const nextHeroImage = () => {
    setHeroImageIndex((prev) => (prev + 1) % heroImages.length);
  };

  const prevHeroImage = () => {
    setHeroImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };
  
  const features = [
    {
      title: "Calidad Premium",
      description: "Avena seleccionada con el más alto estándar de calidad para tu bienestar diario.",
      icon: "🌾"
    },
    {
      title: "Dissolución Fácil", 
      description: "Se disuelve fácilmente en cualquier líquido, perfecta para batidos y bebidas.",
      icon: "🥛"
    },
    {
      title: "Nutrición Completa",
      description: "Rica en fibra, proteínas y vitaminas esenciales para una alimentación balanceada.",
      icon: "💪"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f9e8b4] via-[#fef4d8] to-[#f4e4c1]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#fef4d8]/95 backdrop-blur-md border-b border-[#2B5C9E]/20">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <a href="#inicio" className="flex items-center -my-2 group cursor-pointer">
              <img 
                src="/Logo.png" 
                alt="Reina Cremavena Logo" 
                className="h-16 w-auto object-contain transition-transform duration-300 ease-in-out group-hover:scale-125"
              />
            </a>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#producto" className="text-[#1f3056] hover:text-[#2B5C9E] transition-colors font-medium">Producto</a>
              <a href="#beneficios" className="text-[#1f3056] hover:text-[#2B5C9E] transition-colors font-medium">Beneficios</a>
              <a href="#recetas" className="text-[#1f3056] hover:text-[#2B5C9E] transition-colors font-medium">Recetas</a>
              <a href="#preguntas" className="text-[#1f3056] hover:text-[#2B5C9E] transition-colors font-medium">FAQ</a>
              
              {/* CTA Button */}
              <a 
                href="#contacto" 
                className="bg-gradient-to-r from-[#2B5C9E] to-[#1f3056] text-white px-6 py-2.5 rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <span>Contactar</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </a>
            </div>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-full hover:bg-[#f9e8b4] transition-colors"
            >
              <svg className="w-6 h-6 text-[#1f3056]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} setIsOpen={setMobileMenuOpen} />

      {/* Hero Section - Video Background Style */}
      <section id="inicio" className="relative pt-20 flex items-center overflow-hidden min-h-[95vh]">
        {/* Animated Background simulando video */}
        <div className="absolute inset-0">
          {/* Base gradient animado */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2B5C9E] via-[#1f3056] to-[#2B5C9E] animate-gradient"></div>
          
          {/* Overlay pattern animado */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] animate-pulse"></div>
          </div>
          
          {/* Círculos animados flotantes */}
          <div className="absolute top-20 left-10 w-96 h-96 bg-[#f9e8b4]/20 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-[#f4e4c1]/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
          
          {/* Overlay oscuro con gradiente para legibilidad */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1f3056]/60 via-[#2B5C9E]/50 to-[#1f3056]/70"></div>
        </div>
        
        <div className="container mx-auto px-6 py-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            
            {/* Columna Izquierda - Contenido con contraste para video bg */}
            <div className="space-y-6 animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center bg-[#f9e8b4] text-[#1f3056] px-5 py-2.5 rounded-full text-sm font-bold shadow-2xl">
                <span className="mr-2 animate-pulse">⭐</span>
                PRODUCTO PREMIUM
              </div>
              
              {/* Título principal - Color blanco para contraste */}
              <div>
                <h1 className="text-5xl lg:text-7xl font-black text-white leading-none mb-3 drop-shadow-2xl">
                  Reina
                  <span className="block bg-gradient-to-r from-[#f9e8b4] to-[#f4e4c1] bg-clip-text text-transparent mt-2">
                    Cremavena
                  </span>
                </h1>
                <p className="text-2xl lg:text-3xl font-light text-[#f9e8b4] italic">
                  Casera
                </p>
              </div>
              
              {/* Descripción - Texto claro */}
              <p className="text-lg lg:text-xl text-white/90 leading-relaxed max-w-xl drop-shadow-lg">
                Avena instantánea de <span className="font-bold text-[#f9e8b4]">calidad premium</span> que se disuelve perfectamente. 
                <span className="block mt-2 text-base">✨ Sin grumos • Textura cremosa garantizada</span>
              </p>
              
              {/* Stats rápidas - Con fondo semi-transparente */}
              <div className="grid grid-cols-3 gap-4 max-w-md">
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30 text-center hover:bg-white/30 transition-all duration-300">
                  <div className="text-3xl font-black text-[#f9e8b4]">60g</div>
                  <div className="text-xs text-white/80 mt-1 font-semibold">Contenido</div>
                </div>
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30 text-center hover:bg-white/30 transition-all duration-300">
                  <div className="text-3xl font-black text-[#f9e8b4]">1L</div>
                  <div className="text-xs text-white/80 mt-1 font-semibold">Rinde</div>
                </div>
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30 text-center hover:bg-white/30 transition-all duration-300">
                  <div className="text-3xl font-black text-[#f9e8b4]">100%</div>
                  <div className="text-xs text-white/80 mt-1 font-semibold">Natural</div>
                </div>
              </div>
              
              {/* Trust badges - Estilo video hero */}
              <div className="flex flex-wrap gap-4 items-center pt-6">
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-full border border-white/20">
                  <div className="w-8 h-8 bg-[#f9e8b4] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-[#1f3056] text-sm font-bold">✓</span>
                  </div>
                  <span className="font-semibold text-white">Envío a todo Colombia</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-full border border-white/20">
                  <div className="w-8 h-8 bg-[#f9e8b4] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-[#1f3056] text-sm font-bold">✓</span>
                  </div>
                  <span className="font-semibold text-white">+5,000 clientes</span>
                </div>
              </div>
            </div>
            
            {/* Columna Derecha - Producto destacado en video style */}
            <div className="relative lg:h-[500px] flex items-center justify-center">
              {/* Glow effect brillante */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[450px] h-[450px] bg-white/20 rounded-full blur-3xl animate-pulse"></div>
              </div>
              
              {/* Imagen del Producto con efecto cinematográfico */}
              <div className="relative z-10 w-full max-w-lg animate-fade-in-up">
                {/* Spotlight effect debajo */}
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-4/5 h-16 bg-[#f9e8b4]/30 rounded-full blur-3xl"></div>
                
                {/* Contenedor de la imagen */}
                <div className="relative group">
                  {/* Anillo brillante animado */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f9e8b4]/40 to-white/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 animate-pulse"></div>
                  
                  {/* Imagen principal con fondo semi-transparente */}
                  <div className="relative bg-white/10 backdrop-blur-lg p-10 rounded-3xl border-2 border-white/30 shadow-2xl hover:scale-105 transition-transform duration-500">
                    <img 
                      src="/Muestras2.png"
                      alt="Reina Cremavena - Producto Premium"
                      className="w-full h-auto object-contain drop-shadow-2xl animate-float filter brightness-110"
                    />
                    
                    {/* Badge flotante - 60g Premium */}
                    <div className="absolute -top-6 -right-6 bg-[#f9e8b4] text-[#1f3056] px-6 py-4 rounded-2xl shadow-2xl transform hover:rotate-0 rotate-6 transition-all duration-300 border-2 border-white/50">
                      <div className="text-center">
                        <div className="text-3xl font-black">60g</div>
                        <div className="text-xs font-bold">Premium</div>
                      </div>
                    </div>
                    
                    {/* Badge "Sin Grumos" */}
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#f9e8b4] to-[#f4e4c1] text-[#1f3056] px-6 py-3 rounded-full shadow-2xl font-black text-sm border-2 border-white/50">
                      ✨ Sin Grumos Garantizado
                    </div>
                    
                    {/* Efecto de partículas flotantes */}
                    <div className="absolute top-8 -left-4 w-3 h-3 bg-[#f9e8b4] rounded-full opacity-70 animate-ping"></div>
                    <div className="absolute top-20 -right-6 w-2 h-2 bg-white rounded-full opacity-60 animate-ping" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute bottom-16 -left-8 w-2 h-2 bg-[#f9e8b4]/70 rounded-full opacity-50 animate-ping" style={{ animationDelay: '1s' }}></div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="producto" className="py-16 px-6 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1f3056] mb-6">Nuestro Producto</h2>
            <p className="text-xl text-[#4a5568] max-w-2xl mx-auto">
              Cremavena Reina combina tradición y calidad en cada paquete, 
              ofreciendo la mejor experiencia en avena cremosa.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`p-8 rounded-2xl cursor-pointer transition-all duration-300 hover-lift ${
                  selectedFeature === index 
                    ? 'bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] text-white transform scale-105' 
                    : 'bg-white hover:shadow-lg'
                }`}
                onClick={() => setSelectedFeature(index)}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className={selectedFeature === index ? 'text-gray-200' : 'text-[#4a5568]'}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Product Showcase */}
          <div className="bg-white rounded-3xl p-12 shadow-xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-[#1f3056]">Descubre la Diferencia</h3>
                <p className="text-lg text-[#4a5568] mb-8">
                  Cada paquete de Cremavena Reina está diseñado para ofrecerte la mejor experiencia 
                  en cada uso. Con su innovadora formulación, obtén resultados perfectos cada vez.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-[#2B5C9E] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-[#1f3056] font-medium">Sin grumos garantizado</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-[#2B5C9E] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-[#1f3056] font-medium">Textura cremosa perfecta</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-[#2B5C9E] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-[#1f3056] font-medium">Sabor natural auténtico</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-2xl p-8 text-center">
                  <div className="text-6xl mb-4">🥛</div>
                  <div className="text-4xl mb-2">✨</div>
                  <p className="text-[#1f3056] font-semibold">¡Dissolución Perfecta!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recetas y Usos Section */}
      <section id="recetas" className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1f3056] mb-6">¿Cómo Preparar tu Cremavena?</h2>
            <p className="text-xl text-[#4a5568] max-w-2xl mx-auto">
              3 formas deliciosas de disfrutar tu avena instantánea
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Receta 1: Clásica */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-3xl p-8 hover-lift">
              <div className="text-6xl mb-6 text-center">🥛</div>
              <h3 className="text-2xl font-bold text-[#1f3056] mb-4 text-center">Clásica con Leche</h3>
              <div className="space-y-3 text-[#4a5568]">
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">1.</span>
                  <p>Agrega 60g de Cremavena a una taza</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">2.</span>
                  <p>Añade 250ml de leche tibia</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">3.</span>
                  <p>Mezcla bien y ¡listo!</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-[#2B5C9E]/20 text-center">
                <span className="inline-block bg-[#2B5C9E] text-white px-4 py-2 rounded-full text-sm font-semibold">
                  ⏱️ 2 minutos
                </span>
              </div>
            </div>
            
            {/* Receta 2: Batido */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-3xl p-8 hover-lift">
              <div className="text-6xl mb-6 text-center">🍌</div>
              <h3 className="text-2xl font-bold text-[#1f3056] mb-4 text-center">Batido Energético</h3>
              <div className="space-y-3 text-[#4a5568]">
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">1.</span>
                  <p>Licúa 60g de Cremavena con 250ml de leche</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">2.</span>
                  <p>Agrega 1 plátano y miel al gusto</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">3.</span>
                  <p>Sirve frío con hielo</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-[#2B5C9E]/20 text-center">
                <span className="inline-block bg-[#2B5C9E] text-white px-4 py-2 rounded-full text-sm font-semibold">
                  ⏱️ 3 minutos
                </span>
              </div>
            </div>
            
            {/* Receta 3: Porridge */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-3xl p-8 hover-lift">
              <div className="text-6xl mb-6 text-center">🍓</div>
              <h3 className="text-2xl font-bold text-[#1f3056] mb-4 text-center">Bowl con Fruta</h3>
              <div className="space-y-3 text-[#4a5568]">
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">1.</span>
                  <p>Prepara tu cremavena clásica</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">2.</span>
                  <p>Decora con fresas, arándanos y nueces</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#2B5C9E] font-bold">3.</span>
                  <p>Añade miel o canela al gusto</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-[#2B5C9E]/20 text-center">
                <span className="inline-block bg-[#2B5C9E] text-white px-4 py-2 rounded-full text-sm font-semibold">
                  ⏱️ 5 minutos
                </span>
              </div>
            </div>
          </div>
          
          {/* Tip destacado */}
          <div className="mt-12 bg-gradient-to-r from-[#2B5C9E] to-[#1f3056] rounded-2xl p-8 text-white text-center">
            <p className="text-xl md:text-2xl font-semibold">
              💡 <strong>Tip Pro:</strong> También puedes usar agua, bebidas vegetales o yogurt. ¡Sin grumos garantizado!
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-16 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-[#1f3056]">
                Beneficios que Marcan la Diferencia
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-[#2B5C9E] rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-[#1f3056] mb-2">Rico en Fibra</h3>
                    <p className="text-[#4a5568]">Ayuda a mantener una digestión saludable y te mantiene satisfecho por más tiempo.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-[#2B5C9E] rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-[#1f3056] mb-2">Proteína Natural</h3>
                    <p className="text-[#4a5568]">Aporta proteínas esenciales para el desarrollo y mantenimiento muscular.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-[#2B5C9E] rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-[#1f3056] mb-2">Vitaminas y Minerales</h3>
                    <p className="text-[#4a5568]">Enriquecida con nutrientes esenciales para una alimentación completa.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] p-8 rounded-3xl text-white hover-lift">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold">Calidad Garantizada</h3>
                  <p className="text-lg leading-relaxed">
                    Cada paquete de Cremavena Reina pasa por rigurosos controles de calidad 
                    para asegurar que recibas solo lo mejor.
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-[#f4e4c1] rounded-full flex items-center justify-center">
                      <span className="text-[#1f3056] font-bold">✓</span>
                    </div>
                    <span className="font-semibold">Certificado de Calidad</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Precio y Compra Section - MOVIDO AQUÍ AL FINAL */}
      <section className="py-16 px-6 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1f3056] mb-4">¿Cómo Comprar?</h2>
            <p className="text-xl text-[#4a5568]">Es rápido, fácil y seguro</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Paso 1 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] p-8 rounded-2xl text-center hover-lift">
              <div className="w-16 h-16 bg-[#2B5C9E] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-[#1f3056] mb-3">Contáctanos</h3>
              <p className="text-[#4a5568]">Click en el botón de WhatsApp y envíanos tu pedido</p>
            </div>
            
            {/* Paso 2 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] p-8 rounded-2xl text-center hover-lift">
              <div className="w-16 h-16 bg-[#2B5C9E] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-[#1f3056] mb-3">Confirma</h3>
              <p className="text-[#4a5568]">Te enviamos los detalles de pago y entrega</p>
            </div>
            
            {/* Paso 3 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] p-8 rounded-2xl text-center hover-lift">
              <div className="w-16 h-16 bg-[#2B5C9E] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-[#1f3056] mb-3">Recibe</h3>
              <p className="text-[#4a5568]">Tu Cremavena Reina llega a tu puerta</p>
            </div>
          </div>
          
          {/* Métodos de Pago e Info */}
          <div className="bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-3xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">💳 Métodos de Pago</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-[#f4e4c1]">✓</span>
                    <span>Transferencia bancaria</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-[#f4e4c1]">✓</span>
                    <span>Depósito en efectivo</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-[#f4e4c1]">✓</span>
                    <span>Pago contra entrega (zonas selectas)</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-6">📦 Envíos</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-[#f4e4c1]">✓</span>
                    <span>Envío a toda Colombia</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-[#f4e4c1]">✓</span>
                    <span>Tiempo de entrega: 3-5 días hábiles</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-[#f4e4c1]">✓</span>
                    <span>Envío GRATIS en compras mayores</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/20 text-center">
              <a 
                href="https://wa.me/5215512345678?text=Hola,%20quiero%20comprar%20Reina%20Cremavena"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-[#1f3056] px-10 py-4 rounded-full hover:bg-[#f4e4c1] transition-all duration-300 transform hover:scale-105 font-bold text-lg"
              >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                ¡Hacer Pedido Ahora!
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="preguntas" className="py-16 px-6 bg-gradient-to-br from-[#fef4d8] to-[#f9e8b4]">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1f3056] mb-6">Preguntas Frecuentes</h2>
            <p className="text-xl text-[#4a5568]">
              Todo lo que necesitas saber sobre Reina Cremavena
            </p>
          </div>
          
          <div className="space-y-6">
            {/* Pregunta 1 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-[#1f3056] mb-4 flex items-start gap-3">
                <span className="text-[#2B5C9E]">❓</span>
                ¿Cuánto rinde un paquete de 60g?
              </h3>
              <p className="text-[#4a5568] text-lg pl-9">
                Un paquete de 60g rinde aproximadamente <strong>1 litro</strong> de cremavena preparada, 
                perfecto para 4 porciones individuales o desayunos familiares.
              </p>
            </div>
            
            {/* Pregunta 2 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-[#1f3056] mb-4 flex items-start gap-3">
                <span className="text-[#2B5C9E]">❓</span>
                ¿Se disuelve completamente sin grumos?
              </h3>
              <p className="text-[#4a5568] text-lg pl-9">
                ¡Sí! Reina Cremavena está formulada especialmente para disolverse <strong>completamente en cualquier líquido</strong>. 
                Sin grumos garantizado, ya sea que uses leche, agua o bebidas vegetales.
              </p>
            </div>
            
            {/* Pregunta 3 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-[#1f3056] mb-4 flex items-start gap-3">
                <span className="text-[#2B5C9E]">❓</span>
                ¿Qué ingredientes contiene?
              </h3>
              <p className="text-[#4a5568] text-lg pl-9">
                Avena 100% natural de la más alta calidad. Sin conservadores artificiales, 
                sin exceso de azúcares. Rica en fibra, proteínas y vitaminas del complejo B.
              </p>
            </div>
            
            {/* Pregunta 4 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-[#1f3056] mb-4 flex items-start gap-3">
                <span className="text-[#2B5C9E]">❓</span>
                ¿Se puede preparar fría o solo caliente?
              </h3>
              <p className="text-[#4a5568] text-lg pl-9">
                ¡Ambas! Puedes disfrutarla <strong>fría en batidos</strong> para el verano o 
                <strong>caliente</strong> como avena tradicional. Se disuelve perfectamente en cualquier temperatura.
              </p>
            </div>
            
            {/* Pregunta 5 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-[#1f3056] mb-4 flex items-start gap-3">
                <span className="text-[#2B5C9E]">❓</span>
                ¿Dónde puedo comprarla?
              </h3>
              <p className="text-[#4a5568] text-lg pl-9">
                Puedes hacer tu pedido directamente por <strong>WhatsApp</strong> usando el botón flotante verde. 
                Enviamos a toda la República Mexicana con entrega de 3-5 días hábiles.
              </p>
            </div>
            
            {/* Pregunta 6 */}
            <div className="bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-[#1f3056] mb-4 flex items-start gap-3">
                <span className="text-[#2B5C9E]">❓</span>
                ¿Es apta para personas con dieta vegana?
              </h3>
              <p className="text-[#4a5568] text-lg pl-9">
                Sí, Reina Cremavena es 100% de origen vegetal. Puedes prepararla con bebidas vegetales 
                (almendra, soya, avena) y es perfecta para dietas veganas y vegetarianas.
              </p>
            </div>
          </div>
          
          {/* CTA Final */}
          <div className="mt-12 text-center bg-gradient-to-r from-[#2B5C9E] to-[#1f3056] rounded-2xl p-8">
            <p className="text-white text-xl mb-6">
              ¿Tienes otra pregunta? ¡Estamos aquí para ayudarte!
            </p>
            <a 
              href="https://wa.me/5215512345678?text=Hola,%20tengo%20una%20pregunta%20sobre%20Reina%20Cremavena"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-[#1f3056] px-8 py-4 rounded-full hover:bg-[#f4e4c1] transition-all duration-300 transform hover:scale-105 font-bold text-lg"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-16 px-6 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056]">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-6">Contáctanos</h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              ¿Tienes preguntas sobre nuestros productos? Nos encantaría escucharte.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1f3056] py-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">R</span>
                </div>
                <span className="text-white font-bold text-xl">REINA Cremavena</span>
              </div>
              <p className="text-gray-300">
                La avena cremosa de calidad premium que transforma tu experiencia nutricional.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-semibold">Información</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:text-[#f4e4c1] transition-colors cursor-pointer">Sobre nosotros</li>
                <li className="hover:text-[#f4e4c1] transition-colors cursor-pointer">Productos</li>
                <li className="hover:text-[#f4e4c1] transition-colors cursor-pointer">Calidad</li>
                <li className="hover:text-[#f4e4c1] transition-colors cursor-pointer">Certificaciones</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-semibold">Contacto</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:text-[#f4e4c1] transition-colors">📧 info@reinacremavena.com</li>
                <li className="hover:text-[#f4e4c1] transition-colors">📞 +1 (555) 123-4567</li>
                <li className="hover:text-[#f4e4c1] transition-colors">📍 Ciudad, País</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-600 mt-8 pt-8 text-center">
            <p className="text-gray-300">© 2025 Reina Cremavena. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <ScrollToTop />
    </div>
  );
}
