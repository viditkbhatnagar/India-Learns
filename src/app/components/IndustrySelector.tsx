import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

type Industry = 'Fashion' | 'Aviation' | 'Logistics' | 'Hospitality';

interface TabPosition {
  left: number;
  width: number;
}

export function IndustrySelector() {
  const [activeIndustry, setActiveIndustry] = useState<Industry>('Fashion');
  const [tabPosition, setTabPosition] = useState<TabPosition>({ left: 0, width: 0 });
  const tabRefs = useRef<{ [key in Industry]?: HTMLButtonElement }>({});
  const railRef = useRef<HTMLDivElement>(null);

  const industries: Industry[] = ['Fashion', 'Aviation', 'Logistics', 'Hospitality'];

  useEffect(() => {
    const updatePosition = () => {
      const activeTab = tabRefs.current[activeIndustry];
      const rail = railRef.current;
      
      if (activeTab && rail) {
        const railRect = rail.getBoundingClientRect();
        const tabRect = activeTab.getBoundingClientRect();
        
        setTabPosition({
          left: tabRect.left - railRect.left,
          width: tabRect.width
        });
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [activeIndustry]);

  return (
    <section 
      className="relative py-24 px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FAFBFC 0%, #FFFFFF 100%)'
      }}
    >
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle gradient orbs */}
        <div 
          className="absolute top-1/2 left-1/4 w-96 h-96 -translate-y-1/2 rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(107, 93, 211, 0.15) 0%, transparent 70%)'
          }}
        />
        <div 
          className="absolute top-1/2 right-1/4 w-96 h-96 -translate-y-1/2 rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(14, 42, 71, 0.1) 0%, transparent 70%)'
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto">
        
        {/* Headline Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8125rem',
              fontWeight: '600',
              color: '#6B5DD3',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '16px'
            }}
          >
            Explore Our Schools
          </div>
          
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              lineHeight: '1.1',
              fontWeight: '600',
              color: '#0E2A47',
              letterSpacing: '-0.02em',
              marginBottom: '16px'
            }}
          >
            Select Your Path
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.0625rem',
              lineHeight: '1.6',
              color: '#6B7280',
              fontWeight: '400',
              maxWidth: '580px',
              margin: '0 auto'
            }}
          >
            Four specialized schools designed for India's most promising industries.
          </p>
        </motion.div>

        {/* Premium Floating Selector Rail */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >
          {/* Outer Container with Ambient Glow */}
          <div className="relative">
            
            {/* Ambient glow beneath rail */}
            <div 
              className="absolute -inset-4 rounded-full blur-2xl opacity-40"
              style={{
                background: 'radial-gradient(ellipse, rgba(107, 93, 211, 0.2) 0%, transparent 70%)',
                zIndex: 0
              }}
            />

            {/* Main Rail Container */}
            <div
              ref={railRef}
              className="relative"
              style={{
                background: 'linear-gradient(to bottom, #F8F9FA 0%, #F3F4F6 100%)',
                borderRadius: '100px',
                padding: '10px',
                boxShadow: `
                  0 20px 50px -12px rgba(14, 42, 71, 0.12),
                  0 0 0 1px rgba(14, 42, 71, 0.05),
                  inset 0 1px 0 0 rgba(255, 255, 255, 0.8),
                  inset 0 -1px 0 0 rgba(14, 42, 71, 0.03)
                `,
                backdropFilter: 'blur(20px)',
                zIndex: 1
              }}
            >
              {/* Inner Surface */}
              <div 
                className="relative"
                style={{
                  background: 'linear-gradient(to bottom, #FEFEFE 0%, #FAFAFA 100%)',
                  borderRadius: '90px',
                  padding: '6px',
                  position: 'relative',
                  boxShadow: 'inset 0 1px 3px rgba(14, 42, 71, 0.06)'
                }}
              >
                {/* Sliding Highlight Panel (Active Indicator) */}
                <motion.div
                  className="absolute top-[6px]"
                  animate={{
                    left: tabPosition.left + 6,
                    width: tabPosition.width - 12
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 35,
                    mass: 0.8
                  }}
                  style={{
                    height: 'calc(100% - 12px)',
                    background: 'linear-gradient(135deg, rgba(107, 93, 211, 0.08) 0%, rgba(107, 93, 211, 0.04) 100%)',
                    borderRadius: '80px',
                    boxShadow: `
                      0 0 0 1px rgba(107, 93, 211, 0.15),
                      0 8px 24px -8px rgba(107, 93, 211, 0.2),
                      inset 0 1px 0 0 rgba(255, 255, 255, 0.5),
                      inset 0 0 20px rgba(107, 93, 211, 0.05)
                    `,
                    backdropFilter: 'blur(10px)',
                    zIndex: 0
                  }}
                >
                  {/* Inner soft glow */}
                  <div 
                    className="absolute inset-0 rounded-full opacity-50"
                    style={{
                      background: 'radial-gradient(ellipse at top, rgba(107, 93, 211, 0.1) 0%, transparent 60%)'
                    }}
                  />
                </motion.div>

                {/* Tab Buttons */}
                <div className="relative flex items-center gap-2 z-10">
                  {industries.map((industry) => {
                    const isActive = activeIndustry === industry;
                    
                    return (
                      <motion.button
                        key={industry}
                        ref={(el) => {
                          if (el) tabRefs.current[industry] = el;
                        }}
                        onClick={() => setActiveIndustry(industry)}
                        className="relative px-10 py-4 cursor-pointer transition-all duration-500"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1rem',
                          fontWeight: isActive ? '600' : '500',
                          color: isActive ? '#0E2A47' : '#6B7280',
                          letterSpacing: '0.01em',
                          opacity: isActive ? 1 : 0.7,
                          zIndex: 1,
                          whiteSpace: 'nowrap',
                          position: 'relative'
                        }}
                        whileHover={{ 
                          opacity: 1,
                          y: isActive ? 0 : -2
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {/* Text with subtle shadow when active */}
                        <span
                          style={{
                            textShadow: isActive ? '0 1px 2px rgba(14, 42, 71, 0.1)' : 'none',
                            transition: 'all 0.4s ease'
                          }}
                        >
                          {industry}
                        </span>

                        {/* Micro hover indicator */}
                        {!isActive && (
                          <motion.div
                            className="absolute bottom-2 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent"
                            initial={{ width: 0, opacity: 0 }}
                            whileHover={{ width: '60%', opacity: 0.5 }}
                            transition={{ duration: 0.3 }}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Active Industry Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <motion.div
            key={activeIndustry}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                fontWeight: '700',
                color: '#9CA3AF',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '12px'
              }}
            >
              Now Viewing
            </div>
            <h3
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                lineHeight: '1.2',
                fontWeight: '600',
                color: '#0E2A47',
                letterSpacing: '-0.02em'
              }}
            >
              School of {activeIndustry}
            </h3>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
