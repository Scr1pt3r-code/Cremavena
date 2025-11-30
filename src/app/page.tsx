'use client';

import { useState, useEffect } from 'react';
import { ContactForm } from './components/ContactForm';
import { MobileMenu } from './components/MobileMenu';
import { ScrollToTop } from './components/ScrollToTop';

export default function Home() {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  
  const heroImages = [
    { 
      src: '', 
      alt: 'Reina Cremavena - Crema Dorada',
      color: 'linear-gradient(135deg, #f9e8b4 0%, #f4e4c1 100%)'
    },
    { 
      src: '', 
      alt: 'Reina Cremavena - Azul Royal',
      color: 'linear-gradient(135deg, #2B5C9E 0%, #1f3056 100%)'
    },
    { 
      src: '', 
      alt: 'Reina Cremavena - Crema Claro',
      color: 'linear-gradient(135deg, #fef4d8 0%, #f9e8b4 100%)'
    },
    { 
      src: '', 
      alt: 'Reina Cremavena - Navy',
      color: 'linear-gradient(135deg, #1f3056 0%, #2B5C9E 100%)'
    },
  ];

  const nextHeroImage = () => {
    setHeroImageIndex((prev) => (prev + 1) % heroImages.length);
  };

  const prevHeroImage = () => {
    setHeroImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };
  
  // Auto-play del slider cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      nextHeroImage();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [heroImageIndex]);
  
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
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-[#2B5C9E]/10 shadow-sm">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo - Left */}
            <a href="#inicio" className="flex items-center -my-2 group cursor-pointer">
              <img 
                src="/Logo.png" 
                alt="Reina Cremavena Logo" 
                className="h-16 w-auto object-contain transition-transform duration-300 ease-in-out group-hover:scale-125"
              />
            </a>
            
            {/* CREMAVENA - Center (Hidden on mobile) */}
            <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <a href="#inicio" className="group cursor-pointer">
                <h1 className="text-3xl font-black tracking-wider bg-gradient-to-r from-[#2B5C9E] to-[#1f3056] bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  CREMAVENA
                </h1>
              </a>
            </div>
            
            {/* Menu - Right */}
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

      {/* Hero Section - Estilo Oat Haus con Slider de Fondo */}
      <section id="inicio" className="relative pt-20 overflow-hidden h-screen">
        {/* Slider de Fondos (Colores Sólidos o Imágenes) */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                heroImageIndex === index ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {image.src ? (
                // Si hay imagen, mostrarla
                <>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay para legibilidad */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#fef4d8]/50 via-[#f9e8b4]/30 to-transparent"></div>
                </>
              ) : (
                // Si no hay imagen, usar color sólido con patrón
                <div 
                  className="w-full h-full relative"
                  style={{ background: image.color }}
                >
                  {/* Patrón decorativo sutil con blobs animados */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-blob"></div>
                    <div className="absolute bottom-20 left-20 w-80 h-80 bg-white rounded-full blur-3xl animate-blob animation-delay-2000"></div>
                    <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-white rounded-full blur-3xl animate-blob animation-delay-4000"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Controles del Slider - Estilo Minimalista */}
        <button
          onClick={prevHeroImage}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/90 hover:bg-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
          aria-label="Imagen anterior"
        >
          <svg className="w-7 h-7 text-[#2B5C9E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextHeroImage}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/90 hover:bg-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
          aria-label="Siguiente imagen"
        >
          <svg className="w-7 h-7 text-[#2B5C9E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        
        {/* Indicadores del Slider */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setHeroImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                heroImageIndex === index 
                  ? 'bg-[#2B5C9E] w-8' 
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Ir a imagen ${index + 1}`}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-6 py-8 relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto w-full">
            
            {/* Contenido Minimalista Estilo Oat Haus */}
            <div className="max-w-2xl mx-auto text-left pl-8 lg:pl-16 animate-fade-in-up">
              
              {/* Título Principal - Bold y Grande con contraste adaptativo */}
              <h1 className={`text-6xl lg:text-8xl font-black leading-none tracking-tight mb-6 drop-shadow-2xl transition-colors duration-1000 ${
                heroImageIndex === 1 || heroImageIndex === 3 
                  ? 'text-white' 
                  : 'text-[#1f3056]'
              }`}>
                Energía
                <span className={`block mt-2 ${
                  heroImageIndex === 1 || heroImageIndex === 3 
                    ? 'text-[#f9e8b4]' 
                    : 'text-[#2B5C9E]'
                }`}>Cremosa</span>
              </h1>
              
              {/* Descripción Directa con contraste adaptativo */}
              <p className={`text-2xl lg:text-3xl font-bold leading-relaxed mb-8 drop-shadow-lg max-w-lg transition-colors duration-1000 ${
                heroImageIndex === 1 || heroImageIndex === 3 
                  ? 'text-white' 
                  : 'text-[#1f3056]'
              }`}>
                Deliciosa, cremosa y lista en segundos. 
                <span className={heroImageIndex === 1 || heroImageIndex === 3 ? 'text-[#f9e8b4]' : 'text-[#2B5C9E]'}> Sin grumos</span>, 
                solo pura avena colombiana. 🌾
              </p>
              
              {/* CTA Button Grande */}
              <div className="flex gap-4">
                <a 
                  href="#contacto"
                  className="inline-block bg-[#1f3056] hover:bg-[#2B5C9E] text-white text-xl font-black px-10 py-5 rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
                >
                  Pruébala Ahora
                </a>
                <a 
                  href="#producto"
                  className="inline-block bg-white/90 hover:bg-white text-[#1f3056] text-xl font-black px-10 py-5 rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
                >
                  Conocer Más
                </a>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Badges Section - Estilo Oat Haus */}
      <section className="py-12 px-6 bg-white relative overflow-hidden">
        {/* Elemento decorativo de onda superior */}
        <div className="absolute top-0 left-0 w-full h-24 -mt-12">
          <svg className="w-full h-full" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="white"/>
          </svg>
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-black text-[#1f3056] mb-3">
              100% Avena, 0% Compromisos
            </h2>
            <p className="text-lg text-[#4a5568] max-w-2xl mx-auto">
              Todo lo que amas, sin nada de lo que no necesitas
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {/* Badge 1: Sin Gluten */}
            <div className="flex flex-col items-center group hover:scale-110 transition-transform duration-300">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:shadow-2xl transition-shadow">
                <span className="text-4xl">🌾</span>
              </div>
              <p className="text-center text-sm md:text-base font-bold text-[#1f3056]">Sin Gluten</p>
              <p className="text-xs text-[#4a5568]">Certificado</p>
            </div>
            
            {/* Badge 2: 100% Vegano */}
            <div className="flex flex-col items-center group hover:scale-110 transition-transform duration-300">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:shadow-2xl transition-shadow">
                <span className="text-4xl">🌱</span>
              </div>
              <p className="text-center text-sm md:text-base font-bold text-[#1f3056]">100% Vegano</p>
              <p className="text-xs text-[#4a5568]">Plant-Based</p>
            </div>
            
            {/* Badge 3: Sin Azúcar Añadida */}
            <div className="flex flex-col items-center group hover:scale-110 transition-transform duration-300">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:shadow-2xl transition-shadow">
                <span className="text-4xl">🚫</span>
              </div>
              <p className="text-center text-sm md:text-base font-bold text-[#1f3056]">Sin Azúcar</p>
              <p className="text-xs text-[#4a5568]">Añadida</p>
            </div>
            
            {/* Badge 4: Alto en Fibra */}
            <div className="flex flex-col items-center group hover:scale-110 transition-transform duration-300">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:shadow-2xl transition-shadow">
                <span className="text-4xl">💪</span>
              </div>
              <p className="text-center text-sm md:text-base font-bold text-[#1f3056]">Alto en Fibra</p>
              <p className="text-xs text-[#4a5568]">Digestión Sana</p>
            </div>
            
            {/* Badge 5: Ingredientes Simples */}
            <div className="flex flex-col items-center group hover:scale-110 transition-transform duration-300">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:shadow-2xl transition-shadow">
                <span className="text-4xl">✨</span>
              </div>
              <p className="text-center text-sm md:text-base font-bold text-[#1f3056]">Ingredientes</p>
              <p className="text-xs text-[#4a5568]">Simples</p>
            </div>
            
            {/* Badge 6: Sabor Increíble */}
            <div className="flex flex-col items-center group hover:scale-110 transition-transform duration-300">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:shadow-2xl transition-shadow">
                <span className="text-4xl">😋</span>
              </div>
              <p className="text-center text-sm md:text-base font-bold text-[#1f3056]">Sabor</p>
              <p className="text-xs text-[#4a5568]">Increíble</p>
            </div>
          </div>
        </div>
        
        {/* Elemento decorativo de onda inferior */}
        <div className="absolute bottom-0 left-0 w-full h-24 -mb-12">
          <svg className="w-full h-full" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,32L48,42.7C96,53,192,75,288,80C384,85,480,75,576,64C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" fill="white"/>
          </svg>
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
      <section id="recetas" className="py-16 px-6 bg-white relative overflow-hidden">
        {/* Onda decorativa superior */}
        <div className="absolute top-0 left-0 w-full h-32 -mt-16">
          <svg className="w-full h-full" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,64L60,69.3C120,75,240,85,360,80C480,75,600,53,720,48C840,43,960,53,1080,64C1200,75,1320,85,1380,90.7L1440,96L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" fill="white"/>
          </svg>
        </div>
        
        {/* Blobs decorativos de fondo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#2B5C9E] rounded-full blur-3xl animate-blob"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#f9e8b4] rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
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
      <section id="beneficios" className="py-16 px-6 relative overflow-hidden">
        {/* Elementos decorativos de fondo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-[#f9e8b4]/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#2B5C9E]/10 rounded-full blur-3xl animate-float animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#f4e4c1]/20 rounded-full blur-3xl animate-bounce-slow"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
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

      {/* Precio y Compra Section */}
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
      <section id="preguntas" className="py-16 px-6 bg-gradient-to-br from-[#fef4d8] to-[#f9e8b4] relative overflow-hidden">
        {/* Onda decorativa superior */}
        <div className="absolute top-0 left-0 w-full h-32 -mt-16">
          <svg className="w-full h-full" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="url(#gradient-faq)"/>
            <defs>
              <linearGradient id="gradient-faq" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#fef4d8', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#f9e8b4', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Elementos decorativos flotantes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-32 right-20 text-8xl animate-float">🌾</div>
          <div className="absolute bottom-32 left-20 text-7xl animate-bounce-slow animation-delay-2000">🥛</div>
          <div className="absolute top-1/2 right-1/3 text-6xl animate-float animation-delay-4000">✨</div>
        </div>
        
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-7xl font-black text-[#1f3056] mb-4 tracking-tight">
              Got Questions?
            </h2>
            <p className="text-2xl md:text-3xl font-bold text-[#2B5C9E]">
              We got answers 🙌
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Pregunta 1 */}
            <div className="bg-white rounded-3xl p-8 hover-lift shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl font-bold">Q</span>
                </div>
                <h3 className="text-2xl font-black text-[#1f3056] pt-2">
                  ¿Cuánto rinde?
                </h3>
              </div>
              <p className="text-[#4a5568] text-lg leading-relaxed pl-16">
                Un paquete rinde <span className="font-bold text-[#2B5C9E]">~1 litro</span> de cremavena. 
                Perfecto para <span className="font-bold">4 porciones</span> o desayunos familiares 🥣
              </p>
            </div>
            
            {/* Pregunta 2 */}
            <div className="bg-white rounded-3xl p-8 hover-lift shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl font-bold">Q</span>
                </div>
                <h3 className="text-2xl font-black text-[#1f3056] pt-2">
                  ¿Sin grumos?
                </h3>
              </div>
              <p className="text-[#4a5568] text-lg leading-relaxed pl-16">
                <span className="font-bold text-[#2B5C9E]">¡100% sí!</span> Se disuelve completamente en 
                cualquier líquido. Leche, agua, bebidas vegetales... <span className="font-bold">sin grumos garantizado</span> ✨
              </p>
            </div>
            
            {/* Pregunta 3 */}
            <div className="bg-white rounded-3xl p-8 hover-lift shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl font-bold">Q</span>
                </div>
                <h3 className="text-2xl font-black text-[#1f3056] pt-2">
                  ¿Qué tiene adentro?
                </h3>
              </div>
              <p className="text-[#4a5568] text-lg leading-relaxed pl-16">
                <span className="font-bold text-[#2B5C9E]">Avena 100% natural</span> de alta calidad. 
                Sin conservadores artificiales, rica en fibra y proteínas. Simple y deliciosa 🌾
              </p>
            </div>
            
            {/* Pregunta 4 */}
            <div className="bg-white rounded-3xl p-8 hover-lift shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl font-bold">Q</span>
                </div>
                <h3 className="text-2xl font-black text-[#1f3056] pt-2">
                  ¿Fría o caliente?
                </h3>
              </div>
              <p className="text-[#4a5568] text-lg leading-relaxed pl-16">
                <span className="font-bold text-[#2B5C9E]">¡Ambas!</span> Fría en batidos para el verano ❄️ 
                o caliente como avena tradicional 🔥 Se disuelve perfecta en cualquier temperatura.
              </p>
            </div>
            
            {/* Pregunta 5 */}
            <div className="bg-white rounded-3xl p-8 hover-lift shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl font-bold">Q</span>
                </div>
                <h3 className="text-2xl font-black text-[#1f3056] pt-2">
                  ¿Dónde la compro?
                </h3>
              </div>
              <p className="text-[#4a5568] text-lg leading-relaxed pl-16">
                <span className="font-bold text-[#2B5C9E]">Por WhatsApp</span> 📱 usando el botón flotante. 
                Enviamos a toda Colombia. Entrega en 3-5 días. ¡Súper fácil!
              </p>
            </div>
            
            {/* Pregunta 6 */}
            <div className="bg-white rounded-3xl p-8 hover-lift shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl font-bold">Q</span>
                </div>
                <h3 className="text-2xl font-black text-[#1f3056] pt-2">
                  ¿Es vegana?
                </h3>
              </div>
              <p className="text-[#4a5568] text-lg leading-relaxed pl-16">
                <span className="font-bold text-[#2B5C9E]">¡Sí señor!</span> 100% de origen vegetal 🌱 
                Perfecta con bebidas vegetales (almendra, soya, avena). Apta para veganos y vegetarianos.
              </p>
            </div>
          </div>
          
          {/* CTA Final - Estilo Oat Haus */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-3xl p-12 relative overflow-hidden">
              {/* Elementos decorativos */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
              </div>
              
              <div className="relative z-10">
                <p className="text-4xl md:text-5xl font-black text-white mb-4">
                  Still have questions?
                </p>
                <p className="text-xl md:text-2xl text-white/90 mb-8 font-medium">
                  Estamos aquí para ti 💬
                </p>
                <a 
                  href="https://wa.me/5215512345678?text=Hola,%20tengo%20una%20pregunta%20sobre%20Reina%20Cremavena"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-[#1f3056] px-10 py-5 rounded-full hover:bg-[#f4e4c1] transition-all duration-300 transform hover:scale-110 font-black text-xl shadow-2xl"
                >
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Hit Us Up on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-16 px-6 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] relative overflow-hidden">
        {/* Onda decorativa superior */}
        <div className="absolute top-0 left-0 w-full h-32 -mt-16">
          <svg className="w-full h-full" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,64L80,69.3C160,75,320,85,480,85.3C640,85,800,75,960,64C1120,53,1280,43,1360,37.3L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="url(#gradient-contact)"/>
            <defs>
              <linearGradient id="gradient-contact" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#2B5C9E', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#1f3056', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Elementos decorativos con animación */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl animate-blob"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-white rounded-full blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-[#f9e8b4] rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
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
