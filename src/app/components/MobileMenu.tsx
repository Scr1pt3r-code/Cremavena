'use client';

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function MobileMenu({ isOpen, setIsOpen }: MobileMenuProps) {
  const menuItems = [
    { href: '#producto', label: 'Producto' },
    { href: '#beneficios', label: 'Beneficios' },
    { href: '#recetas', label: 'Recetas' },
    { href: '#comprar', label: '¿Cómo Comprar?' },
    { href: '#preguntas', label: 'FAQ' }
  ];

  const handleItemClick = (href: string) => {
    const element = document.getElementById(href.substring(1));
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <img 
                src="/Logo.png" 
                alt="Cremavena Logo" 
                className="h-14 w-auto object-contain"
              />
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <svg className="w-6 h-6 text-[#1f3056]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Menu Items */}
          <nav className="space-y-4">
            {menuItems.map((item, index) => (
              <button
                key={item.href}
                onClick={() => handleItemClick(item.href)}
                className="block w-full text-left py-3 px-4 rounded-xl text-[#1f3056] hover:bg-[#f9e8b4] hover:text-[#2B5C9E] transition-all duration-200 font-semibold"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </button>
            ))}
          </nav>
          
          {/* Contact Info */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h4 className="text-[#1f3056] font-semibold mb-4">Contacto</h4>
            <div className="space-y-3 text-sm text-[#4a5568]">
              <div className="flex items-center space-x-3">
                <span>📧</span>
                <span>info@reinacremavena.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <span>📞</span>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <span>📍</span>
                <span>Ciudad, País</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
