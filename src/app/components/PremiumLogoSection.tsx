import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function PremiumLogoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-50px' });

  return (
    <section
      ref={sectionRef}
      className="relative py-16 px-5 md:px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FEFDFB 0%, #FFFFFF 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Optional Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8125rem',
              fontWeight: '600',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#2C3A4B'
            }}
          >
            Trusted By Industry Leaders
          </p>
        </motion.div>

        {/* Logo Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center justify-center gap-8 md:gap-16 lg:gap-24"
        >
          {/* Logo 1 - Uni Fash */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            style={{
              opacity: 0.7,
              transition: 'opacity 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.7';
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.25rem, 3vw, 2rem)',
                fontWeight: '600',
                color: '#0A0A0A',
                letterSpacing: '-0.02em'
              }}
            >
              Uni Fash
            </div>
          </motion.div>

          {/* Divider */}
          <div
            className="h-6 md:h-10"
            style={{
              width: '1px',
              background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.1), transparent)'
            }}
          />

          {/* Logo 2 - AGI */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            style={{
              opacity: 0.7,
              transition: 'opacity 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.7';
            }}
          >
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(1.25rem, 3vw, 2rem)',
                fontWeight: '700',
                color: '#0A0A0A',
                letterSpacing: '0.05em'
              }}
            >
              AGI
            </div>
          </motion.div>

          {/* Divider */}
          <div
            className="h-6 md:h-10"
            style={{
              width: '1px',
              background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.1), transparent)'
            }}
          />

          {/* Logo 3 - Example Co */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            style={{
              opacity: 0.7,
              transition: 'opacity 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.7';
            }}
          >
            <div
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(1.25rem, 3vw, 2rem)',
                fontWeight: '500',
                fontStyle: 'italic',
                color: '#0A0A0A',
                letterSpacing: '-0.01em'
              }}
            >
              Premium Co
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}