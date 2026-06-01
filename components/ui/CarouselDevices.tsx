'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

type DeviceView = 'terminal' | 'desktop';

const CarouselDevices = () => {
  const [activeView, setActiveView] = useState<DeviceView>('terminal');
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setActiveView((prev) => (prev === 'terminal' ? 'desktop' : 'terminal'));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex items-center justify-center min-h-[500px]">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={activeView}
          custom={direction}
          initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
          transition={{ duration: 0.5 }}
          className="absolute w-full flex justify-center"
        >
          <div className="animate-float">
            {activeView === 'terminal' ? (
              <div className="relative w-full max-w-2xl">
                <Image
                  src="/images/terminal-2.png"
                  alt="Terminal de código"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                  priority
                />
              </div>
            ) : (
              <div className="relative w-full max-w-3xl">
                <Image
                  src="/images/devices_both.png"
                  alt="Computadora de escritorio"
                  width={700}
                  height={450}
                  className="w-full h-auto"
                />
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default CarouselDevices;