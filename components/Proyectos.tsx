'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';

const Proyectos = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const proyectos = [
    {
      id: 1,
      titulo: 'Fitness Gym - landing page',
      descripcion: 'Plataforma completa para gimnasios: calculadora de macronutrientes, gestión de usuarios, control de pagos, y catálogo de ejercicios por máquina.',
      tecnologias: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Firebase'],
      objetivo: 'Gestión empresarial',
      categoria: 'web',
      imagen: '/images/fitnessGym.png',
      github: 'https://fitness-gym-web.vercel.app/',
      demo: 'https://fitness-gym-web.vercel.app/',
    },
    {
      id: 2,
      titulo: 'Alegaia - Sistema de Gestión',
      descripcion: 'Sistema administrativo para despacho profesional con módulos de clientes, expedientes, seguimiento y reportes.',
      tecnologias: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js'],
      objetivo: 'Automatización de procesos',
      categoria: 'web',
      imagen: '/images/alegaia.png',
      github: 'https://despacho-abogados-six.vercel.app/',
      demo: 'https://despacho-abogados-six.vercel.app/',
    },
    {
      id: 3,
      titulo: 'Macc legal - Landing Page',
      descripcion: 'Sistema que toma los datos de una báscula Omron y genera gráficas de evolución de métricas corporales a lo largo del tiempo.',
      tecnologias: ['AppScript', 'Google Sheets', 'HTML', 'CSS', 'JavaScript', 'Chart.js'],
      objetivo: 'Analítica de salud',
      categoria: 'web',
      imagen: '/images/maccLegal.png',
      github: 'https://macc-legal.vercel.app/',
      demo: 'https://macc-legal.vercel.app/',
    },
    {
      id: 4,
      titulo: 'Dojo - Sistema de Gestión',
      descripcion: 'Página web informativa + sistema de gestión de alumnos y pagos integrado con Google Sheets y AppScript.',
      tecnologias: ['HTML', 'CSS', 'JavaScript', 'AppScript', 'Google Sheets'],
      objetivo: 'Presencia online y gestión',
      categoria: 'web',
      imagen: '/images/adminKarate.png',
      github: 'https://script.google.com/macros/s/AKfycbyaWw8Qzsyts_I0gnlAtsGW8_4MbRI2JpGoVE9QCSKMsagdRMLfIEdpuW-_umoVQ3Ea0A/exec',
      demo: 'https://script.google.com/macros/s/AKfycbyaWw8Qzsyts_I0gnlAtsGW8_4MbRI2JpGoVE9QCSKMsagdRMLfIEdpuW-_umoVQ3Ea0A/exec',
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % proyectos.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, proyectos.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % proyectos.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + proyectos.length) % proyectos.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const getVisibleProjects = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % proyectos.length;
      visible.push(proyectos[index]);
    }
    return visible;
  };

  return (
    <section id="proyectos" className="py-20 px-4 bg-gray-50 dark:bg-gray-800/50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900 dark:text-white">
            Proyectos Destacados
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Sistemas web completos que he desarrollado para resolver problemas reales
          </p>
        </motion.div>

        <div className="relative">
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Anterior"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Siguiente"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="grid md:grid-cols-3 gap-6 px-12">
            {getVisibleProjects().map((proyecto, idx) => (
              <motion.div
                key={`${proyecto.id}-${currentIndex}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <img
                    src={proyecto.imagen}
                    alt={proyecto.titulo}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                    {proyecto.titulo}
                  </h3>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {proyecto.descripcion}
                    </p>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {proyecto.tecnologias.slice(0, 3).map((tech) => (
                      <li key={tech} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <FiCheckCircle className="text-green-500" size={16} />
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={proyecto.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:gap-3 transition-all"
                  >
                    Ver página <FiArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {proyectos.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(idx);
                  setTimeout(() => setIsAutoPlaying(true), 10000);
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex
                    ? 'w-8 bg-blue-600'
                    : 'w-2 bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Proyectos;