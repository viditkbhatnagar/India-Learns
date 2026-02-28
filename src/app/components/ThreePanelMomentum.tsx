import { motion } from 'motion/react';
import { useIsMobile } from '@/app/hooks/useIsMobile';

export function ThreePanelMomentum() {
  const isMobile = useIsMobile();

  const panels = [
    {
      number: '01',
      title: 'FIND WHAT PAYS',
      description: 'Industry-first diplomas built for real jobs.',
      color: '#0038BC',
      gradient: 'linear-gradient(135deg, #0038BC 0%, #0052E0 100%)',
    },
    {
      number: '02',
      title: 'PROVE IT GLOBALLY',
      description: 'Recognised qualifications employers respect.',
      color: '#EF8F00',
      gradient: 'linear-gradient(135deg, #EF8F00 0%, #FF9D1A 100%)',
    },
    {
      number: '03',
      title: 'ENTER EARLY',
      description: 'Start earning while others are still studying theory.',
      color: '#0038BC',
      gradient: 'linear-gradient(135deg, #0E2A47 0%, #0038BC 100%)',
    },
  ];

  return (
    <section className="relative py-32 md:py-40 overflow-hidden" style={{ background: '#FFFFFF' }}>
      <div className="relative max-w-[1400px] mx-auto px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div 
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.6875rem',
              letterSpacing: '0.24em',
              fontWeight: '600',
              textTransform: 'uppercase',
              color: '#0038BC',
              marginBottom: '24px',
            }}
          >
            Your Career Path
          </div>
          
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.5rem, 4vw, 4rem)',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
              color: '#0E2A47',
              fontWeight: '700',
            }}
          >
            Three Steps to Your Future
          </h2>
        </motion.div>

        {/* Three Angled Panels */}
        <div 
          className="relative flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-0"
          style={{
            perspective: isMobile ? 'none' : '2000px',
          }}
        >
          {panels.map((panel, index) => {
            const isMiddle = index === 1;
            
            return (
              <motion.div
                key={panel.number}
                initial={{ opacity: 0, y: 60, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  duration: 1.2, 
                  delay: index * 0.2,
                  ease: [0.16, 1, 0.3, 1]
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -12,
                  rotateX: -2,
                  scale: 1.02,
                }}
                className="relative w-full lg:w-[380px]"
                style={{
                  transformStyle: isMobile ? 'flat' : 'preserve-3d',
                  marginLeft: !isMobile && index > 0 ? '-40px' : '0',
                  zIndex: isMiddle ? 20 : 10 - index,
                }}
              >
                {/* Panel Card */}
                <div
                  className="relative rounded-[20px] md:rounded-[28px] overflow-hidden"
                  style={{
                    height: isMobile ? 'auto' : '520px',
                    minHeight: isMobile ? '380px' : undefined,
                    transform: isMobile ? 'none' : 'rotateX(6deg)',
                    transformStyle: isMobile ? 'flat' : 'preserve-3d',
                    background: panel.gradient,
                    boxShadow: isMiddle
                      ? '0 40px 100px -20px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.1)'
                      : '0 30px 80px -15px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {/* Giant Faded Number Background */}
                  <div
                    className="absolute top-[-40px] right-[-20px] pointer-events-none select-none"
                    style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: isMobile ? '160px' : '320px',
                      fontWeight: '900',
                      lineHeight: '1',
                      color: 'rgba(255, 255, 255, 0.08)',
                      letterSpacing: '-0.05em',
                    }}
                  >
                    {panel.number}
                  </div>

                  {/* Decorative Gradient Orb */}
                  <div
                    className="absolute bottom-[-80px] left-[-80px] w-64 h-64 rounded-full blur-3xl opacity-20"
                    style={{
                      background: 'rgba(255, 255, 255, 0.3)',
                    }}
                  />

                  {/* Content */}
                  <div className="relative h-full flex flex-col justify-between p-6 md:p-10 lg:p-12">
                    
                    {/* Top Section */}
                    <div>
                      {/* Small Number Badge */}
                      <div
                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-8"
                        style={{
                          background: 'rgba(255, 255, 255, 0.2)',
                          border: '2px solid rgba(255, 255, 255, 0.3)',
                          backdropFilter: 'blur(10px)',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.75rem',
                            fontWeight: '700',
                            color: '#FFFFFF',
                          }}
                        >
                          {panel.number}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                          fontWeight: '800',
                          lineHeight: '1.2',
                          letterSpacing: '0.02em',
                          color: '#FFFFFF',
                          textTransform: 'uppercase',
                          marginBottom: '24px',
                          textShadow: '0 2px 20px rgba(0, 0, 0, 0.2)',
                        }}
                      >
                        {panel.title}
                      </h3>

                      {/* Description */}
                      <p
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1.125rem',
                          lineHeight: '1.7',
                          color: 'rgba(255, 255, 255, 0.95)',
                          fontWeight: '400',
                          maxWidth: '280px',
                        }}
                      >
                        {panel.description}
                      </p>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="space-y-6">
                      {/* Progress Line */}
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                        viewport={{ once: true }}
                        className="h-1 w-24 rounded-full origin-left"
                        style={{
                          background: 'rgba(255, 255, 255, 0.9)',
                          boxShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
                        }}
                      />

                      {/* Step Label */}
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.8125rem',
                          fontWeight: '700',
                          color: 'rgba(255, 255, 255, 0.8)',
                          letterSpacing: '0.15em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Step {panel.number}
                      </div>
                    </div>
                  </div>

                  {/* Top Edge Highlight */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{
                      background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.5) 50%, transparent 100%)',
                    }}
                  />

                  {/* Subtle Pattern Overlay */}
                  <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)
                      `,
                      backgroundSize: '60px 60px',
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Motivational Line */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-24"
        >
          <p
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              lineHeight: '1.5',
              color: '#2C3A4B',
              fontWeight: '600',
              fontStyle: 'italic',
            }}
          >
            "Your career starts the moment you decide to learn differently."
          </p>
        </motion.div>
      </div>
    </section>
  );
}