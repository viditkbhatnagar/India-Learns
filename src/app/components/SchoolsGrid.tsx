import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedSection } from '@/app/components/AnimatedSection';

interface School {
  name: string;
  description: string;
  outcome: string;
  image: string;
}

const schools: School[] = [
  {
    name: 'School of Fashion',
    description: '270 days from concept to collection. Learn pattern-making, textile selection, and brand positioning from designers who dress the industry.',
    outcome: 'Fashion Designer • Stylist • Brand Manager',
    image: 'https://images.unsplash.com/photo-1767458770505-4daf3e3a3f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYXRlbGllciUyMGx1eHVyeSUyMGRlc2lnbmVyfGVufDF8fHx8MTc3MDAyMzAzOXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'School of Aviation',
    description: 'Ground operations to cabin crew excellence. Master aviation protocols, safety systems, and customer service at 30,000 feet.',
    outcome: 'Cabin Crew • Ground Staff • Airport Operations',
    image: 'https://images.unsplash.com/photo-1764547168047-47111f65814e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmlhdGlvbiUyMGNvY2twaXQlMjBwcm9mZXNzaW9uYWwlMjBwaWxvdHxlbnwxfHx8fDE3NzAwMjMwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'School of Hospitality',
    description: 'From front desk to executive suites. Build expertise in guest relations, luxury service standards, and hotel operations management.',
    outcome: 'Hotel Manager • Concierge • Events Coordinator',
    image: 'https://images.unsplash.com/photo-1744782996368-dc5b7e697f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY5OTIzNDY1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'School of Logistics',
    description: 'Supply chain mastery in 9 months. Navigate procurement, warehousing, and last-mile delivery with real-world case studies.',
    outcome: 'Supply Chain Analyst • Operations Manager • Procurement Specialist',
    image: 'https://images.unsplash.com/photo-1727507691497-1f25e36ed301?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjBjYXJnbyUyMGFpcnBvcnQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcwMDIzMDQwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function SchoolsGrid() {
  return (
    <section className="relative px-6 md:px-12 py-32 overflow-hidden bg-white">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            opacity: [0.06, 0.12, 0.06],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(74, 44, 66, 0.1) 0%, transparent 70%)',
            filter: 'blur(90px)',
          }}
        />
        
        <motion.div
          animate={{
            opacity: [0.08, 0.14, 0.08],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/4 right-0 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(27, 75, 90, 0.12) 0%, transparent 70%)',
            filter: 'blur(95px)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="mb-20">
            <div className="mb-6">
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.2em',
                  background: 'linear-gradient(135deg, #1B4B5A 0%, #4A2C42 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontWeight: '500',
                  textTransform: 'uppercase'
                }}
              >
                Choose Your Path
              </span>
            </div>
            <h2 
              className="mb-6"
              style={{ 
                fontFamily: 'Playfair Display, serif', 
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                lineHeight: '1.15',
                letterSpacing: '-0.02em',
                background: 'linear-gradient(135deg, #1B4B5A 0%, #3E4A6B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: '700'
              }}
            >
              Schools of Excellence
            </h2>
            <p 
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.25rem',
                lineHeight: '1.6',
                color: 'rgba(42, 42, 42, 0.65)',
                fontWeight: '300',
                maxWidth: '600px'
              }}
            >
              Four departments. Four direct pathways to employment. Choose your accelerated future.
            </p>
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {schools.map((school, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div 
                className="group bg-white overflow-hidden transition-all duration-500 cursor-pointer relative"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                style={{
                  border: '1px solid rgba(62, 74, 107, 0.12)',
                  boxShadow: '0 4px 20px rgba(62, 74, 107, 0.06)'
                }}
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={school.image}
                      alt={school.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(27, 75, 90, 0.1) 0%, rgba(62, 74, 107, 0.1) 100%)' 
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 
                    className="mb-4"
                    style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.75rem',
                      lineHeight: '1.3',
                      background: 'linear-gradient(135deg, #1B4B5A 0%, #3E4A6B 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      letterSpacing: '-0.01em',
                      fontWeight: '700'
                    }}
                  >
                    {school.name}
                  </h3>
                  
                  <p 
                    className="mb-6"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1rem',
                      lineHeight: '1.7',
                      color: 'rgba(42, 42, 42, 0.7)',
                      fontWeight: '300'
                    }}
                  >
                    {school.description}
                  </p>

                  {/* Outcome Tag */}
                  <div 
                    className="mb-6 pb-6"
                    style={{
                      borderBottom: '1px solid rgba(62, 74, 107, 0.1)'
                    }}
                  >
                    <div 
                      className="text-xs mb-2"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        background: 'linear-gradient(135deg, #1B4B5A 0%, #6B7C5D 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        letterSpacing: '0.1em',
                        fontWeight: '600',
                        textTransform: 'uppercase'
                      }}
                    >
                      CAREER OUTCOMES
                    </div>
                    <div 
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9rem',
                        color: 'rgba(42, 42, 42, 0.85)',
                        fontWeight: '500'
                      }}
                    >
                      {school.outcome}
                    </div>
                  </div>

                  {/* CTA Button with Glassmorphism */}
                  <motion.button
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 transition-all duration-300"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      letterSpacing: '0.05em',
                      background: 'rgba(255, 255, 255, 0.7)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(62, 74, 107, 0.2)',
                      color: '#2A2A2A',
                      textTransform: 'uppercase'
                    }}
                  >
                    <span>Apply for Admission</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

                {/* Hover Border Effect */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-0 left-0 right-0 h-1 origin-left"
                  style={{
                    background: 'linear-gradient(90deg, #1B4B5A, #3E4A6B, #4A2C42)',
                  }}
                />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}