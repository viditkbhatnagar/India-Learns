import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, ArrowRight, TrendingUp } from 'lucide-react';
import { useIsMobile } from '@/app/hooks/useIsMobile';

interface Milestone {
  id: number;
  months: string;
  title: string;
  description: string;
  details: string[];
  color: string;
  lightColor: string;
}

const milestones: Milestone[] = [
  {
    id: 1,
    months: 'Month 1–3',
    title: 'Foundation Phase',
    description: 'Master core industry fundamentals, professional communication, and essential workplace systems.',
    color: '#0038BC',
    lightColor: '#E6EFFF',
    details: [
      'Core industry knowledge and professional terminology',
      'Communication protocols and business etiquette',
      'Digital tools and modern workplace systems',
      'Real-world case analysis and problem-solving'
    ]
  },
  {
    id: 2,
    months: 'Month 4–6',
    title: 'Specialization Phase',
    description: 'Deep-dive into advanced concepts with expert mentorship and live simulations.',
    color: '#0038BC',
    lightColor: '#E6EFFF',
    details: [
      'Advanced technical modules with specialists',
      'Live operational simulations and scenarios',
      'Personalized mentorship and skill refinement',
      'Industry guest lectures and networking'
    ]
  },
  {
    id: 3,
    months: 'Month 7–8',
    title: 'Application Phase',
    description: 'Build a professional portfolio through real-world projects and team collaboration.',
    color: '#0038BC',
    lightColor: '#E6EFFF',
    details: [
      'Multi-week capstone project with business impact',
      'Team dynamics and project management',
      'Professional presentations and stakeholder skills',
      'Portfolio creation and documentation'
    ]
  },
  {
    id: 4,
    months: 'Month 9',
    title: 'Placement Phase',
    description: 'Launch your career with certification, interview prep, and direct placement assistance.',
    color: '#EF8F00',
    lightColor: '#FFF4E6',
    details: [
      'Profile optimization across all platforms',
      'Intensive interview preparation and practice',
      'Direct placement with partner companies',
      'Alumni network and ongoing career support',
      'Industry certification and credentials'
    ]
  }
];

export function RoadmapTimeline() {
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(null);
  const isMobile = useIsMobile();

  return (
    <section 
      className="relative py-20 md:py-40 px-5 md:px-12 lg:px-20 overflow-hidden"
      style={{
        background: '#2563EB',
      }}
    >
      {/* Background Design Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        
        {/* Premium Grid Overlay - More Visible */}
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
        />

        {/* Animated Scan Lines - Tech Feel */}
        <div className="absolute inset-0">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`scan-${i}`}
              className="absolute w-full h-px"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
                filter: 'blur(1px)'
              }}
              animate={{
                top: ['0%', '100%']
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "linear",
                delay: i * 2.5
              }}
            />
          ))}
        </div>

        {/* Floating Micro Particles */}
        <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() > 0.7 ? '3px' : Math.random() > 0.4 ? '2px' : '1px',
                height: Math.random() > 0.7 ? '3px' : Math.random() > 0.4 ? '2px' : '1px',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.15,
                boxShadow: '0 0 4px rgba(255, 255, 255, 0.5)'
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() > 0.5 ? 20 : -20, 0],
                opacity: [0.15, 0.4, 0.15],
                scale: [1, 1.3, 1]
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Radial Light Beams from Center */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1920 1080">
          <defs>
            <radialGradient id="beamGradient">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.4)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          {[...Array(8)].map((_, i) => (
            <motion.line
              key={`beam-${i}`}
              x1="960"
              y1="540"
              x2={960 + Math.cos((i * Math.PI) / 4) * 800}
              y2={540 + Math.sin((i * Math.PI) / 4) * 800}
              stroke="url(#beamGradient)"
              strokeWidth="2"
              opacity="0.15"
              animate={{
                opacity: [0.15, 0.25, 0.15]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.3
              }}
            />
          ))}
        </svg>

        {/* Large Dramatic Gradient Orbs */}
        <motion.div
          className="absolute -top-20 -right-20 w-[700px] h-[700px] rounded-full opacity-[0.25] blur-3xl hidden md:block"
          style={{
            background: 'radial-gradient(circle, rgba(147, 197, 253, 0.8) 0%, rgba(96, 165, 250, 0.6) 40%, transparent 70%)'
          }}
          animate={{
            y: [0, 40, 0],
            x: [0, 30, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute -bottom-20 -left-20 w-[800px] h-[800px] rounded-full opacity-[0.2] blur-3xl hidden md:block"
          style={{
            background: 'radial-gradient(circle, rgba(96, 165, 250, 0.7) 0%, rgba(59, 130, 246, 0.5) 40%, transparent 70%)'
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-1/2 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.18] blur-3xl hidden md:block"
          style={{
            background: 'radial-gradient(circle, rgba(191, 219, 254, 0.7) 0%, rgba(147, 197, 253, 0.5) 40%, transparent 70%)'
          }}
          animate={{
            y: [0, 35, 0],
            x: [0, -25, 0],
            scale: [1, 1.18, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-1/3 right-1/4 w-[550px] h-[550px] rounded-full opacity-[0.15] blur-3xl hidden md:block"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, rgba(37, 99, 235, 0.4) 40%, transparent 70%)'
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Bold Artistic Curved Shapes - Full Width */}
        <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
          {/* Large Flowing Wave 1 */}
          <motion.path
            d="M -200 200 Q 400 80, 800 300 T 1600 350 L 1600 0 L -200 0 Z"
            fill="url(#boldGradient1)"
            opacity="0.4"
            initial={{ y: 0 }}
            animate={{ y: [0, 25, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Large Flowing Wave 2 */}
          <motion.path
            d="M -200 450 Q 300 280, 700 520 T 1500 580 L 1500 0 L -200 0 Z"
            fill="url(#boldGradient2)"
            opacity="0.3"
            initial={{ y: 0 }}
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Abstract Curved Network - Bold */}
          <motion.path
            d="M 0 250 Q 350 150, 700 320 T 1400 380 T 1920 420"
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth="3"
            fill="none"
            strokeDasharray="15 8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />

          <motion.path
            d="M 0 600 Q 500 480, 1000 640 T 1920 720"
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray="12 6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 1 }}
          />

          <motion.path
            d="M 0 420 Q 600 300, 1200 480 T 1920 540"
            stroke="rgba(147, 197, 253, 0.4)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="10 5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: 2 }}
          />

          {/* Gradients for fills */}
          <defs>
            <linearGradient id="boldGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.4)" />
              <stop offset="30%" stopColor="rgba(147, 197, 253, 0.35)" />
              <stop offset="60%" stopColor="rgba(96, 165, 250, 0.3)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.2)" />
            </linearGradient>
            <linearGradient id="boldGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(96, 165, 250, 0.35)" />
              <stop offset="40%" stopColor="rgba(255, 255, 255, 0.3)" />
              <stop offset="70%" stopColor="rgba(191, 219, 254, 0.25)" />
              <stop offset="100%" stopColor="rgba(147, 197, 253, 0.2)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Large Prominent Geometric Circle Patterns */}
        <svg className="absolute top-20 right-16 opacity-25 hidden md:block" width="500" height="500">
          <motion.circle
            cx="250"
            cy="250"
            r="200"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray="20 10"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.circle
            cx="250"
            cy="250"
            r="140"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="16 8"
            initial={{ rotate: 0 }}
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.circle
            cx="250"
            cy="250"
            r="80"
            stroke="rgba(147, 197, 253, 0.6)"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray="12 6"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: 'center' }}
          />
          {/* Inner glow */}
          <circle cx="250" cy="250" r="40" fill="rgba(147, 197, 253, 0.15)" />
        </svg>

        <svg className="absolute bottom-24 left-24 opacity-25 hidden md:block" width="450" height="450">
          <motion.circle
            cx="225"
            cy="225"
            r="180"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray="24 12"
            initial={{ rotate: 0 }}
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.circle
            cx="225"
            cy="225"
            r="120"
            stroke="rgba(96, 165, 250, 0.5)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="18 9"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 33, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: 'center' }}
          />
          <circle cx="225" cy="225" r="50" fill="rgba(96, 165, 250, 0.12)" />
        </svg>

        {/* Bold Abstract Geometric Shapes with Gradient Fills */}
        <motion.div
          className="absolute top-[18%] left-[8%] w-56 h-56 rounded-3xl opacity-20"
          style={{
            border: '3px solid rgba(255, 255, 255, 0.3)',
            background: 'linear-gradient(135deg, rgba(147, 197, 253, 0.15) 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%)',
            boxShadow: '0 0 40px rgba(147, 197, 253, 0.2)'
          }}
          animate={{
            rotate: [0, 90, 0],
            scale: [1, 1.12, 1]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-[60%] right-[10%] w-64 h-64 rounded-[32px] opacity-18"
          style={{
            border: '2.5px solid rgba(255, 255, 255, 0.28)',
            background: 'linear-gradient(135deg, transparent 0%, rgba(96, 165, 250, 0.12) 50%, rgba(147, 197, 253, 0.08) 100%)',
            boxShadow: '0 0 50px rgba(96, 165, 250, 0.15)'
          }}
          animate={{
            rotate: [0, -90, 0],
            scale: [1, 1.18, 1]
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute bottom-[35%] left-[35%] w-48 h-48 rounded-2xl opacity-16"
          style={{
            border: '2px solid rgba(255, 255, 255, 0.25)',
            background: 'linear-gradient(135deg, rgba(191, 219, 254, 0.12) 0%, rgba(255, 255, 255, 0.06) 100%)',
            boxShadow: '0 0 35px rgba(191, 219, 254, 0.15)'
          }}
          animate={{
            rotate: [0, 180, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Enhanced Floating Dots Constellation */}
        <div className="absolute top-[15%] right-[22%]">
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                left: `${(i % 5) * 60}px`,
                top: `${Math.floor(i / 5) * 60}px`,
                width: i % 3 === 0 ? '5px' : i % 2 === 0 ? '4px' : '3px',
                height: i % 3 === 0 ? '5px' : i % 2 === 0 ? '4px' : '3px',
                opacity: 0.3,
                boxShadow: '0 0 8px rgba(255, 255, 255, 0.5)'
              }}
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scale: [1, 1.6, 1]
              }}
              transition={{
                duration: 2.5 + (i % 3),
                repeat: Infinity,
                delay: i * 0.12
              }}
            />
          ))}
          
          {/* Connecting Lines Between Dots - More Visible */}
          <svg className="absolute top-0 left-0 w-full h-full opacity-20">
            <motion.line
              x1="0" y1="0" x2="180" y2="60"
              stroke="rgba(255, 255, 255, 0.4)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.line
              x1="60" y1="60" x2="240" y2="120"
              stroke="rgba(255, 255, 255, 0.4)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />
            <motion.line
              x1="120" y1="120" x2="180" y2="180"
              stroke="rgba(147, 197, 253, 0.5)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
          </svg>
        </div>

        {/* Bold Diagonal Lines - More Layers */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px"
              style={{
                width: '130%',
                top: `${8 + i * 10}%`,
                left: '-15%',
                transform: `rotate(-6deg)`,
                transformOrigin: 'center',
                background: `linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, ${0.15 + (i % 3) * 0.05}) 20%, rgba(255, 255, 255, ${0.25 + (i % 2) * 0.08}) 50%, rgba(255, 255, 255, ${0.15 + (i % 3) * 0.05}) 80%, transparent 100%)`
              }}
              animate={{
                opacity: [0.6, 1, 0.6],
                x: [0, 30, 0]
              }}
              transition={{
                duration: 7 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.25
              }}
            />
          ))}
        </div>

        {/* Hexagonal Pattern Overlay - More Visible */}
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='43.4' viewBox='0 0 50 43.4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M25 0l12.5 7.2v14.6L25 29 12.5 21.8V7.2L25 0z' fill='none' stroke='rgba(255,255,255,0.5)' stroke-width='1.5'/%3E%3C/svg%3E")`,
            backgroundSize: '50px 43.4px'
          }}
        />

        {/* Premium Accent Lines - Bolder */}
        <div className="absolute top-40 left-16 w-80 h-0.5 bg-gradient-to-r from-white/50 via-white/80 to-transparent rounded-full" 
          style={{ boxShadow: '0 0 10px rgba(255, 255, 255, 0.3)' }} />
        <div className="absolute top-64 right-32 w-64 h-0.5 bg-gradient-to-r from-transparent via-white/70 to-transparent rounded-full"
          style={{ boxShadow: '0 0 8px rgba(255, 255, 255, 0.25)' }} />
        <div className="absolute bottom-48 left-1/3 w-72 h-0.5 bg-gradient-to-r from-transparent via-white/60 to-white/40 rounded-full"
          style={{ boxShadow: '0 0 8px rgba(255, 255, 255, 0.2)' }} />
        
        {/* Vertical Accent Lines - Bolder */}
        <div className="absolute top-1/4 right-[8%] w-0.5 h-40 bg-gradient-to-b from-transparent via-white/50 to-transparent rounded-full"
          style={{ boxShadow: '0 0 8px rgba(255, 255, 255, 0.3)' }} />
        <div className="absolute bottom-1/3 left-[12%] w-0.5 h-48 bg-gradient-to-b from-white/40 via-white/60 to-transparent rounded-full"
          style={{ boxShadow: '0 0 10px rgba(255, 255, 255, 0.25)' }} />

        {/* Decorative Elements - More Prominent */}
        <div className="absolute top-1/3 left-[6%] w-3 h-3 rounded-full bg-white/40" 
          style={{ boxShadow: '0 0 12px rgba(255, 255, 255, 0.5)' }} />
        <div className="absolute top-2/3 right-[10%] w-4 h-4 rounded-full bg-white/35"
          style={{ boxShadow: '0 0 14px rgba(255, 255, 255, 0.45)' }} />
        <div className="absolute bottom-1/4 left-[42%] w-3 h-3 rounded-full bg-white/45"
          style={{ boxShadow: '0 0 12px rgba(255, 255, 255, 0.5)' }} />
        <div className="absolute top-[55%] right-[32%] w-3.5 h-3.5 rounded-sm bg-white/30 rotate-45"
          style={{ boxShadow: '0 0 10px rgba(255, 255, 255, 0.4)' }} />
        <div className="absolute bottom-[40%] left-[22%] w-3 h-3 rounded-sm bg-white/35 rotate-12"
          style={{ boxShadow: '0 0 10px rgba(255, 255, 255, 0.35)' }} />
      </div>

      <div className="relative max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-16 md:mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div
              className="flex items-center justify-center rounded-xl"
              style={{
                width: '44px',
                height: '44px',
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)'
              }}
            >
              <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.6875rem',
                fontWeight: '600',
                color: 'rgba(255, 255, 255, 0.8)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase'
              }}
            >
              Your 9-Month Roadmap
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 5vw, 4.5rem)',
              lineHeight: '1.1',
              letterSpacing: '-0.04em',
              color: '#FFFFFF',
              fontWeight: '700',
              marginBottom: '24px'
            }}
          >
            From Beginner to Industry Professional
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.125rem',
              lineHeight: '1.7',
              color: 'rgba(255, 255, 255, 0.8)',
              fontWeight: '400',
              maxWidth: '680px',
              margin: '0 auto'
            }}
          >
            Four structured phases designed to build skills, confidence, and credentials for career success.
          </motion.p>
        </div>

        {/* Timeline with Alternating Cards */}
        <div className="relative">
          
          {/* Center Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden lg:block">
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.2) 5%, rgba(255, 255, 255, 0.2) 95%, transparent 100%)',
              }}
            />
            {/* Animated Progress */}
            <motion.div
              className="absolute left-0 top-0 w-full"
              style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.95) 75%, #F9A825 100%)',
                boxShadow: '0 0 20px rgba(255, 255, 255, 0.5)'
              }}
              initial={{ height: '0%' }}
              whileInView={{ height: '100%' }}
              transition={{ duration: 2.5, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>

          {/* Cards */}
          <div className="space-y-12 md:space-y-32">
            {milestones.map((milestone, index) => {
              const isExpanded = expandedMilestone === milestone.id;
              const isLast = index === milestones.length - 1;
              const isLeft = index % 2 === 0;

              return (
                <div key={milestone.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.15 }}
                    viewport={{ once: true }}
                    className={`relative lg:w-[48%] ${isLeft ? 'lg:pr-12' : 'lg:pl-12 lg:ml-auto'}`}
                  >
                    {/* Timeline Dot - Center */}
                    <div className={`absolute top-12 hidden lg:block z-10 ${isLeft ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'}`}>
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.15 + 0.3, type: "spring", bounce: 0.3 }}
                        viewport={{ once: true }}
                        className="relative"
                      >
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{
                            background: '#FFFFFF',
                            border: `3px solid ${isLast ? '#F9A825' : '#FFFFFF'}`,
                            boxShadow: `0 0 0 6px rgba(0, 56, 188, 0.3), 0 4px 16px rgba(255, 255, 255, 0.4)`
                          }}
                        >
                          <div 
                            className="w-2.5 h-2.5 rounded-full" 
                            style={{ background: isLast ? '#F9A825' : '#0038BC' }}
                          />
                        </div>
                        {/* Glowing pulse ring */}
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{
                            border: `3px solid ${isLast ? '#F9A825' : '#FFFFFF'}`,
                            opacity: 0.6
                          }}
                          animate={{
                            scale: [1, 2.5, 1],
                            opacity: [0.6, 0, 0.6]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeOut"
                          }}
                        />
                      </motion.div>
                    </div>

                    {/* Card */}
                    <motion.div
                      onClick={() => setExpandedMilestone(isExpanded ? null : milestone.id)}
                      className="cursor-pointer"
                      whileHover={{ y: -8, scale: 1.02 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div
                        style={{
                          background: 'rgba(255, 255, 255, 1)',
                          borderRadius: '24px',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          boxShadow: isExpanded 
                            ? '0 32px 64px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)'
                            : '0 20px 48px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.05)',
                          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                          overflow: 'hidden',
                          position: 'relative'
                        }}
                      >
                        {/* Elegant Top Accent Bar */}
                        <div
                          style={{
                            height: '4px',
                            background: isLast 
                              ? 'linear-gradient(90deg, #F9A825 0%, #FFC107 100%)'
                              : 'linear-gradient(90deg, #0038BC 0%, #0052E0 100%)',
                            opacity: 1
                          }}
                        />

                        {/* Content */}
                        <div className="p-4 md:p-8 lg:p-12">
                          <div className="flex items-start justify-between gap-6">
                            
                            {/* Left Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-4 mb-7">
                                {/* Number Badge */}
                                <div
                                  className="flex items-center justify-center rounded-xl"
                                  style={{
                                    width: '56px',
                                    height: '56px',
                                    background: isLast 
                                      ? 'linear-gradient(135deg, #FFF4E6 0%, #FFE8CC 100%)'
                                      : 'linear-gradient(135deg, #E6EFFF 0%, #D4E4FF 100%)',
                                    border: `1px solid ${isLast ? '#F9A82530' : '#0038BC30'}`
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: '1.375rem',
                                      fontWeight: '700',
                                      color: isLast ? '#F9A825' : '#0038BC'
                                    }}
                                  >
                                    {milestone.id}
                                  </span>
                                </div>

                                {/* Month Badge */}
                                <div className="flex items-center gap-3">
                                  <div 
                                    className="w-10 h-px"
                                    style={{
                                      background: 'linear-gradient(90deg, #D1D5DB 0%, transparent 100%)'
                                    }}
                                  />
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: '0.6875rem',
                                      fontWeight: '600',
                                      color: '#9CA3AF',
                                      letterSpacing: '0.1em',
                                      textTransform: 'uppercase'
                                    }}
                                  >
                                    {milestone.months}
                                  </span>
                                </div>
                              </div>

                              {/* Title */}
                              <h3
                                style={{
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: isLast ? '1.875rem' : '1.75rem',
                                  lineHeight: '1.25',
                                  fontWeight: '700',
                                  color: '#0E2A47',
                                  letterSpacing: '-0.02em',
                                  marginBottom: '14px'
                                }}
                              >
                                {milestone.title}
                              </h3>

                              {/* Description */}
                              <p
                                style={{
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '1rem',
                                  lineHeight: '1.7',
                                  color: '#64748B',
                                  fontWeight: '400'
                                }}
                              >
                                {milestone.description}
                              </p>
                            </div>

                            {/* Expand Button */}
                            <button
                              className="flex-shrink-0 flex items-center justify-center rounded-xl transition-all duration-400"
                              style={{
                                width: '48px',
                                height: '48px',
                                background: isExpanded 
                                  ? (isLast ? 'linear-gradient(135deg, #F9A825 0%, #FFC107 100%)' : 'linear-gradient(135deg, #0038BC 0%, #0052E0 100%)')
                                  : '#F9FAFB',
                                border: `1px solid ${isExpanded ? 'transparent' : '#E5E7EB'}`,
                                boxShadow: isExpanded ? '0 4px 12px rgba(0, 56, 188, 0.2)' : 'none'
                              }}
                            >
                              <motion.div
                                animate={{ rotate: isExpanded ? 45 : 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <Plus
                                  className="w-5 h-5"
                                  style={{
                                    color: isExpanded ? '#FFFFFF' : '#6B7280'
                                  }}
                                  strokeWidth={2.5}
                                />
                              </motion.div>
                            </button>
                          </div>

                          {/* Expanded Details */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                style={{ overflow: 'hidden' }}
                              >
                                <div 
                                  className="pt-10 mt-10"
                                  style={{
                                    borderTop: `1px solid #F3F4F6`
                                  }}
                                >
                                  <div className="space-y-5">
                                    {milestone.details.map((detail, idx) => (
                                      <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="flex items-start gap-4"
                                      >
                                        <div
                                          className="flex-shrink-0 mt-2 rounded-full"
                                          style={{
                                            width: '6px',
                                            height: '6px',
                                            background: isLast ? '#F9A825' : '#0038BC'
                                          }}
                                        />
                                        <span
                                          style={{
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '0.9375rem',
                                            lineHeight: '1.7',
                                            color: '#475569',
                                            fontWeight: '400'
                                          }}
                                        >
                                          {detail}
                                        </span>
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-32 flex flex-wrap gap-4 justify-center"
        >
          <div
            className="px-6 py-3 md:px-10 md:py-5 rounded-full"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9375rem',
                fontWeight: '600',
                color: '#FFFFFF'
              }}
            >
              300 Total Days
            </span>
          </div>
          <div
            className="px-6 py-3 md:px-10 md:py-5 rounded-full"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9375rem',
                fontWeight: '600',
                color: '#FFFFFF'
              }}
            >
              100% Job-Ready Certification
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}