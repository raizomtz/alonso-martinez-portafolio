'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Perfil = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const hardSkills = {
    iOS: ['Swift', 'SwiftUI', 'Objective‑C', 'UIKit', 'XCTest', 'CocoaPods', 'SPM'],
    Arquitectura: ['MVVM', 'MVC', 'MVP', 'VIPER'],
    Web: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Firebase'],
    Herramientas: ['Git', 'GitHub', 'Jira', 'ClickUp', 'TestFlight', 'App Store Connect'],
    'Backend / Otros': ['Firebase', 'SQL', 'PHP', 'REST APIs'],
  };

  const softSkills = [
    'Comunicación',
    'Pensamiento crítico',
    'Adaptabilidad',
    'Atención al detalle',
    'Aprendizaje continuo',
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section
      id="perfil"
      className="py-20 px-4 bg-gray-50 dark:bg-gray-800/50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Título de sección */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">
            Perfil Profesional
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-12"
        >
          {/* Columna izquierda: Texto + Soft Skills */}
          <div className="space-y-6">
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                Sobre mí
              </h3>
              <div className="space-y-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  Soy Ingeniero en Sistemas con <span className="font-semibold text-blue-600 dark:text-blue-400">3 años de experiencia profesional</span> en desarrollo iOS (Swift, SwiftUI, Objective‑C). He trabajado en apps para transporte, logística y consultoría.
                </p>
                <p>
                  Además, he construido <span className="font-semibold text-blue-600 dark:text-blue-400">sistemas completos con React y Next.js</span>: gestión de despachos, calculadora de macronutrientes para un gimnasio, control de pagos y usuarios, y páginas para escuelas de karate y paseo de perros.
                </p>
                <p>
                  Me gusta resolver problemas con lógica clara, código limpio y entregar valor rápido.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Columna derecha: Hard Skills */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
              Hard Skills
            </h3>
            <div className="space-y-5">
              {Object.entries(hardSkills).map(([category, skills]) => (
                <div key={category}>
                  <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md text-sm font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Perfil;