'use client';

import { Link as ScrollLink } from 'react-scroll';
import { motion } from 'framer-motion';
import CarouselDevices from './ui/CarouselDevices';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Columna izquierda - Texto */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              Transformo ideas en{' '}
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                soluciones digitales
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-6">
              iOS Developer especializado en aplicaciones nativas y sistemas web de alto rendimiento.
              <span className="font-semibold text-blue-600 dark:text-blue-400"> 3+ años</span> creando
              experiencias que generan resultados.
            </p>

            {/* Estadísticas rápidas */}
            <div className="flex gap-6 mb-8">
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">3+</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Años de experiencia</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">10+</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Proyectos completados</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">100%</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Compromiso</p>
              </div>
            </div>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-4">
              <ScrollLink
                to="proyectos"
                smooth={true}
                duration={500}
                offset={-64}
                className="cursor-pointer px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl text-center"
              >
                Ver mis proyectos
              </ScrollLink>
              <a
                href="mailto:alonso.mtz.ing@gmail.com"
                className="px-8 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-all text-center"
              >
                Contactar
              </a>
            </div>
          </motion.div>

          {/* Columna derecha - Carrusel de dispositivos */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CarouselDevices />
          </motion.div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer">
        <svg
          className="w-6 h-6 text-gray-400 dark:text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;