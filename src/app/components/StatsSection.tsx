import { motion, useInView, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useRef } from 'react';
import { TrendingUp, Clock, Users, Sparkles, Award, Target } from 'lucide-react';
import indiaLearnsLogo from 'figma:asset/fc71e3e09a0cffe68cb3bf5b1c5a02b0b9727223.png';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: any;
  color: string;
  description?: string;
}

const stats: Stat[] = [
  { 
    value: 92, 
    suffix: '%', 
    label: 'Placement Rate', 
    icon: TrendingUp, 
    color: '#D4AF37',
    description: 'of graduates placed within 9 months'
  },
  { 
    value: 270, 
    suffix: '', 
    label: 'Days to Employment', 
    icon: Clock, 
    color: '#1B4B5A',
    description: 'average time from enrollment to career'
  },
  { 
    value: 150, 
    suffix: '+', 
    label: 'Hiring Partners', 
    icon: Users, 
    color: '#4A2C42',
    description: 'global companies ready to hire you'
  },
  { 
    value: 4, 
    suffix: '', 
    label: 'Industry Sectors', 
    icon: Sparkles, 
    color: '#6B7C5D',
    description: 'specialized schools of excellence'
  }
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 50,
    damping: 30
  });
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString() + suffix;
      }
    });

    return () => unsubscribe();
  }, [springValue, suffix]);

  return <div ref={ref}>0{suffix}</div>;
}

export function StatsSection() {
  return (
    <section 
      className="relative px-6 md:px-12 py-32 overflow-hidden"
      style={{ 
        background: '#F5F5F7',
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-16"
        >
          {/* India Learns Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center mb-8"
          >
            <img 
              src={indiaLearnsLogo} 
              alt="India Learns" 
              className="h-14 w-auto"
            />
          </motion.div>

          <h2 
            className="mb-4"
            style={{
              fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              lineHeight: '1.1',
              color: '#1D1D1F',
              letterSpacing: '-0.02em',
              fontWeight: '700'
            }}
          >
            Results That Speak
          </h2>
          <p 
            style={{
              fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: '1.125rem',
              lineHeight: '1.5',
              color: '#6E6E73',
              fontWeight: '400',
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            Numbers that prove our commitment to your career
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 lg:gap-5">
          
          {/* Large Featured Card - Placement Rate (spans 2x2) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-6 lg:col-span-7 md:row-span-2 group"
          >
            <div
              className="relative p-10 lg:p-12 h-full overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)',
                borderRadius: '28px',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)';
              }}
            >
              {/* Gradient Orb Background */}
              <div 
                className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-[0.08] pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
                  filter: 'blur(40px)'
                }}
              />

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  {/* Icon */}
                  <div
                    className="inline-flex items-center justify-center w-14 h-14 mb-8"
                    style={{
                      background: 'rgba(212, 175, 55, 0.12)',
                      borderRadius: '14px'
                    }}
                  >
                    <TrendingUp className="w-7 h-7" style={{ color: '#D4AF37' }} />
                  </div>

                  {/* Number */}
                  <div 
                    className="mb-3"
                    style={{
                      fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: 'clamp(4rem, 8vw, 6.5rem)',
                      lineHeight: '1',
                      color: '#1D1D1F',
                      fontWeight: '700',
                      letterSpacing: '-0.04em'
                    }}
                  >
                    <AnimatedCounter value={92} suffix="%" />
                  </div>

                  {/* Label */}
                  <div 
                    className="mb-3"
                    style={{
                      fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '1.5rem',
                      lineHeight: '1.3',
                      color: '#1D1D1F',
                      fontWeight: '600'
                    }}
                  >
                    Placement Rate
                  </div>

                  {/* Description */}
                  <div 
                    style={{
                      fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '1rem',
                      lineHeight: '1.5',
                      color: '#6E6E73',
                      fontWeight: '400'
                    }}
                  >
                    of graduates placed within 9 months
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Days to Employment - Tall Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-3 lg:col-span-5 md:row-span-1 group"
          >
            <div
              className="relative p-8 h-full overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)',
                borderRadius: '28px',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)';
              }}
            >
              {/* Gradient Orb */}
              <div 
                className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full opacity-[0.08] pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, #1B4B5A 0%, transparent 70%)',
                  filter: 'blur(30px)'
                }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="inline-flex items-center justify-center w-12 h-12 mb-6"
                  style={{
                    background: 'rgba(27, 75, 90, 0.12)',
                    borderRadius: '12px'
                  }}
                >
                  <Clock className="w-6 h-6" style={{ color: '#1B4B5A' }} />
                </div>

                {/* Number */}
                <div 
                  className="mb-2"
                  style={{
                    fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: 'clamp(3rem, 5vw, 4rem)',
                    lineHeight: '1',
                    color: '#1D1D1F',
                    fontWeight: '700',
                    letterSpacing: '-0.03em'
                  }}
                >
                  <AnimatedCounter value={270} suffix="" />
                </div>

                {/* Label */}
                <div 
                  className="mb-2"
                  style={{
                    fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: '1.125rem',
                    lineHeight: '1.3',
                    color: '#1D1D1F',
                    fontWeight: '600'
                  }}
                >
                  Days to Employment
                </div>

                {/* Description */}
                <div 
                  style={{
                    fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: '0.9375rem',
                    lineHeight: '1.5',
                    color: '#6E6E73',
                    fontWeight: '400'
                  }}
                >
                  average time from enrollment to career
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hiring Partners - Wide Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-3 lg:col-span-5 md:row-span-1 group"
          >
            <div
              className="relative p-8 h-full overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)',
                borderRadius: '28px',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)';
              }}
            >
              {/* Gradient Orb */}
              <div 
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-[0.08] pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, #4A2C42 0%, transparent 70%)',
                  filter: 'blur(30px)'
                }}
              />

              <div className="relative z-10 flex items-center justify-between h-full">
                <div>
                  {/* Icon */}
                  <div
                    className="inline-flex items-center justify-center w-12 h-12 mb-6"
                    style={{
                      background: 'rgba(74, 44, 66, 0.12)',
                      borderRadius: '12px'
                    }}
                  >
                    <Users className="w-6 h-6" style={{ color: '#4A2C42' }} />
                  </div>

                  {/* Number */}
                  <div 
                    className="mb-2"
                    style={{
                      fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: 'clamp(3rem, 5vw, 4rem)',
                      lineHeight: '1',
                      color: '#1D1D1F',
                      fontWeight: '700',
                      letterSpacing: '-0.03em'
                    }}
                  >
                    <AnimatedCounter value={150} suffix="+" />
                  </div>

                  {/* Label */}
                  <div 
                    className="mb-2"
                    style={{
                      fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '1.125rem',
                      lineHeight: '1.3',
                      color: '#1D1D1F',
                      fontWeight: '600'
                    }}
                  >
                    Hiring Partners
                  </div>

                  {/* Description */}
                  <div 
                    style={{
                      fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '0.9375rem',
                      lineHeight: '1.5',
                      color: '#6E6E73',
                      fontWeight: '400'
                    }}
                  >
                    global companies ready to hire you
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Industry Sectors - Square Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-6 lg:col-span-7 md:row-span-1 group"
          >
            <div
              className="relative p-8 h-full overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)',
                borderRadius: '28px',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)';
              }}
            >
              {/* Gradient Orb */}
              <div 
                className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full opacity-[0.08] pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, #6B7C5D 0%, transparent 70%)',
                  filter: 'blur(30px)'
                }}
              />

              <div className="relative z-10 flex items-center justify-between h-full gap-8">
                <div>
                  {/* Icon */}
                  <div
                    className="inline-flex items-center justify-center w-12 h-12 mb-6"
                    style={{
                      background: 'rgba(107, 124, 93, 0.12)',
                      borderRadius: '12px'
                    }}
                  >
                    <Sparkles className="w-6 h-6" style={{ color: '#6B7C5D' }} />
                  </div>

                  {/* Number */}
                  <div 
                    className="mb-2"
                    style={{
                      fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: 'clamp(3rem, 5vw, 4rem)',
                      lineHeight: '1',
                      color: '#1D1D1F',
                      fontWeight: '700',
                      letterSpacing: '-0.03em'
                    }}
                  >
                    <AnimatedCounter value={4} suffix="" />
                  </div>

                  {/* Label */}
                  <div 
                    className="mb-2"
                    style={{
                      fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '1.125rem',
                      lineHeight: '1.3',
                      color: '#1D1D1F',
                      fontWeight: '600'
                    }}
                  >
                    Industry Sectors
                  </div>

                  {/* Description */}
                  <div 
                    style={{
                      fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '0.9375rem',
                      lineHeight: '1.5',
                      color: '#6E6E73',
                      fontWeight: '400'
                    }}
                  >
                    specialized schools of excellence
                  </div>
                </div>

                {/* Mini badges for the 4 sectors */}
                <div className="hidden lg:flex flex-col gap-2">
                  <div className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-black/5">
                    <span style={{ 
                      fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '0.75rem',
                      color: '#6E6E73',
                      fontWeight: '500'
                    }}>
                      Fashion
                    </span>
                  </div>
                  <div className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-black/5">
                    <span style={{ 
                      fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '0.75rem',
                      color: '#6E6E73',
                      fontWeight: '500'
                    }}>
                      Aviation
                    </span>
                  </div>
                  <div className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-black/5">
                    <span style={{ 
                      fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '0.75rem',
                      color: '#6E6E73',
                      fontWeight: '500'
                    }}>
                      Logistics
                    </span>
                  </div>
                  <div className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-black/5">
                    <span style={{ 
                      fontFamily: 'SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '0.75rem',
                      color: '#6E6E73',
                      fontWeight: '500'
                    }}>
                      Hospitality
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}