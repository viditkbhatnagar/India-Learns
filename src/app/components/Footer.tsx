import { motion } from 'motion/react';
import { AnimatedSection } from '@/app/components/AnimatedSection';

export function Footer() {
  return (
    <footer className="relative bg-black text-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-16">
          {/* Brand */}
          <AnimatedSection delay={0.1}>
            <div className="md:col-span-2">
              <div 
                className="mb-4"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2rem',
                  fontWeight: '600',
                  color: 'var(--charcoal)',
                  letterSpacing: '0.02em'
                }}
              >
                India Learns
              </div>
              <p 
                className="max-w-full md:max-w-md"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1rem',
                  lineHeight: '1.7',
                  color: 'var(--muted-foreground)',
                  fontWeight: '300'
                }}
              >
                Accelerated education for direct industry entry. No fluff. No compromises. Just 270 days to your next career.
              </p>
            </div>
          </AnimatedSection>

          {/* Quick Links */}
          <AnimatedSection delay={0.2}>
            <div>
              <div 
                className="mb-4"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  letterSpacing: '0.1em',
                  color: 'var(--charcoal)'
                }}
              >
                SCHOOLS
              </div>
              <ul className="space-y-3">
                {['Fashion', 'Aviation', 'Hospitality', 'Logistics'].map((item) => (
                  <li key={item}>
                    <motion.button
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="transition-colors duration-300 hover:opacity-70"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9rem',
                        color: 'var(--muted-foreground)',
                        backgroundColor: 'transparent',
                        border: 'none',
                        padding: '0',
                        fontWeight: '300'
                      }}
                    >
                      {item}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Resources */}
          <AnimatedSection delay={0.3}>
            <div>
              <div 
                className="mb-4"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  letterSpacing: '0.1em',
                  color: 'var(--charcoal)'
                }}
              >
                RESOURCES
              </div>
              <ul className="space-y-3">
                {['Curriculum', 'Admissions', 'FAQ', 'Contact'].map((item) => (
                  <li key={item}>
                    <motion.button
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="transition-colors duration-300 hover:opacity-70"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9rem',
                        color: 'var(--muted-foreground)',
                        backgroundColor: 'transparent',
                        border: 'none',
                        padding: '0',
                        fontWeight: '300'
                      }}
                    >
                      {item}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>

        {/* Bottom Bar */}
        <AnimatedSection delay={0.4}>
          <div 
            className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
            style={{
              borderTop: '1px solid',
              borderColor: 'var(--border)'
            }}
          >
            <p 
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                color: 'var(--muted-foreground)',
                fontWeight: '300'
              }}
            >
              © 2026 India Learns. All rights reserved.
            </p>
            <div className="flex flex-col gap-4 md:flex-row md:gap-8">
              {['Privacy Policy', 'Terms of Service'].map((item) => (
                <motion.button
                  key={item}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="transition-colors duration-300 hover:opacity-70"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.875rem',
                    color: 'var(--muted-foreground)',
                    backgroundColor: 'transparent',
                    border: 'none',
                    padding: '0',
                    fontWeight: '300'
                  }}
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
}