'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useForm, ValidationError } from '@formspree/react';
import { FiMail, FiBriefcase, FiPhone, FiArrowRight } from 'react-icons/fi';

const Contacto = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Reemplaza "xeedbyyv" con tu hashid real de Formspree
  const [state, handleSubmit] = useForm("xeedbyyv");

  const contactos = [
    {
      icon: FiMail,
      titulo: 'Email',
      info: 'alonso.mtz.ing@gmail.com',
      link: 'mailto:alonso.mtz.ing@gmail.com',
    },
    {
      icon: FiBriefcase,
      titulo: 'LinkedIn',
      info: 'linkedin.com/in/alonsomtz',
      link: 'https://linkedin.com/in/alonsomtz',
    },
    {
      icon: FiPhone,
      titulo: 'Teléfono',
      info: '+52 442 136 0701',
      link: 'tel:+524421360701',
    },
  ];

  if (state.succeeded) {
    return (
      <footer id="contacto" className="py-20 px-4 bg-gray-900 dark:bg-black text-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">¡Mensaje enviado!</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full mb-6" />
            <p className="text-gray-300 text-lg">
              Gracias por contactarme. Te responderé muy pronto.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-8 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              Enviar otro mensaje
            </button>
          </motion.div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="contacto" className="py-20 px-4 bg-gray-900 dark:bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            ¿Hablamos?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Estoy abierto a colaboraciones, proyectos freelance o simplemente para conectar
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold mb-4">Contáctame directamente</h3>
            <div className="space-y-4">
              {contactos.map((contacto, index) => (
                <a
                  key={index}
                  href={contacto.link}
                  target={contacto.link.startsWith('http') ? '_blank' : '_self'}
                  rel={contacto.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-colors group"
                >
                  <contacto.icon className="text-2xl text-blue-400" size={24} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-400">{contacto.titulo}</p>
                    <p className="text-gray-200 group-hover:text-blue-400 transition-colors">
                      {contacto.info}
                    </p>
                  </div>
                  <FiArrowRight className="text-gray-500 group-hover:text-blue-400 transition-colors" size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-gray-800/50 rounded-2xl p-6"
          >
            <h3 className="text-2xl font-semibold mb-4">Envíame un mensaje</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="nombre" className="block text-sm text-gray-400 mb-1">
                  Nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  required
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Tu nombre"
                  disabled={state.submitting}
                />
                <ValidationError 
                  prefix="Nombre" 
                  field="nombre"
                  errors={state.errors}
                  className="text-red-400 text-sm mt-1"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="tu@email.com"
                  disabled={state.submitting}
                />
                <ValidationError 
                  prefix="Email" 
                  field="email"
                  errors={state.errors}
                  className="text-red-400 text-sm mt-1"
                />
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm text-gray-400 mb-1">
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  rows={4}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="¿En qué puedo ayudarte?"
                  disabled={state.submitting}
                />
                <ValidationError 
                  prefix="Mensaje" 
                  field="mensaje"
                  errors={state.errors}
                  className="text-red-400 text-sm mt-1"
                />
              </div>

              <button
                type="submit"
                disabled={state.submitting}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.submitting ? 'Enviando...' : 'Enviar mensaje'}
              </button>

              {state.errors && Object.keys(state.errors).length > 0 && (
                <p className="text-red-400 text-sm text-center">
                  Por favor corrige los errores arriba.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500"
        >
          <p>© {new Date().getFullYear()} Alonso Martínez. Todos los derechos reservados.</p>
          <p className="mt-1">
            Desarrollado con Next.js, TypeScript y Tailwind CSS
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Contacto;