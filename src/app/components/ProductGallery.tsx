'use client';

import { useState } from 'react';

interface ProductImage {
  src: string;
  alt: string;
  title: string;
  description: string;
}

export function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(0);

  const productImages: ProductImage[] = [
    {
      src: '/Logo.png',
      alt: 'Reina Cremavena Casera - Empaque Premium',
      title: 'Empaque Premium',
      description: 'Diseño elegante que garantiza frescura'
    },
    {
      src: '/Muestras2.png',
      alt: 'Cremavena lista para disfrutar',
      title: 'Lista para Disfrutar',
      description: 'Textura cremosa y deliciosa'
    },
    {
      src: '/Logo.png',
      alt: 'Reina Cremavena - Producto',
      title: 'Calidad Certificada',
      description: '100% natural, sin grumos'
    }
  ];

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  return (
    <section id="galeria" className="py-16 px-6 bg-gradient-to-br from-[#fef4d8] to-[#f9e8b4]">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1f3056] mb-6">Galería del Producto</h2>
          <p className="text-xl text-[#4a5568] max-w-2xl mx-auto">
            Descubre cada detalle de Reina Cremavena
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Slider Principal */}
          <div className="relative bg-white rounded-3xl p-6 shadow-2xl mb-6">
            {/* Imagen Principal */}
            <div className="aspect-[4/3] max-h-72 bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] rounded-2xl flex items-center justify-center overflow-hidden p-6 relative">
              <img
                src={productImages[selectedImage].src}
                alt={productImages[selectedImage].alt}
                className="w-full max-w-xs h-auto object-contain animate-fade-in-up drop-shadow-2xl"
              />
              
              {/* Botón Anterior */}
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#2B5C9E] p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              {/* Botón Siguiente */}
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#2B5C9E] p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              {/* Indicador de imagen */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 px-3 py-1.5 rounded-full">
                <span className="text-[#1f3056] font-bold text-xs">
                  {selectedImage + 1} / {productImages.length}
                </span>
              </div>
            </div>
            
            {/* Información de la imagen */}
            <div className="text-center mt-4">
              <h3 className="text-xl font-bold text-[#1f3056] mb-1">
                {productImages[selectedImage].title}
              </h3>
              <p className="text-[#4a5568] text-base">
                {productImages[selectedImage].description}
              </p>
            </div>
          </div>

          {/* Thumbnails - 3 imágenes */}
          <div className="grid grid-cols-3 gap-3">
            {productImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative aspect-square rounded-2xl overflow-hidden transition-all duration-300 ${
                  selectedImage === index
                    ? 'ring-4 ring-[#2B5C9E] transform scale-105 shadow-2xl'
                    : 'hover:transform hover:scale-105 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="w-full h-full bg-gradient-to-br from-[#f9e8b4] to-[#f4e4c1] flex items-center justify-center p-4">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-contain"
                  />
                </div>
                {selectedImage === index && (
                  <div className="absolute inset-0 bg-[#2B5C9E]/20 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <span className="text-[#2B5C9E] text-2xl">✓</span>
                    </div>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1f3056]/90 to-transparent p-2">
                  <p className="text-white text-xs font-bold text-center">{image.title}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Información destacada del producto */}
          <div className="mt-8 bg-gradient-to-br from-[#2B5C9E] to-[#1f3056] rounded-3xl p-6 md:p-8 text-white">
            <div className="text-center mb-6">
              <h4 className="text-2xl font-bold mb-2">¿Por Qué Elegir Reina Cremavena?</h4>
              <p className="text-lg text-white/90">La diferencia está en cada detalle</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl">✓</span>
                </div>
                <h5 className="font-bold text-base mb-1">Sin Grumos</h5>
                <p className="text-white/80 text-sm">Dissolución perfecta garantizada</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl">📦</span>
                </div>
                <h5 className="font-bold text-base mb-1">Empaque Premium</h5>
                <p className="text-white/80 text-sm">Frescura conservada por más tiempo</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl">🌾</span>
                </div>
                <h5 className="font-bold text-base mb-1">100% Natural</h5>
                <p className="text-white/80 text-sm">Avena de la más alta calidad</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
