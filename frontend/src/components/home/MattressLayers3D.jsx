import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { mattressLayers } from '../../data/mock';

const LayerCard = ({ layer, index, progress }) => {
  const y = useTransform(
    progress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [100 * (index + 1), 50 * index, 30 * index, 20 * index, 10 * index, 0]
  );
  
  const opacity = useTransform(
    progress,
    [0.1 * index, 0.1 * index + 0.2, 1],
    [0, 1, 1]
  );

  const scale = useTransform(
    progress,
    [0.1 * index, 0.1 * index + 0.3, 1],
    [0.8, 1, 1]
  );

  return (
    <motion.div
      style={{ y, opacity, scale }}
      className="relative"
    >
      <div
        className="h-16 rounded-xl flex items-center justify-between px-6 shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${layer.color}20 0%, ${layer.color}40 100%)`,
          border: `1px solid ${layer.color}50`,
          backdropFilter: 'blur(10px)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-8 h-8 rounded-lg"
            style={{ backgroundColor: layer.color }}
          />
          <div>
            <h4 className="text-white font-semibold">{layer.name}</h4>
            <p className="text-gray-400 text-sm">{layer.description}</p>
          </div>
        </div>
        <div
          className="px-3 py-1 rounded-full text-xs font-medium"
          style={{
            backgroundColor: `${layer.color}30`,
            color: layer.color,
          }}
        >
          Layer {index + 1}
        </div>
      </div>
    </motion.div>
  );
};

const MattressLayers3D = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      ref={containerRef}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #030014 0%, #0a0a1a 100%)' }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.5], [0, 0.5]),
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <motion.span
              className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(236,72,153,0.2) 100%)',
                border: '1px solid rgba(139,92,246,0.3)',
              }}
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                Advanced Technology
              </span>
            </motion.span>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              5-Layer{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                Premium Construction
              </span>
            </h2>

            <p className="text-gray-400 text-lg mb-8">
              Each SN Mattress is engineered with 5 distinct layers, working together to provide
              unmatched comfort, support, and durability. Scroll to explore each layer.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Comfort Layers', value: '3' },
                { label: 'Support Core', value: '2' },
                { label: 'Total Height', value: 'Up to 8"' },
                { label: 'Density', value: 'HR 40+' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                    {item.value}
                  </p>
                  <p className="text-gray-500 text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Animated Layers */}
          <div className="relative">
            <div className="space-y-4">
              {mattressLayers.map((layer, index) => (
                <LayerCard
                  key={index}
                  layer={layer}
                  index={index}
                  progress={scrollYProgress}
                />
              ))}
            </div>

            {/* Connection Lines */}
            <svg
              className="absolute left-0 top-0 w-full h-full pointer-events-none"
              style={{ zIndex: -1 }}
            >
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              <motion.line
                x1="20"
                y1="0"
                x2="20"
                y2="100%"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="5,5"
                style={{
                  pathLength: scrollYProgress,
                }}
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MattressLayers3D;
