import { motion } from 'motion/react';
import exampleImage from 'figma:asset/66e73f1479a503ac98ae1030c224725674eb5e6a.png';
import { useIsMobile } from '@/app/hooks/useIsMobile';

interface FAQCard {
  number: string;
  question: string;
  answer: string;
  pinColor: string;
  cardBg: string;
  rotation: number;
}

const faqCards: FAQCard[] = [
  {
    number: '01',
    question: 'How long are the diploma programs?',
    answer: 'Most programs are designed to be completed in 9 months with structured academic support.',
    pinColor: '#93C5FD', // soft blue
    cardBg: '#EFF6FF', // muted blue
    rotation: -3
  },
  {
    number: '02',
    question: 'Are these qualifications recognised?',
    answer: 'Yes. Our diplomas are industry-aligned and recognised through global academic partnerships.',
    pinColor: '#86EFAC', // light green
    cardBg: '#F0FDF4', // soft green
    rotation: 2
  },
  {
    number: '03',
    question: 'Can I start working immediately after completion?',
    answer: 'Yes. Programs are built to prepare you for direct entry into relevant job roles.',
    pinColor: '#FED7AA', // warm cream/peach
    cardBg: '#FFF7ED', // cream
    rotation: -2
  },
  {
    number: '04',
    question: 'Is this a replacement for traditional university?',
    answer: 'It is a faster, skill-focused alternative designed for students who want direct career outcomes.',
    pinColor: '#FCA5A5', // soft coral
    cardBg: '#FEF2F2', // light coral
    rotation: 3
  }
];

export function PremiumFAQ() {
  const isMobile = useIsMobile();

  return (
    <section
      className="relative py-32 md:py-40 overflow-hidden"
      style={{
        background: '#FAFAFA'
      }}
    >
      {/* Subtle Texture */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(#000 1px, transparent 1px),
            linear-gradient(90deg, #000 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Decorative Background Elements - Certificates/Papers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Certificate 1 - Top Right */}
        <motion.div
          initial={{ opacity: 0, x: 100, rotate: 0 }}
          whileInView={{ opacity: 0.04, x: 0, rotate: 12 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="absolute top-20 right-[-100px] w-[400px] h-[300px] rounded-2xl overflow-hidden hidden lg:block"
          style={{
            filter: 'grayscale(1) brightness(1.2)',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1638636241638-aef5120c5153?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Paper Document - Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -100, rotate: 0 }}
          whileInView={{ opacity: 0.05, x: 0, rotate: -8 }}
          transition={{ duration: 2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="absolute top-1/3 left-[-80px] w-[350px] h-[280px] rounded-2xl overflow-hidden hidden lg:block"
          style={{
            filter: 'grayscale(1) brightness(1.3)',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1518893560155-b89cac6db0c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Certificate 2 - Bottom Right */}
        <motion.div
          initial={{ opacity: 0, y: 100, rotate: 0 }}
          whileInView={{ opacity: 0.04, y: 0, rotate: -10 }}
          transition={{ duration: 2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="absolute bottom-32 right-10 w-[380px] h-[280px] rounded-2xl overflow-hidden hidden lg:block"
          style={{
            filter: 'grayscale(1) brightness(1.1)',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1638636241638-aef5120c5153?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Decorative Floating Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full opacity-[0.03] hidden md:block"
          style={{
            background: 'radial-gradient(circle, #0038BC 0%, transparent 70%)',
          }}
        />

        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/3 left-1/4 w-24 h-24 rounded-full opacity-[0.04] hidden md:block"
          style={{
            background: 'radial-gradient(circle, #EF8F00 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-[1600px] mx-auto px-5 md:px-8 lg:px-12">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.75rem, 4vw, 4rem)',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
              color: '#0E2A47',
              fontWeight: '700',
              marginBottom: '20px',
            }}
          >
            Questions You Might Be Thinking About
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.25rem',
              lineHeight: '1.7',
              color: '#2C3A4B',
              fontWeight: '400',
            }}
          >
            Clear answers before you decide.
          </p>
        </motion.div>

        {/* Pinned Note Cards - Staggered Layout */}
        <div 
          className="flex justify-center items-start gap-6 lg:gap-8 flex-wrap lg:flex-nowrap"
          style={{
            perspective: '2000px'
          }}
        >
          {faqCards.map((card, index) => (
            <motion.article
              key={card.number}
              initial={{ opacity: 0, y: 60, rotateZ: 0 }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotateZ: isMobile ? 0 : card.rotation
              }}
              transition={{ 
                duration: 1,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1]
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -12,
                rotateZ: 0,
                scale: 1.05,
                transition: { duration: 0.4 }
              }}
              className="relative w-full lg:w-[340px] flex-shrink-0"
              style={{
                transformStyle: 'preserve-3d',
                marginTop: isMobile ? '0px' : (index % 2 === 0 ? '0px' : '40px'),
              }}
            >
              {/* Colored Pin at Top */}
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${card.pinColor} 0%, ${card.pinColor}DD 100%)`,
                  boxShadow: `
                    0 4px 12px ${card.pinColor}60,
                    0 0 0 6px rgba(255, 255, 255, 0.9),
                    0 0 0 7px ${card.pinColor}40
                  `,
                }}
              >
                {/* Inner pin dot */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.4)',
                  }}
                />
              </div>

              {/* Note Card */}
              <div
                className="relative rounded-[20px] overflow-hidden"
                style={{
                  background: card.cardBg,
                  minHeight: isMobile ? 'auto' : '380px',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  boxShadow: `
                    0 20px 50px -12px rgba(0, 0, 0, 0.12),
                    0 4px 20px rgba(0, 0, 0, 0.06),
                    inset 0 1px 0 rgba(255, 255, 255, 0.8)
                  `,
                }}
              >
                {/* Subtle Lined Paper Effect */}
                <div 
                  className="absolute inset-0 opacity-[0.03] pointer-events-none"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      transparent,
                      transparent 31px,
                      ${card.pinColor} 31px,
                      ${card.pinColor} 32px
                    )`,
                    marginTop: '80px',
                  }}
                />

                {/* Card Content */}
                <div className="relative p-6 md:p-8 lg:p-10">
                  
                  {/* Large Number */}
                  <div
                    style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '3rem',
                      fontWeight: '800',
                      lineHeight: '1',
                      color: card.pinColor,
                      marginBottom: '24px',
                      opacity: '0.4',
                    }}
                  >
                    {card.number}
                  </div>

                  {/* Question - Bold */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1.375rem',
                      lineHeight: '1.4',
                      fontWeight: '700',
                      color: '#0E2A47',
                      marginBottom: '16px',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {card.question}
                  </h3>

                  {/* Answer - Smaller */}
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1rem',
                      lineHeight: '1.7',
                      fontWeight: '400',
                      color: '#2C3A4B',
                    }}
                  >
                    {card.answer}
                  </p>
                </div>

                {/* Bottom Corner Fold Effect (subtle) */}
                <div
                  className="absolute bottom-0 right-0"
                  style={{
                    width: '0',
                    height: '0',
                    borderStyle: 'solid',
                    borderWidth: '0 0 32px 32px',
                    borderColor: `transparent transparent rgba(0, 0, 0, 0.03) transparent`,
                  }}
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Supportive Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-24"
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.125rem',
              lineHeight: '1.7',
              color: '#2C3A4B',
              fontWeight: '500',
            }}
          >
            Still have questions?{' '}
            <span
              style={{
                color: '#0038BC',
                fontWeight: '700',
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: '4px',
              }}
            >
              Let's talk
            </span>
            {' '}— our team is here to help.
          </p>
        </motion.div>
      </div>
    </section>
  );
}