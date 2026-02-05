'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const privacyFeatures = [
  {
    title: 'On-Device Processing',
    description: 'All AI inference happens locally on the Qualcomm neural engine. Zero cloud dependency.',
  },
  {
    title: 'Encrypted Storage',
    description: 'End-to-end encryption with hardware-backed keys. Your memories stay yours.',
  },
  {
    title: 'No Third Parties',
    description: 'We don\'t sell data, train models on your content, or share with advertisers. Ever.',
  },
  {
    title: 'Open Protocols',
    description: 'Export your data anytime in open formats. No lock-in, complete transparency.',
  },
];

export default function PrivacyBlock() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="privacy" ref={ref} className="relative py-32 px-6 lg:px-8 overflow-hidden">
      {/* Deep blue radial glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-[800px] h-[800px] bg-blue-600/30 rounded-full blur-[200px]"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Privacy Seal */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="relative">
            {/* Outer rotating ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-blue-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{ width: '180px', height: '180px', left: '-15px', top: '-15px' }}
            />
            
            {/* Seal badge */}
            <div className="relative w-[150px] h-[150px] rounded-full bg-gradient-to-br from-blue-600/40 to-blue-800/40 border-2 border-blue-500/50 backdrop-blur-xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">🔒</div>
                <div className="text-xs font-semibold tracking-widest text-blue-300 uppercase">
                  Privacy
                </div>
                <div className="text-xs font-semibold tracking-widest text-blue-300 uppercase">
                  First
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-6">
            Your Data.
            <br />
            <span className="text-white/70">Your Rules.</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            We built OPTIMA on a foundation of privacy and transparency.
            <br />
            No compromises, no backdoors, no exceptions.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {privacyFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:border-blue-500/30 hover:bg-white/10 transition-all duration-500">
                {/* Accent line */}
                <motion.div
                  className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />

                <h3 className="text-2xl font-bold tracking-tight text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-300"
          >
            <span className="text-sm font-semibold tracking-wide">Read our Privacy Policy</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
