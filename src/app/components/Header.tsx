import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import indiaLearnsLogo from 'figma:asset/fc71e3e09a0cffe68cb3bf5b1c5a02b0b9727223.png';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll({
    container: typeof window !== 'undefined' ? undefined : undefined,
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-5"
      >
        <div className="max-w-5xl mx-auto">
          {/* Rounded Dark Navigation Bar */}
          <div 
            className="relative px-7 py-3.5 transition-all duration-300"
            style={{
              background: '#1D1D1F',
              backdropFilter: 'blur(20px)',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: scrolled 
                ? '0 8px 32px rgba(0, 0, 0, 0.3)' 
                : '0 4px 20px rgba(0, 0, 0, 0.2)'
            }}
          >
            <div className="flex items-center justify-between">
              {/* Logo */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="flex items-center cursor-pointer"
              >
                <img 
                  src={indiaLearnsLogo} 
                  alt="India Learns" 
                  className="h-7 w-auto opacity-90"
                />
              </motion.div>

              {/* Navigation Links */}
              <nav className="hidden md:flex items-center gap-9">
                {['Schools', 'Curriculum', 'Outcomes'].map((item) => (
                  <motion.button
                    key={item}
                    whileHover={{ y: -1 }}
                    transition={{ duration: 0.2 }}
                    className="relative group"
                    style={{
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      fontSize: '0.8125rem',
                      fontWeight: '500',
                      color: 'rgba(255, 255, 255, 0.85)',
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: '0',
                      letterSpacing: '0.01em'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.85)';
                    }}
                  >
                    {item}
                    <span 
                      className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.6)' }}
                    />
                  </motion.button>
                ))}
              </nav>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="px-5 py-2 transition-all duration-300"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFFFF',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                  fontSize: '0.8125rem',
                  fontWeight: '600',
                  letterSpacing: '0.02em',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '9px',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }}
              >
                Apply for Admission
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-px z-[60] origin-left"
        style={{ 
          scaleX,
          backgroundColor: 'rgba(212, 175, 55, 0.6)'
        }}
      />
    </>
  );
}