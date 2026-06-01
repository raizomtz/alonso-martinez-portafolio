'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Experiencia = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiencias = [
    {
      empresa: 'Satori Tech',
      puesto: 'iOS Developer',
      fecha: 'Oct 2024 - Oct 2025',
      logros: [
        'Resolución de bugs e implementación de nuevas features en múltiples apps iOS',
        'Definición de arquitectura y selección de librerías con el equipo',
        'Despliegue en TestFlight y App Store',
        'Pruebas unitarias y de UI con XCTest',
        'Metodología Agile Scrum con ClickUp',
      ],
    },
    {
      empresa: 'Megatransporte',
      puesto: 'iOS Developer',
      fecha: 'Jun 2023 - May 2024',
      logros: [
        'Portación exitosa de 2 apps Android → iOS con funcionalidad completa',
        'Uso de SQL y PHP para APIs y backend',
        'Documentación técnica y control de versiones con GitHub y Jira',
      ],
    },
    {
      empresa: 'Grupo Pakar',
      puesto: 'iOS Developer',
      fecha: 'Feb 2023 - Jun 2023',
      logros: [
        'Portación de apps Android a iOS',
        'Desarrollo de APIs con PHP y gestión de bases de datos SQL',
        'Colaboración en documentación y uso de GitHub',
      ],
    },
    {
      empresa: 'Tata Consultancy Services',
      puesto: 'IT Trainee',
      fecha: 'Jun 2022 - Jun 2023',
      logros: [
        'Entrenamiento en Swift y Java',
        'Implementación de reportes en proyecto REFINITIV con PLSGI',
        'Participación en 100% de daily scrums',
      ],
    },
  ];

  return (
    <section id="experiencia" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900 dark:text-white">
            Experiencia Profesional
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            3 años de experiencia en desarrollo iOS y soluciones web
          </p>
        </motion.div>

        {/* Línea de tiempo */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Línea vertical (solo desktop) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-blue-300 dark:bg-blue-700" />

          {experiencias.map((exp, index) => (
            <motion.div
              key={exp.empresa}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative md:flex md:items-center md:mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Contenido */}
              <div className="md:w-1/2 md:px-8 mb-6 md:mb-0">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex flex-wrap justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                      {exp.puesto}
                    </h3>
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                      {exp.fecha}
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-3">
                    {exp.empresa}
                  </h4>
                  <ul className="space-y-2">
                    {exp.logros.map((logro, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                        <span className="text-blue-500 mt-1">▹</span>
                        <span className="text-sm leading-relaxed">{logro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Punto en la línea (solo desktop) */}
              <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experiencia;