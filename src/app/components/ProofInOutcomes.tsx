import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ActionCard {
  id: string;
  headline: string;
  supportingText: string;
  ctaText: string;
  imageUrl: string;
  gradientOverlay: string;
}

const actionCards: ActionCard[] = [
  {
    id: '01',
    headline: 'Next Cohort Open',
    supportingText: 'Limited seats. Applications closing soon.',
    ctaText: 'Apply Now',
    imageUrl: 'https://images.unsplash.com/photo-1760121788536-9797394e210e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjBlbXB0eSUyMGNoYWlycyUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzcxODI5OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradientOverlay: 'linear-gradient(135deg, rgba(0, 56, 188, 0.85) 0%, rgba(14, 42, 71, 0.75) 100%)',
  },
  {
    id: '02',
    headline: 'Program Brochure',
    supportingText: 'Full curriculum, structure & career tracks.',
    ctaText: 'Download PDF',
    imageUrl: 'https://images.unsplash.com/photo-1672356203083-a0206308c7ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRvY3VtZW50JTIwcGFwZXIlMjBncmFkaWVudCUyMGxpZ2h0fGVufDF8fHx8MTc3MTgyOTk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradientOverlay: 'linear-gradient(135deg, rgba(239, 143, 0, 0.88) 0%, rgba(249, 115, 22, 0.82) 100%)',
  },
  {
    id: '03',
    headline: 'Career Consult',
    supportingText: 'Speak to an advisor. Choose your path.',
    ctaText: 'Book a Call',
    imageUrl: 'https://images.unsplash.com/photo-1720879996903-24859d1df48f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3Jrc3BhY2UlMjBkZXNrJTIwYWVyaWFsJTIwdmlld3xlbnwxfHx8fDE3NzE4Mjk5NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradientOverlay: 'linear-gradient(135deg, rgba(37, 99, 235, 0.82) 0%, rgba(59, 130, 246, 0.72) 100%)',
  },
];

export function ProofInOutcomes() {
  return (
    <section
      className="relative py-32 md:py-40 lg:py-48 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FAFAFA 0%, #FFFFFF 100%)',
      }}
    >
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/2 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.015]"
          style={{
            background: 'radial-gradient(circle, #0038BC 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div className="relative max-w-[1600px] mx-auto px-5 md:px-8 lg:px-16">
        
        {/* Asymmetric Two-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-8 md:gap-16 lg:gap-24 items-start">
          
          {/* LEFT SIDE - Bold Typography Statement (5 columns) */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            {/* Small Eyebrow */}
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.6875rem',
                letterSpacing: '0.28em',
                fontWeight: '600',
                textTransform: 'uppercase',
                color: '#0038BC',
                marginBottom: '48px',
              }}
            >
              The New Standard
            </div>

            {/* MASSIVE All-Caps Statement */}
            <h2
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(2.25rem, 7vw, 7rem)',
                lineHeight: '0.95',
                letterSpacing: '-0.03em',
                fontWeight: '800',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, #0E2A47 0%, #0038BC 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              9 Months.<br />
              Real<br />
              Careers.
            </h2>
          </motion.div>

          {/* RIGHT SIDE - Three Premium Image Cards (7 columns) */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="space-y-6">
              {actionCards.map((card, index) => (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.3 + index * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden"
                  style={{
                    borderRadius: '28px',
                    boxShadow: '0 12px 40px -8px rgba(14, 42, 71, 0.15)',
                    transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 20px 60px -8px rgba(14, 42, 71, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 12px 40px -8px rgba(14, 42, 71, 0.15)';
                  }}
                >
                  {/* Full Image Background */}
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${card.imageUrl})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />

                  {/* Soft Gradient Overlay for Readability */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: card.gradientOverlay,
                    }}
                  />

                  {/* Card Content */}
                  <div className="relative px-5 py-6 md:px-10 md:py-12 lg:px-12 lg:py-14">
                    {/* Headline */}
                    <h3
                      className="mb-3"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)',
                        lineHeight: '1.2',
                        letterSpacing: '-0.01em',
                        fontWeight: '700',
                        color: '#FFFFFF',
                        textTransform: 'uppercase',
                      }}
                    >
                      {card.headline}
                    </h3>

                    {/* Supporting Text */}
                    <p
                      className="mb-6"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '1rem',
                        lineHeight: '1.6',
                        color: 'rgba(255, 255, 255, 0.92)',
                        fontWeight: '400',
                        maxWidth: 'min(100%, 420px)',
                      }}
                    >
                      {card.supportingText}
                    </p>

                    {/* Minimal CTA with Arrow */}
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 group/cta transition-all duration-300"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9375rem',
                        fontWeight: '600',
                        color: '#FFFFFF',
                        letterSpacing: '0.01em',
                      }}
                    >
                      <span className="group-hover/cta:translate-x-1 transition-transform duration-300">
                        {card.ctaText}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform duration-300"
                        strokeWidth={2.5}
                      />
                    </a>
                  </div>

                  {/* Subtle Edge Highlight */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      borderRadius: '28px',
                      boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.15)',
                    }}
                  />
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}