import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { useIsMobile } from '@/app/hooks/useIsMobile';
const heroImage = '/images/woman-suit-stands-front-building-with-large-window 2.png';

const DESIGN_W = 2063;
const DESIGN_H = 1298;

const schools = [
  { name: 'Fashion', color: '#FF9A9E' },
  { name: 'Aviation', color: '#A78BFA' },
  { name: 'Hospitality', color: '#FF6B6B' },
  { name: 'Logistics', color: '#FFC896' }
];

function MobileHeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#fefdfb] overflow-hidden"
    >
      {/* Background Gradients */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(60% 80% at 50% 50%, rgba(255, 132, 134, 0.12) 0%, transparent 60%),
            radial-gradient(70% 100% at 50% 80%, rgba(214, 125, 195, 0.1) 0%, transparent 60%)
          `,
        }}
      />

      {/* Noise Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative px-5 pt-6 pb-10">
        {/* Mobile Navbar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-8"
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '18px',
              fontWeight: '300',
              color: 'rgba(0, 0, 0, 0.85)',
              letterSpacing: '-0.02em',
            }}
          >
            INDIALEARNS
          </span>
          <button
            style={{
              background: '#FF6B6B',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '10px 20px',
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Apply Now
          </button>
        </motion.div>

        {/* Micro Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-5"
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.25rem, 5vw, 1.75rem)',
              fontWeight: '700',
              color: 'rgba(0, 0, 0, 0.9)',
              lineHeight: '1.3',
              letterSpacing: '-0.5px',
            }}
          >
            Most graduates struggle to land industry jobs. We fix that.
          </p>
        </motion.div>

        {/* Glass Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
          style={{
            background: 'rgba(255, 255, 255, 0.75)',
            backdropFilter: 'blur(20px)',
            border: '1px solid #FF7D7D',
            borderRadius: '20px',
            padding: '20px 24px',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.8)',
            filter: 'drop-shadow(0px 8px 24px rgba(255, 107, 107, 0.08))',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              fontWeight: '400',
              color: 'rgba(0, 0, 0, 0.7)',
              lineHeight: '1.7',
              margin: 0,
            }}
          >
            At <strong style={{ fontWeight: '700', color: 'rgba(0, 0, 0, 0.85)' }}>India Learns</strong>, we teach you the exact skills that Airlines, Fashion Brands, Logistics Hubs, and Hotels are hiring for <span style={{ fontWeight: '600', color: '#FF6B6B' }}>right now</span>.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="w-full"
            style={{
              background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8585 100%)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '16px',
              padding: '18px 32px',
              fontFamily: 'var(--font-sans)',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 12px 36px rgba(255, 107, 107, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              height: '56px',
            }}
          >
            <span>Explore Schools</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative mb-8 rounded-3xl overflow-hidden"
          style={{ aspectRatio: '3/4' }}
        >
          <img
            src={heroImage}
            alt="Professional woman"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* "Start your Career" Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mb-2"
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(2.5rem, 10vw, 4rem)',
              fontWeight: '300',
              lineHeight: '1',
              letterSpacing: '-2px',
              margin: 0,
              color: '#2A2A2A',
            }}
          >
            Start your Career
          </p>
        </motion.div>

        {/* "IN 270 DAYS" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, type: "spring", bounce: 0.3 }}
          className="mb-6"
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(3.5rem, 14vw, 6rem)',
              fontWeight: '800',
              lineHeight: '1',
              letterSpacing: '-4px',
              margin: 0,
              background: 'linear-gradient(0deg, #FF7777, #FF7777)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            IN 270 DAYS
          </p>
        </motion.div>

        {/* Badge + Schools */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col gap-4"
        >
          {/* Direct-to-Industry Badge */}
          <div className="flex items-center gap-3">
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                borderRadius: '100px',
                padding: '0 16px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(255, 107, 107, 0.1)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: '#FF6B6B' }} />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: 'rgba(0, 0, 0, 0.75)',
                }}
              >
                Direct-to-Industry Education
              </span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: '600',
                color: 'rgba(0, 0, 0, 0.3)',
              }}
            >
              Est. 2025
            </span>
          </div>

          {/* Schools pills */}
          <div className="flex gap-2 flex-wrap">
            {schools.map((school, index) => (
              <motion.div
                key={school.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.1 + index * 0.08 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                }}
              >
                <div
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: school.color,
                    boxShadow: `0 0 8px ${school.color}88`,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: 'rgba(0, 0, 0, 0.8)',
                  }}
                >
                  {school.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function AdaptedHeroSection() {
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scaleFactor, setScaleFactor] = useState(1);

  useEffect(() => {
    if (isMobile) return;
    const el = sectionRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0].contentRect.width;
      setScaleFactor(width / DESIGN_W);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const headlineY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);
  const navY = useTransform(scrollYProgress, [0, 0.3], [0, -20]);
  const navOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);

  if (isMobile) {
    return <MobileHeroSection />;
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#fefdfb] overflow-hidden"
      style={{ aspectRatio: `${DESIGN_W}/${DESIGN_H}` }}
    >
      {/* Scaled inner container — all children use exact Figma pixel values */}
      <div
        style={{
          width: `${DESIGN_W}px`,
          height: `${DESIGN_H}px`,
          transform: `scale(${scaleFactor})`,
          transformOrigin: 'top left',
          position: 'relative',
        }}
      >

        {/* NAVBAR */}
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute z-50"
          style={{
            left: '476px',
            top: '50px',
            width: '640px',
            height: '55px',
            y: navY,
            opacity: navOpacity,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              background: '#E8E2E2',
              backdropFilter: 'blur(35px)',
              WebkitBackdropFilter: 'blur(35px)',
              borderRadius: '16px',
              padding: '8px 8px 8px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '120px',
            }}
          >
            <span style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '20px',
              fontWeight: '300',
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}>
              INDIALEARNS
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '16px',
                fontWeight: '500',
                color: '#FFFFFF',
                cursor: 'pointer',
                lineHeight: '145%',
                letterSpacing: '-0.005em',
              }}>
                Contact
              </span>
              <button style={{
                background: '#FFFFFF',
                color: '#000000',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 12px',
                fontFamily: 'var(--font-sans)',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                lineHeight: '145%',
                letterSpacing: '-0.005em',
              }}>
                Apply Now
              </button>
            </div>
          </div>
        </motion.div>

        {/* Background Gradients */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(60.13% 95.57% at 48.76% 50%, rgba(255, 132, 134, 0.15) 0%, rgba(0, 0, 0, 0) 50%),
              radial-gradient(71.83% 114.16% at 51.24% 80%, rgba(217, 147, 207, 0.137) 0%, rgba(0, 0, 0, 0) 50%),
              radial-gradient(71.24% 113.23% at 49.59% 20%, rgba(214, 125, 195, 0.133) 0%, rgba(0, 0, 0, 0) 50%)
            `,
          }}
        />

        {/* Noise Texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        />

        {/* Floating Orbs */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: '767.664px',
            height: '767.664px',
            left: '1247.39px',
            top: '64.28px',
            background: 'radial-gradient(70.71% 70.71% at 50% 50%, rgba(255, 107, 107, 0.2) 0%, rgba(255, 154, 158, 0.1) 40%, rgba(0, 0, 0, 0) 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: [0, 80, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: '599.955px',
            height: '599.955px',
            left: '-6.81px',
            top: '678.2px',
            background: 'radial-gradient(70.71% 70.71% at 50% 50%, rgba(167, 139, 250, 0.25) 0%, rgba(229, 222, 255, 0.15) 40%, rgba(0, 0, 0, 0) 70%)',
            filter: 'blur(70px)',
          }}
          animate={{
            x: [0, -60, 0],
            y: [0, 60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: '496.95px',
            height: '496.95px',
            left: '726.39px',
            top: '536.27px',
            background: 'radial-gradient(70.71% 70.71% at 50% 50%, rgba(255, 200, 150, 0.18) 0%, rgba(255, 220, 180, 0.08) 40%, rgba(0, 0, 0, 0) 70%)',
            filter: 'blur(80px)',
          }}
          animate={{
            x: [0, 40, 0],
            y: [0, -35, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

        {/* Geometric Shapes */}
        <motion.div
          className="absolute pointer-events-none opacity-[0.04]"
          style={{ left: '1429.3px', top: '193.44px', width: '320px', height: '320px' }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-full h-full border-[4px] border-orange-400 rounded-[60px] transform rotate-45" />
        </motion.div>

        <motion.div
          className="absolute pointer-events-none opacity-[0.05]"
          style={{ left: '1186.62px', top: '674.16px', width: '330.17px', height: '330.17px' }}
          animate={{ rotate: [0, -360], scale: [1, 1.3, 1] }}
          transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon points="50,5 95,95 5,95" fill="none" stroke="rgba(255, 107, 107, 0.3)" strokeWidth="2" />
          </svg>
        </motion.div>

        <motion.div
          className="absolute pointer-events-none opacity-[0.06]"
          style={{ left: '558.06px', top: '978.25px', width: '233.5px', height: '233.5px' }}
          animate={{ rotate: [0, 360], x: [0, 30, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-full h-full border-[3px] border-purple-400 rounded-full" style={{ borderStyle: 'dashed' }} />
        </motion.div>

        {/* Floating Particles */}
        {[
          { left: 335.19, top: 165.79, opacity: 0.6, size: 11.68 },
          { left: 446.55, top: 311.88, opacity: 0.27, size: 8.91 },
          { left: 616.03, top: 337.97, opacity: 0.41, size: 10.54 },
          { left: 723.01, top: 412.13, opacity: 0.4, size: 10.46 },
          { left: 912.83, top: 440.52, opacity: 0.6, size: 11.68 },
          { left: 1009.57, top: 544.83, opacity: 0.43, size: 10.74 },
          { left: 1201.64, top: 577.96, opacity: 0.6, size: 11.68 },
          { left: 1295.27, top: 670.12, opacity: 0.49, size: 11.13 },
          { left: 1465.73, top: 876.07, opacity: 0.21, size: 8.14 },
          { left: 1579.76, top: 784.35, opacity: 0.6, size: 11.67 },
          { left: 1767.23, top: 939.68, opacity: 0.35, size: 9.95 },
          { left: 1897.94, top: 1116.19, opacity: 0.2, size: 8 },
        ].map((particle, i) => {
          const colorSet = i % 3 === 0
            ? { bg: 'linear-gradient(135deg, #FF6B6B 0%, #FF9A9E 100%)', glow: 'rgba(255, 107, 107, 0.5)' }
            : i % 3 === 1
            ? { bg: 'linear-gradient(135deg, #A78BFA 0%, #E5DEFF 100%)', glow: 'rgba(167, 139, 250, 0.5)' }
            : { bg: 'linear-gradient(135deg, #FF9A9E 0%, #FFC9C9 100%)', glow: 'rgba(255, 154, 158, 0.5)' };
          return (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                left: `${particle.left}px`,
                top: `${particle.top}px`,
                background: colorSet.bg,
                opacity: particle.opacity,
                boxShadow: `0 0 20px ${colorSet.glow}`,
              }}
              animate={{
                y: [0, -100 - i * 10, 0],
                x: [0, (i % 2 === 0 ? 30 : -30), 0],
                opacity: [particle.opacity * 0.5, particle.opacity, particle.opacity * 0.5],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 8 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          );
        })}

        {/* WOMAN IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="absolute overflow-hidden pointer-events-none"
          style={{
            left: '902px',
            top: '130px',
            width: '959px',
            height: '1104px',
            opacity: imageOpacity,
            scale: imageScale,
          }}
        >
          <img
            src={heroImage}
            alt="Professional woman"
            className="absolute inset-0 w-full h-full max-w-none"
            style={{ objectFit: 'cover' }}
          />
        </motion.div>

        {/* SCHOOLS CARD */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute z-40"
          style={{
            left: '1672px',
            top: '145px',
            width: '260px',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.95) 100%)',
              backdropFilter: 'blur(40px)',
              border: '2px solid rgba(255, 107, 107, 0.15)',
              borderRadius: '20px',
              padding: '28px 32px',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.12), 0 12px 30px rgba(255, 107, 107, 0.2), inset 0 2px 0 #FFFFFF, inset 0 0 60px rgba(255, 107, 107, 0.03)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-[2px]"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255, 107, 107, 0.4) 50%, transparent 100%)',
              }}
            />

            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: '800',
                color: 'rgba(0, 0, 0, 0.5)',
                letterSpacing: '0.88px',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              Schools
            </div>

            <div className="space-y-3">
              {schools.map((school, index) => (
                <motion.div
                  key={school.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.08 }}
                  whileHover={{
                    x: 6,
                    backgroundColor: 'rgba(255, 107, 107, 0.06)',
                  }}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '15px',
                    fontWeight: '600',
                    color: 'rgba(0, 0, 0, 0.85)',
                    letterSpacing: '-0.15px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 10px',
                    borderRadius: '10px',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${school.color}, ${school.color}dd)`,
                      boxShadow: `0 0 10px ${school.color}99, 0 0 20px ${school.color}66`,
                      flexShrink: 0,
                    }}
                  />
                  <span>School of {school.name}</span>
                </motion.div>
              ))}
            </div>

            <div
              className="mt-5 pt-5"
              style={{ borderTop: '1px solid rgba(0, 0, 0, 0.06)' }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '11px',
                  fontWeight: '700',
                  color: 'rgba(0, 0, 0, 0.4)',
                  letterSpacing: '0.44px',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                }}
              >
                4 Professional Schools
              </div>
            </div>

            <div
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255, 107, 107, 0.15) 0%, transparent 70%)',
                filter: 'blur(30px)',
              }}
            />
          </div>
        </motion.div>

        {/* LEFT CONTENT */}
        <div className="absolute z-30" style={{ left: '236px', top: '175px', width: '680px' }}>

          {/* Decorative Icon */}
          <motion.div
            initial={{ opacity: 0, rotate: -180, scale: 0 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.1, type: "spring" }}
            className="absolute"
            style={{ left: '-64.11px', top: '-0.11px' }}
          >
            <Sparkles className="w-10 h-10" style={{ color: '#FF6B6B', opacity: 0.3 }} />
          </motion.div>

          {/* Micro Headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ position: 'absolute', left: '0', top: '0', width: '680px' }}
          >
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '28px',
              fontWeight: '700',
              color: 'rgba(0, 0, 0, 0.9)',
              lineHeight: '36px',
              letterSpacing: '-0.84px',
            }}>
              Most graduates struggle to land
            </p>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '28px',
              fontWeight: '700',
              color: 'rgba(0, 0, 0, 0.9)',
              lineHeight: '36px',
              letterSpacing: '-0.84px',
              marginTop: '0',
            }}>
              industry jobs. We fix that.
            </p>
          </motion.div>

          {/* Glass Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="absolute"
            style={{
              left: '0',
              top: '105px',
              width: '607px',
              background: 'rgba(255, 255, 255, 0.75)',
              backdropFilter: 'blur(20px)',
              border: '1px solid #FF7D7D',
              borderRadius: '24px',
              padding: '33px 37px',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.8)',
              filter: 'drop-shadow(0px 8px 32px rgba(255, 107, 107, 0.08))',
            }}
          >
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '20px',
              fontWeight: '400',
              color: 'rgba(0, 0, 0, 0.7)',
              lineHeight: '34px',
              letterSpacing: '0.1px',
              margin: 0,
            }}>
              At <strong style={{ fontWeight: '700', color: 'rgba(0, 0, 0, 0.85)' }}>India Learns</strong>, we teach you the exact skills that Airlines, Fashion Brands, Logistics Hubs, and Hotels are hiring for <span style={{ fontWeight: '600', color: '#FF6B6B' }}>right now</span>.
            </p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute flex items-center gap-4"
            style={{ left: '0', top: '364px' }}
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8585 100%)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '100px',
                padding: '20px 44px',
                fontFamily: 'var(--font-sans)',
                fontSize: '16px',
                fontWeight: '700',
                letterSpacing: '-0.16px',
                cursor: 'pointer',
                boxShadow: '0 16px 48px rgba(255, 107, 107, 0.4), 0 4px 12px rgba(255, 107, 107, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                height: '64px',
              }}
            >
              <span>Explore Schools</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>

        {/* HEADLINE SYSTEM */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="absolute z-20"
          style={{
            left: '236px',
            top: '720px',
            width: '1300px',
            y: headlineY,
            opacity: opacity,
          }}
        >
          {/* "Start your Career" */}
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '120px',
              fontWeight: '300',
              lineHeight: '118px',
              letterSpacing: '-4.4px',
              textTransform: 'capitalize',
              margin: 0,
              background: 'linear-gradient(0deg, #2A2A2A, #2A2A2A)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              position: 'relative',
            }}
          >
            Start your Career
          </motion.p>

          {/* Direct-to-Industry Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="flex items-center gap-4"
            style={{ marginTop: '24px' }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              style={{
                background: 'rgba(255, 255, 255, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                borderRadius: '100px',
                padding: '0 24px',
                height: '47px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 6px 20px rgba(255, 107, 107, 0.12)',
                cursor: 'pointer',
              }}
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="w-4 h-4" style={{ color: '#FF6B6B' }} />
              </motion.div>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                fontWeight: '700',
                color: 'rgba(0, 0, 0, 0.75)',
                letterSpacing: '0.14px',
              }}>
                Direct-to-Industry Education
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                fontWeight: '600',
                color: 'rgba(0, 0, 0, 0.35)',
                letterSpacing: '0.28px',
              }}
            >
              Est. 2025
            </motion.div>
          </motion.div>
        </motion.div>

        {/* "IN 270 DAYS" - MASSIVE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.1, type: "spring", bounce: 0.3 }}
          className="absolute z-30"
          style={{ left: '241px', top: '935px' }}
        >
          <motion.div
            className="absolute pointer-events-none"
            style={{
              left: '-40px',
              top: '-20px',
              width: '1200px',
              height: '250px',
              background: 'radial-gradient(ellipse at center, rgba(255, 119, 119, 0.15) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '190px',
              fontWeight: '800',
              lineHeight: '118px',
              letterSpacing: '-9px',
              textTransform: 'capitalize',
              margin: 0,
              background: 'linear-gradient(0deg, #FF7777, #FF7777)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              position: 'relative',
            }}
          >
            IN 270 DAYS
          </p>
        </motion.div>

        {/* Bottom-right sparkle */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="absolute pointer-events-none"
          style={{ left: '1981.49px', top: '1216.49px', width: '48px', height: '48px' }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-12 h-12" style={{ color: '#A78BFA', opacity: 0.15 }} />
          </motion.div>
        </motion.div>

      </div>{/* end scaled container */}
    </section>
  );
}
