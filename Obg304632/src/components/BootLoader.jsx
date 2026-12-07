import React, { useEffect, useState } from 'react';
import { Clapperboard } from 'lucide-react';

const BootLoader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
 
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 15); // 1.5 segundos aprox para llegar al 100%

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-vh-100 w-100 d-flex flex-column align-items-center justify-content-center" 
         style={{ backgroundColor: '#000000', position: 'fixed', top: 0, left: 0, zIndex: 9999 }}>
      
      {/* Contenedor principal con animación de entrada */}
      <div className="text-center" style={{ animation: 'fadeIn 0.8s ease-out' }}>
        
        {/* Logo con pulso sutil */}
        <div className="mb-4 d-inline-block" style={{ animation: 'pulse-red 2s infinite' }}>
          <Clapperboard color="#E50914" size={80} strokeWidth={1.5} />
        </div>

        {/* Título Estilo Netflix */}
        <h1 className="fw-bold mb-1" style={{ 
          color: '#E50914', 
          letterSpacing: '6px', 
          fontSize: '2.5rem',
          textShadow: '0 0 20px rgba(229, 9, 20, 0.3)' 
        }}>
          MOVIELIST
        </h1>
        
        <p className="text-muted small text-uppercase fw-light mb-5" style={{ letterSpacing: '3px' }}>
          Preparando tu próxima historia...
        </p>

        {/* Barra de progreso minimalista */}
        <div className="mx-auto" style={{ width: '240px' }}>
          <div className="d-flex justify-content-between mb-1" style={{ fontSize: '11px' }}>
            <span className="text-muted fw-bold">CARGANDO</span>
            <span className="text-white fw-bold">{progress}%</span>
          </div>
          
          <div className="progress" style={{ 
            height: '3px', 
            backgroundColor: '#333', 
            borderRadius: '0', 
            overflow: 'visible' 
          }}>
            <div 
              className="progress-bar" 
              style={{ 
                width: `${progress}%`, 
                backgroundColor: '#E50914',
                transition: 'width 0.1s linear',
                boxShadow: '0 0 15px #E50914'
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Estilos específicos para las animaciones */}
      <style>{`
        @keyframes pulse-red {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        body { background-color: #000 !important; }
      `}</style>
    </div>
  );
};

export default BootLoader;