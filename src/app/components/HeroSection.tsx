import { ArrowRight, Sparkles, Zap, TrendingUp, Star } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';

const schools = [
  { 
    name: 'Fashion', 
    color: '#FF9A9E',
    headline: 'Build a portfolio that gets noticed by top design houses.'
  },
  { 
    name: 'Aviation', 
    color: '#A78BFA',
    headline: 'Train for international airline standards.'
  },
  { 
    name: 'Hospitality', 
    color: '#FF6B6B',
    headline: 'Master world-class service standards for luxury hotels worldwide.'
  },
  { 
    name: 'Logistics', 
    color: '#FFC896',
    headline: 'Master the know-how used by global supply chain companies across their operations.'
  }
];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSchool, setActiveSchool] = useState<number | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
      style={{
        background: '#FEFDFB',
      }}
    >
      {/* Multi-Layer Animated Gradient Background */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(255, 107, 107, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 154, 158, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(167, 139, 250, 0.12) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(255, 154, 158, 0.15) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(167, 139, 250, 0.12) 0%, transparent 50%), radial-gradient(circle at 60% 20%, rgba(255, 107, 107, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(255, 107, 107, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 154, 158, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(167, 139, 250, 0.12) 0%, transparent 50%)',
            ]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </motion.div>

      {/* Dynamic Mesh Grid */}
      <motion.div 
        className="absolute inset-0 opacity-[0.03]"
        style={{ y: y1 }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255, 107, 107, 0.4)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </motion.div>

      {/* Floating Orbs - More Dynamic */}
      <motion.div
        className="absolute top-[15%] right-[10%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 107, 107, 0.2) 0%, rgba(255, 154, 158, 0.1) 40%, transparent 70%)',
          filter: 'blur(60px)',
          y: y2,
        }}
        animate={{
          x: [0, 80, 0],
          y: [0, -50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(167, 139, 250, 0.25) 0%, rgba(229, 222, 255, 0.15) 40%, transparent 70%)',
          filter: 'blur(70px)',
        }}
        animate={{
          x: [0, -60, 0],
          y: [0, 60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      <motion.div
        className="absolute top-[45%] left-[35%] w-[450px] h-[450px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 200, 150, 0.18) 0%, rgba(255, 220, 180, 0.08) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          x: [0, 40, 0],
          y: [0, -35, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      {/* Geometric Shapes - More Variety */}
      <motion.div
        className="absolute top-[20%] right-[12%] w-80 h-80 pointer-events-none opacity-[0.04]"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="w-full h-full border-[4px] border-orange-400 rounded-[60px] transform rotate-45" />
      </motion.div>

      <motion.div
        className="absolute top-[60%] right-[25%] w-64 h-64 pointer-events-none opacity-[0.05]"
        animate={{
          rotate: [0, -360],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,5 95,95 5,95" fill="none" stroke="rgba(255, 107, 107, 0.3)" strokeWidth="2" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-[25%] left-[15%] w-56 h-56 pointer-events-none opacity-[0.06]"
        animate={{
          rotate: [0, 360],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="w-full h-full border-[3px] border-purple-400 rounded-full" style={{ borderStyle: 'dashed' }} />
      </motion.div>

      {/* Floating Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${
              i % 3 === 0 ? '#FF6B6B' : i % 3 === 1 ? '#A78BFA' : '#FF9A9E'
            }, ${i % 3 === 0 ? '#FF9A9E' : i % 3 === 1 ? '#E5DEFF' : '#FFC9C9'})`,
            left: `${15 + (i * 7)}%`,
            top: `${20 + (i * 6)}%`,
            boxShadow: `0 0 20px ${i % 3 === 0 ? 'rgba(255, 107, 107, 0.5)' : i % 3 === 1 ? 'rgba(167, 139, 250, 0.5)' : 'rgba(255, 154, 158, 0.5)'}`,
          }}
          animate={{
            y: [0, -100 - i * 10, 0],
            x: [0, (i % 2 === 0 ? 30 : -30), 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 8 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Premium Noise Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Top Right - Enhanced Glassmorphism Badge */}
      <motion.div
        initial={{ opacity: 0, y: -30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 200 }}
        className="absolute top-8 right-8 z-20"
      >
        <motion.div
          whileHover={{ scale: 1.05, y: -4 }}
          style={{
            background: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(24px)',
            border: '1.5px solid rgba(255, 255, 255, 0.8)',
            borderRadius: '20px',
            padding: '14px 24px',
            boxShadow: '0 12px 40px rgba(255, 107, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <motion.div
              className="w-2.5 h-2.5 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #FF6B6B, #FF9A9E)',
              }}
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(255, 107, 107, 0.7)',
                  '0 0 0 8px rgba(255, 107, 107, 0)',
                  '0 0 0 0 rgba(255, 107, 107, 0)'
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8125rem',
                fontWeight: '600',
                color: 'rgba(0, 0, 0, 0.75)',
                letterSpacing: '0.01em',
              }}
            >
              Admissions Open 2025
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Service Highlight Card */}
      <motion.div
        initial={{ opacity: 0, y: -40, x: 20 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 1.2, delay: 0.5, type: "spring", stiffness: 100 }}
        className="absolute top-32 right-12 z-20"
      >
        <motion.div
          whileHover={{ y: -8, scale: 1.03 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.95) 100%)',
            backdropFilter: 'blur(40px) saturate(180%)',
            border: '2px solid rgba(255, 107, 107, 0.15)',
            borderRadius: '20px',
            padding: '28px 32px',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.12), 0 12px 30px rgba(255, 107, 107, 0.2), inset 0 2px 0 rgba(255, 255, 255, 1), inset 0 0 60px rgba(255, 107, 107, 0.03)',
            minWidth: '260px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Top Accent Line */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255, 107, 107, 0.4) 50%, transparent 100%)',
            }}
          />

          {/* Title */}
          <div 
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.6875rem',
              fontWeight: '800',
              color: 'rgba(0, 0, 0, 0.5)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Schools
          </div>

          {/* List Items */}
          <div className="space-y-3">
            {schools.map((school, index) => (
              <motion.div
                key={school.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.08 }}
                onMouseEnter={() => setActiveSchool(index)}
                onMouseLeave={() => setActiveSchool(null)}
                whileHover={{ 
                  x: 6,
                  backgroundColor: 'rgba(255, 107, 107, 0.06)',
                }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9375rem',
                  fontWeight: '600',
                  color: 'rgba(0, 0, 0, 0.85)',
                  letterSpacing: '-0.01em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px 10px',
                  borderRadius: '10px',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'pointer',
                }}
              >
                <div 
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${school.color}, ${school.color}dd)`,
                    boxShadow: `0 0 10px ${school.color}99, 0 0 20px ${school.color}66`,
                    flexShrink: 0,
                  }}
                />
                <span>School of {school.name}</span>
              </motion.div>
            ))}
          </div>

          {/* Subtle Bottom Accent */}
          <div 
            className="mt-5 pt-5"
            style={{
              borderTop: '1.5px solid rgba(0, 0, 0, 0.06)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.6875rem',
                fontWeight: '700',
                color: 'rgba(0, 0, 0, 0.4)',
                letterSpacing: '0.04em',
                textAlign: 'center',
                textTransform: 'uppercase',
              }}
            >
              4 Professional Schools
            </div>
          </div>

          {/* Corner Glow Effect */}
          <div
            className="absolute -top-10 -right-10 w-32 h-32 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 107, 0.15) 0%, transparent 70%)',
              filter: 'blur(30px)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Main Content Container */}
      <motion.div 
        className="relative z-10 w-full px-8 md:px-16 lg:px-24 py-24 max-w-[1600px] mx-auto"
        style={{ scale, opacity }}
      >
        
        {/* Content Wrapper - Asymmetric Layout */}
        <div className="flex flex-col justify-between min-h-[70vh] max-w-[1300px]">
          
          {/* Top Section - Problem Statement & CTA */}
          <div className="space-y-8 max-w-[680px] relative">
            
            {/* Decorative Icon */}
            <motion.div
              initial={{ opacity: 0, rotate: -180, scale: 0 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.1, type: "spring" }}
              className="absolute -left-16 top-0 hidden lg:block"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Zap className="w-10 h-10" style={{ color: '#FF6B6B', opacity: 0.3 }} />
              </motion.div>
            </motion.div>

            {/* Small Top Headline - Problem Focused */}
            <motion.h2
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 50 }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.25rem, 2.2vw, 1.75rem)',
                fontWeight: '700',
                color: 'rgba(0, 0, 0, 0.9)',
                lineHeight: '1.3',
                letterSpacing: '-0.03em',
              }}
            >
              Most graduates struggle to land<br/>
              <span style={{
                background: 'linear-gradient(135deg, #FF6B6B 0%, #FF9A9E 50%, #A78BFA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                industry jobs. We fix that.
              </span>
            </motion.h2>

            {/* Supporting Paragraph with Glassmorphism */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, type: "spring" }}
              style={{
                background: 'rgba(255, 255, 255, 0.6)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                borderRadius: '24px',
                padding: '32px 36px',
                boxShadow: '0 8px 32px rgba(255, 107, 107, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
                  fontWeight: '400',
                  color: 'rgba(0, 0, 0, 0.7)',
                  lineHeight: '1.7',
                  letterSpacing: '0.005em',
                }}
              >
                At <strong style={{ fontWeight: '700', color: 'rgba(0, 0, 0, 0.85)' }}>India Learns</strong>, we teach you the exact skills that Airlines, Fashion Brands, 
                Logistics Hubs, and Hotels are hiring for <em style={{ fontStyle: 'normal', color: '#FF6B6B', fontWeight: '600' }}>right now</em>. 
                <br/><br/>
                <span style={{ opacity: 0.8 }}>270 days. Real industry mentors. Guaranteed placement support.</span>
              </p>
            </motion.div>

            {/* CTA Group - Enhanced */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, type: "spring" }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8585 100%)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '100px',
                  padding: '20px 44px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1rem',
                  fontWeight: '700',
                  letterSpacing: '-0.01em',
                  cursor: 'pointer',
                  boxShadow: '0 16px 48px rgba(255, 107, 107, 0.4), 0 4px 12px rgba(255, 107, 107, 0.2)',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-white opacity-0"
                  whileHover={{ opacity: 0.15 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">Apply for Admission</span>
                <ArrowRight className="w-5 h-5 relative z-10" />
              </motion.button>

              <motion.div
                whileHover={{ x: 5 }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  color: 'rgba(0, 0, 0, 0.5)',
                  letterSpacing: '0.01em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Star className="w-4 h-4" style={{ fill: '#FF6B6B', color: '#FF6B6B' }} />
                <span>Reviewed in 48 hours</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Section - Massive Studio Name */}
          <div className="mt-auto relative">
            
            {/* Dynamic Carousel Headline - Typography as Art */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, type: "spring", stiffness: 50 }}
              className="relative"
              style={{
                marginTop: activeSchool !== null ? '4rem' : '5rem',
                transition: 'margin-top 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Outline Text Layer */}
              <motion.h1
                className="absolute top-0 left-0"
                key={`outline-${activeSchool}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.5, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: activeSchool !== null ? 'clamp(2.5rem, 7vw, 5.5rem)' : 'clamp(3rem, 9vw, 7rem)',
                  fontWeight: activeSchool !== null ? '900' : '300',
                  color: 'transparent',
                  lineHeight: '1.05',
                  letterSpacing: '-0.04em',
                  textTransform: 'uppercase',
                  WebkitTextStroke: '2px rgba(255, 107, 107, 0.15)',
                  transform: 'translate(6px, 6px)',
                  maxWidth: '1100px',
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {activeSchool !== null ? schools[activeSchool].headline : (
                  <>
                    THE GOLD STANDARD<br/>FOR MODERN CAREERS
                  </>
                )}
              </motion.h1>

              {/* Main Text Layer - Animated */}
              <motion.h1
                key={`main-${activeSchool}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: activeSchool !== null ? 'clamp(2.5rem, 7vw, 5.5rem)' : 'clamp(3rem, 9vw, 7rem)',
                  fontWeight: activeSchool !== null ? '900' : '300',
                  background: activeSchool !== null 
                    ? `linear-gradient(135deg, ${schools[activeSchool].color} 0%, rgba(0, 0, 0, 0.85) 60%)`
                    : 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.8) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: '1.05',
                  letterSpacing: '-0.04em',
                  marginBottom: '1.5rem',
                  position: 'relative',
                  maxWidth: '1100px',
                  textTransform: 'uppercase',
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {activeSchool !== null ? schools[activeSchool].headline : (
                  <>
                    THE GOLD STANDARD<br/>FOR <span style={{ fontWeight: '900' }}>MODERN CAREERS</span>
                  </>
                )}
              </motion.h1>

              {/* Sub Label - Enhanced */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="flex items-center gap-4 flex-wrap"
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.75)',
                    backdropFilter: 'blur(12px)',
                    border: '1.5px solid rgba(255, 255, 255, 0.6)',
                    borderRadius: '100px',
                    padding: '12px 24px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 6px 20px rgba(255, 107, 107, 0.12)',
                  }}
                >
                  <Sparkles className="w-4 h-4" style={{ color: '#FF6B6B' }} />
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.875rem',
                      fontWeight: '700',
                      color: 'rgba(0, 0, 0, 0.75)',
                      letterSpacing: '0.01em',
                    }}
                  >
                    Direct-to-Industry Education
                  </span>
                </motion.div>
                
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: 'rgba(0, 0, 0, 0.35)',
                    letterSpacing: '0.02em',
                  }}
                >
                  Est. 2025
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </motion.div>

      {/* Decorative Corner Element */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-8 right-8 hidden lg:block"
      >
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <TrendingUp className="w-12 h-12" style={{ color: '#A78BFA', opacity: 0.15 }} />
        </motion.div>
      </motion.div>
    </section>
  );
}