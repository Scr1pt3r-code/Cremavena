'use client';

import { useState } from 'react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Form data:', formData);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md rounded-3xl p-8 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-white font-semibold">
              Nombre Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"
              placeholder="Tu nombre completo"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="text-white font-semibold">
              Correo Electrónico *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"
              placeholder="tu@email.com"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="phone" className="text-white font-semibold">
              Teléfono
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"
              placeholder="+1 (555) 123-4567"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="subject" className="text-white font-semibold">
              Asunto *
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"
            >
              <option value="" className="text-gray-800">Selecciona un asunto</option>
              <option value="informacion-producto" className="text-gray-800">Información del producto</option>
              <option value="distribucion" className="text-gray-800">Distribución</option>
              <option value="calidad" className="text-gray-800">Control de calidad</option>
              <option value="sugerencias" className="text-gray-800">Sugerencias</option>
              <option value="otros" className="text-gray-800">Otros</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-white font-semibold">
            Mensaje *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all resize-none"
            placeholder="Escribe tu mensaje aquí..."
          />
        </div>

        {submitStatus === 'success' && (
          <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-4 text-green-100">
            <div className="flex items-center space-x-2">
              <span className="text-xl">✅</span>
              <span>¡Mensaje enviado con éxito! Te responderemos pronto.</span>
            </div>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-4 text-red-100">
            <div className="flex items-center space-x-2">
              <span className="text-xl">❌</span>
              <span>Error al enviar el mensaje. Por favor, intenta nuevamente.</span>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#d4af37] text-[#1a365d] py-4 px-8 rounded-xl font-bold text-lg hover:bg-[#b8941f] transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-[#1a365d] border-t-transparent"></div>
              <span>Enviando...</span>
            </div>
          ) : (
            'Enviar Mensaje'
          )}
        </button>
      </form>

      {/* Contact Information */}
      <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white">
          <div className="text-3xl mb-3">📧</div>
          <h3 className="font-semibold mb-2">Email</h3>
          <p className="text-gray-200">info@reinacremavena.com</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white">
          <div className="text-3xl mb-3">📞</div>
          <h3 className="font-semibold mb-2">Teléfono</h3>
          <p className="text-gray-200">+1 (555) 123-4567</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white">
          <div className="text-3xl mb-3">📍</div>
          <h3 className="font-semibold mb-2">Ubicación</h3>
          <p className="text-gray-200">Ciudad, País</p>
        </div>
      </div>
    </div>
  );
}
