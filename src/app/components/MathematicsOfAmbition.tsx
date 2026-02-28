import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ArrowRight, Clock, Target, TrendingUp, DollarSign, Users } from 'lucide-react';
import { useIsMobile } from '@/app/hooks/useIsMobile';

interface ComparisonItem {
  id: string;
  number: string;
  category: string;
  outcomeStatement: string;
  outcomeSubtext: string;
  traditional: {
    label: string;
    value: string;
    detail: string;
  };
  professional: {
    label: string;
    value: string;
    detail: string;
    badge: string;
  };
  image: string;
  accentColor: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; strokeWidth?: number }>;
}

const comparisons: ComparisonItem[] = [
  {
    id: '01',
    number: '01',
    category: 'Career Acceleration',
    outcomeStatement: 'Start Earning 27 Months Earlier',
    outcomeSubtext: 'While others are still in classrooms, you\'re already building your career and earning real income.',
    traditional: {
      label: 'Traditional College',
      value: '36 months',
      detail: '3-4 years of study before you can work'
    },
    professional: {
      label: 'India Learners',
      value: '300 days',
      detail: 'Graduate work-ready in under a year',
      badge: '27 Months Saved'
    },
    image: 'https://images.unsplash.com/photo-1762341116674-784c5dbedeb1?w=1200&q=90',
    accentColor: '#EF8F00',
    icon: Clock
  },
  {
    id: '02',
    number: '02',
    category: 'Skills That Matter',
    outcomeStatement: '100% Job-Relevant Skills',
    outcomeSubtext: 'Every hour you invest builds your professional portfolio with skills companies actually need today.',
    traditional: {
      label: 'Traditional College',
      value: '70%',
      detail: 'Outdated theory with limited application'
    },
    professional: {
      label: 'India Learners',
      value: '100%',
      detail: 'Pure industry skills, zero filler',
      badge: 'Learn What\'s Hiring'
    },
    image: 'https://images.unsplash.com/photo-1640163561337-b0d4161f7ce9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    accentColor: '#0038BC',
    icon: Target
  },
  {
    id: '03',
    number: '03',
    category: 'Always Current',
    outcomeStatement: 'Live Curriculum Updates',
    outcomeSubtext: 'Our curriculum evolves with the market so you\'re always learning what companies are hiring for today.',
    traditional: {
      label: 'Traditional College',
      value: '3-5 years',
      detail: 'Outdated content frozen in time'
    },
    professional: {
      label: 'India Learners',
      value: 'Real-time',
      detail: 'Curriculum updated continuously',
      badge: 'Always Current'
    },
    image: 'https://images.unsplash.com/photo-1672306325342-8373e06baf99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    accentColor: '#EF8F00',
    icon: TrendingUp
  },
  {
    id: '04',
    number: '04',
    category: 'Financial Impact',
    outcomeStatement: '₹3,00,000 Head Start',
    outcomeSubtext: 'Start earning real income 27 months earlier than traditional students, building wealth from day one.',
    traditional: {
      label: 'Traditional College',
      value: '₹0',
      detail: 'Years of fees, zero income'
    },
    professional: {
      label: 'India Learners',
      value: '₹3L+',
      detail: 'Start earning in month 10',
      badge: 'Real Financial Impact'
    },
    image: 'https://images.unsplash.com/photo-1758518729912-bf3a84c400e0?w=1200&q=90',
    accentColor: '#0038BC',
    icon: DollarSign
  },
  {
    id: '05',
    number: '05',
    category: 'Career Network',
    outcomeStatement: '150+ Hiring Companies',
    outcomeSubtext: 'Direct access to our exclusive network of vetted organizations actively looking to hire our graduates.',
    traditional: {
      label: 'Traditional College',
      value: '5-10',
      detail: 'Generic campus placement drives'
    },
    professional: {
      label: 'India Learners',
      value: '150+',
      detail: 'Exclusive employer partnerships',
      badge: '15x More Access'
    },
    image: 'https://images.unsplash.com/photo-1571645163064-77faa9676a46?w=1200&q=90',
    accentColor: '#EF8F00',
    icon: Users
  }
];

export function MathematicsOfAmbition() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const isMobile = useIsMobile(1024);

  return (
    <section
      className="relative py-32 md:py-40 lg:py-48 overflow-hidden"
      style={{
        background: '#FAFAFA'
      }}
    >
      {/* Subtle Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(#0E2A47 1px, transparent 1px),
            linear-gradient(90deg, #0E2A47 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px',
        }}
      />

      <div className="relative max-w-[1800px] mx-auto px-5 md:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-10 lg:mb-20 text-center"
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
            The Mathematics of Ambition
          </div>

          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.75rem, 4vw, 4rem)',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
              color: '#0E2A47',
              fontWeight: '700',
              marginBottom: '24px',
            }}
          >
            Why India Learns?
          </h2>

          <div
            className="h-[3px] w-24 mx-auto mb-10"
            style={{
              background: 'linear-gradient(90deg, #0038BC 0%, #EF8F00 100%)',
            }}
          />

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.9375rem, 2vw, 1.25rem)',
              lineHeight: '1.8',
              color: '#2C3A4B',
              fontWeight: '400',
              maxWidth: '700px',
              margin: '0 auto',
            }}
          >
            Five measurable reasons why professional training wins. The numbers tell the real story.
          </p>
        </motion.div>

        {/* Cards — Mobile: single card + dots, Desktop: horizontal accordion */}
        {isMobile ? (
          <div>
            {/* Active Card — Full Width */}
            {(() => {
              const item = comparisons[activeIndex];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative rounded-[24px] overflow-hidden"
                  style={{
                    minHeight: '480px',
                    background: '#FFFFFF',
                    boxShadow: '0 24px 64px -12px rgba(14, 42, 71, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.04)',
                  }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={item.image}
                      alt={item.outcomeStatement}
                      className="w-full h-full object-cover"
                      style={{ filter: 'brightness(0.65) contrast(1.1)' }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.7) 100%)' }}
                    />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col p-6 sm:p-8">
                    <div className="flex-1 flex flex-col justify-center">
                      {/* Category Badge */}
                      <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 self-start"
                        style={{
                          background: 'rgba(255, 255, 255, 0.12)',
                          backdropFilter: 'blur(20px)',
                          border: '1px solid rgba(255, 255, 255, 0.18)',
                        }}
                      >
                        <item.icon className="w-3.5 h-3.5" style={{ color: item.accentColor }} strokeWidth={2} />
                        <span style={{
                          fontFamily: 'var(--font-sans)', fontSize: '0.6875rem', fontWeight: '600',
                          color: 'rgba(255, 255, 255, 0.95)', letterSpacing: '0.05em', textTransform: 'uppercase',
                        }}>
                          {item.category}
                        </span>
                      </div>

                      {/* Main Headline */}
                      <h3 style={{
                        fontFamily: 'Playfair Display, serif',
                        fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
                        lineHeight: '1.2', letterSpacing: '-0.02em',
                        color: '#FFFFFF', fontWeight: '700', marginBottom: '16px',
                      }}>
                        {item.outcomeStatement}
                      </h3>

                      {/* Description */}
                      <p style={{
                        fontFamily: 'var(--font-sans)', fontSize: '0.9375rem',
                        lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.90)',
                        fontWeight: '400', marginBottom: '24px',
                      }}>
                        {item.outcomeSubtext}
                      </p>

                      {/* Comparison Boxes — stacked on mobile */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-4 rounded-xl" style={{
                          background: 'rgba(255, 255, 255, 0.08)',
                          backdropFilter: 'blur(20px)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                        }}>
                          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.625rem', fontWeight: '600', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                            {item.traditional.label}
                          </div>
                          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '1.5rem', fontWeight: '700', color: 'rgba(255, 255, 255, 0.95)', marginBottom: '2px' }}>
                            {item.traditional.value}
                          </div>
                          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                            {item.traditional.detail}
                          </div>
                        </div>

                        <div className="p-4 rounded-xl relative overflow-hidden" style={{
                          background: `linear-gradient(135deg, ${item.accentColor}25 0%, ${item.accentColor}15 100%)`,
                          backdropFilter: 'blur(20px)',
                          border: `2px solid ${item.accentColor}`,
                          boxShadow: `0 8px 24px ${item.accentColor}30`,
                        }}>
                          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full" style={{
                            background: item.accentColor, color: '#FFFFFF',
                            fontSize: '0.5625rem', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase',
                          }}>
                            {item.professional.badge}
                          </div>
                          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.625rem', fontWeight: '600', color: 'rgba(255, 255, 255, 0.7)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                            {item.professional.label}
                          </div>
                          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '1.5rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '2px' }}>
                            {item.professional.value}
                          </div>
                          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.85)' }}>
                            {item.professional.detail}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })()}

            {/* Dot Navigation */}
            <div className="flex justify-center gap-2 mt-6">
              {comparisons.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: index === activeIndex ? '32px' : '10px',
                    height: '10px',
                    background: index === activeIndex
                      ? comparisons[activeIndex].accentColor
                      : 'rgba(14, 42, 71, 0.15)',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
        <div className="flex gap-6 items-stretch min-h-[600px]">

          {comparisons.map((item, index) => {
            const isActive = index === activeIndex;
            const isHovered = hoveredIndex === index;

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  flex: isActive ? '0 0 56%' : '0 0 calc(11% - 12px)',
                }}
                transition={{
                  layout: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.5 },
                  scale: { duration: 0.5 }
                }}
                onClick={() => !isActive && setActiveIndex(index)}
                onMouseEnter={() => !isActive && setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative rounded-[32px] overflow-hidden"
                style={{
                  background: isActive ? '#FFFFFF' : (isHovered ? '#FFFFFF' : 'rgba(0, 0, 0, 0.05)'),
                  boxShadow: isActive
                    ? '0 24px 64px -12px rgba(14, 42, 71, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.04)'
                    : isHovered
                    ? '0 20px 40px -12px rgba(14, 42, 71, 0.2), 0 0 0 1px rgba(0, 56, 188, 0.08)'
                    : 'none',
                  cursor: isActive ? 'default' : 'pointer',
                  transition: isActive ? 'none' : 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {isActive ? (
                  // Large Featured Card Content - Apple Masterclass Style
                  <>
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      <img
                        src={item.image}
                        alt={item.outcomeStatement}
                        className="w-full h-full object-cover"
                        style={{
                          filter: 'brightness(0.65) contrast(1.1)',
                        }}
                      />
                      
                      {/* Gradient Overlay */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.7) 100%)',
                        }}
                      />
                    </div>

                    {/* Content Container */}
                    <div className="relative h-full flex flex-col p-12">
                      
                      {/* Top Section */}
                      <div className="flex-1 flex flex-col justify-center">
                        {/* Category Badge */}
                        <div
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 self-start"
                          style={{
                            background: 'rgba(255, 255, 255, 0.12)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.18)',
                          }}
                        >
                          <item.icon className="w-4 h-4" style={{ color: item.accentColor }} strokeWidth={2} />
                          <span
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.75rem',
                              fontWeight: '600',
                              color: 'rgba(255, 255, 255, 0.95)',
                              letterSpacing: '0.05em',
                              textTransform: 'uppercase',
                            }}
                          >
                            {item.category}
                          </span>
                        </div>

                        {/* Main Headline - LARGER */}
                        <h3
                          style={{
                            fontFamily: 'Playfair Display, serif',
                            fontSize: 'clamp(2.25rem, 3.5vw, 3.5rem)',
                            lineHeight: '1.15',
                            letterSpacing: '-0.02em',
                            color: '#FFFFFF',
                            fontWeight: '700',
                            marginBottom: '24px',
                            maxWidth: '90%',
                          }}
                        >
                          {item.outcomeStatement}
                        </h3>

                        {/* Description - LARGER */}
                        <p
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '1.125rem',
                            lineHeight: '1.7',
                            color: 'rgba(255, 255, 255, 0.90)',
                            fontWeight: '400',
                            maxWidth: '85%',
                            marginBottom: '48px',
                          }}
                        >
                          {item.outcomeSubtext}
                        </p>

                        {/* Comparison Boxes - Clean & Premium */}
                        <div className="grid grid-cols-2 gap-4 max-w-lg">
                          {/* Traditional Box */}
                          <div
                            className="p-6 rounded-2xl"
                            style={{
                              background: 'rgba(255, 255, 255, 0.08)',
                              backdropFilter: 'blur(20px)',
                              border: '1px solid rgba(255, 255, 255, 0.12)',
                            }}
                          >
                            <div
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.6875rem',
                                fontWeight: '600',
                                color: 'rgba(255, 255, 255, 0.6)',
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                marginBottom: '8px',
                              }}
                            >
                              {item.traditional.label}
                            </div>
                            <div
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '2rem',
                                fontWeight: '700',
                                color: 'rgba(255, 255, 255, 0.95)',
                                letterSpacing: '-0.01em',
                                marginBottom: '6px',
                              }}
                            >
                              {item.traditional.value}
                            </div>
                            <div
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.8125rem',
                                lineHeight: '1.5',
                                color: 'rgba(255, 255, 255, 0.7)',
                                fontWeight: '400',
                              }}
                            >
                              {item.traditional.detail}
                            </div>
                          </div>

                          {/* India Learns Box - Highlighted */}
                          <div
                            className="p-6 rounded-2xl relative overflow-hidden"
                            style={{
                              background: `linear-gradient(135deg, ${item.accentColor}25 0%, ${item.accentColor}15 100%)`,
                              backdropFilter: 'blur(20px)',
                              border: `2px solid ${item.accentColor}`,
                              boxShadow: `0 8px 32px ${item.accentColor}30`,
                            }}
                          >
                            {/* Accent Badge */}
                            <div
                              className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold"
                              style={{
                                background: item.accentColor,
                                color: '#FFFFFF',
                                fontSize: '0.625rem',
                                letterSpacing: '0.05em',
                                textTransform: 'uppercase',
                              }}
                            >
                              {item.professional.badge}
                            </div>

                            <div
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.6875rem',
                                fontWeight: '600',
                                color: 'rgba(255, 255, 255, 0.7)',
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                marginBottom: '8px',
                              }}
                            >
                              {item.professional.label}
                            </div>
                            <div
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '2rem',
                                fontWeight: '700',
                                color: '#FFFFFF',
                                letterSpacing: '-0.01em',
                                marginBottom: '6px',
                              }}
                            >
                              {item.professional.value}
                            </div>
                            <div
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.8125rem',
                                lineHeight: '1.5',
                                color: 'rgba(255, 255, 255, 0.85)',
                                fontWeight: '400',
                              }}
                            >
                              {item.professional.detail}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom CTA */}
                      <div className="mt-8">
                        <motion.button
                          whileHover={{ scale: 1.05, x: 4 }}
                          className="inline-flex items-center gap-2 text-white"
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.9375rem',
                            fontWeight: '600',
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          <span>Explore This Path</span>
                          <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                        </motion.button>
                      </div>
                    </div>
                  </>
                ) : (
                  // Compressed Card Content - CENTERED ICON
                  <>
                    {/* Background Image for Compressed Card */}
                    <div className="absolute inset-0">
                      <img
                        src={item.image}
                        alt={item.category}
                        className="w-full h-full object-cover"
                        style={{
                          filter: 'brightness(1.15) saturate(0.85)',
                        }}
                      />
                      
                      {/* Light Gradient Overlay - WHITEISH */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background: isHovered 
                            ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.80) 100%)'
                            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.92) 100%)',
                          transition: 'background 0.4s ease',
                        }}
                      />
                    </div>

                    {/* Centered Content */}
                    <div className="relative h-full flex flex-col items-center justify-center p-6">
                      
                      {/* Icon Circle - Center */}
                      <motion.div
                        className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                        style={{
                          background: isHovered 
                            ? `linear-gradient(135deg, ${item.accentColor} 0%, ${item.accentColor}CC 100%)`
                            : 'rgba(255, 255, 255, 0.6)',
                          border: isHovered ? 'none' : '2px solid rgba(14, 42, 71, 0.12)',
                          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                          boxShadow: isHovered ? `0 8px 24px ${item.accentColor}40` : 'none',
                        }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <item.icon 
                          className="w-7 h-7" 
                          style={{ 
                            color: isHovered ? '#FFFFFF' : 'rgba(14, 42, 71, 0.35)',
                            transition: 'color 0.3s ease',
                          }} 
                          strokeWidth={2}
                        />
                      </motion.div>

                      {/* Category Text on Hover */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className="text-center"
                          >
                            <div
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.8125rem',
                                fontWeight: '600',
                                color: '#0E2A47',
                                lineHeight: '1.4',
                                letterSpacing: '0.01em',
                              }}
                            >
                              {item.category}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Bottom Accent Dot */}
                      <div
                        className="absolute bottom-6 w-1.5 h-1.5 rounded-full"
                        style={{
                          background: item.accentColor,
                          opacity: isHovered ? 1 : 0.25,
                          transition: 'opacity 0.3s ease',
                        }}
                      />
                    </div>

                    {/* Hover Gradient Accent */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background: `linear-gradient(135deg, ${item.accentColor}12 0%, ${item.accentColor}05 100%)`,
                          }}
                        />
                      )}
                    </AnimatePresence>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
        )}

        {/* Bottom CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 lg:mt-32 rounded-[24px] lg:rounded-[32px] overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0E2A47 0%, #0038BC 100%)',
            boxShadow: '0 32px 80px -12px rgba(0, 56, 188, 0.4)',
          }}
        >
          <div className="relative px-6 py-10 md:px-12 md:py-16 lg:py-20">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
              <div className="absolute top-12 right-12 w-64 h-64 rounded-full blur-3xl" style={{ background: '#EF8F00' }} />
            </div>

            {/* Two Column Layout */}
            <div className="relative grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
              
              {/* Left Column - Content */}
              <div className="lg:pl-8">
                {/* Badge */}
                <div
                  className="inline-block px-6 py-2.5 rounded-full mb-8"
                  style={{
                    background: 'rgba(255, 255, 255, 0.15)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: 'rgba(255, 255, 255, 0.9)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Ready to Choose Smarter?
                  </span>
                </div>

                {/* Heading */}
                <h3
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                    lineHeight: '1.2',
                    letterSpacing: '-0.02em',
                    color: '#FFFFFF',
                    fontWeight: '700',
                    marginBottom: '24px',
                  }}
                >
                  Why Wait 3–4 Years<br />
                  To Start Your Career?
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.125rem',
                    lineHeight: '1.7',
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontWeight: '400',
                    marginBottom: '40px',
                  }}
                >
                  Graduate in 300 days. Work-ready. Industry-backed.
                  Start earning while others are still studying.
                </p>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-full transition-all duration-300"
                  style={{
                    background: '#FFFFFF',
                    color: '#0E2A47',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1rem',
                    fontWeight: '600',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 12px 32px rgba(255, 255, 255, 0.2)',
                  }}
                >
                  See Industry Programs
                  <ArrowRight className="w-5 h-5" strokeWidth={2} />
                </motion.button>
              </div>

              {/* Right Column - Consultant Image */}
              <div className="relative lg:flex justify-end hidden">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="relative"
                  style={{
                    width: '320px',
                    height: '400px',
                  }}
                >
                  {/* Background Card */}
                  <div
                    className="absolute inset-0 rounded-3xl overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, #FDB03D 0%, #F59E0B 100%)',
                      transform: 'rotate(-2deg)',
                      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    {/* Decorative Quote Icon */}
                    <div className="absolute top-6 right-6">
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 20C10 17.7909 8.20914 16 6 16V12C10.4183 12 14 15.5817 14 20H10ZM24 20C24 17.7909 22.2091 16 20 16V12C24.4183 12 28 15.5817 28 20H24Z" fill="rgba(0, 0, 0, 0.15)"/>
                      </svg>
                    </div>

                    {/* Placeholder Image */}
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: 'rgba(255, 255, 255, 0.5)',
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Image Placeholder
                      </div>
                    </div>

                    {/* Gradient Overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.1) 100%)',
                      }}
                    />
                  </div>

                  {/* Floating Info Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="absolute -bottom-6 -left-6 px-6 py-4 rounded-2xl z-10"
                    style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(20px)',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
                      border: '1px solid rgba(255, 255, 255, 0.5)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: '#0038BC',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        marginBottom: '4px',
                      }}
                    >
                      Talk to Advisor
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        color: '#0E2A47',
                      }}
                    >
                      Get Free Counseling
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}