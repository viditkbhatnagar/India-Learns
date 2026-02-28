import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface IndustryCard {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  modules: string[];
  roles: string[];
  salary: string;
  isDominant?: boolean;
  backgroundColor?: string;
  textColor?: string;
}

const industries: IndustryCard[] = [
  {
    id: 'fashion',
    category: 'LUXURY & RETAIL TRACK',
    title: 'Fashion & Luxury Retail',
    description: 'Where creative vision meets commercial excellence in India\'s fastest-growing luxury market.',
    image: 'https://images.unsplash.com/photo-1760022638435-aad7c1e684b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZGVzaWduZXIlMjBzdHVkaW8lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzcxNzk2MjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    duration: '9 Months • Completely Online',
    modules: [
      'Luxury Brand Management',
      'Retail Operations & Analytics',
      'Visual Merchandising & Display',
      'Fashion Business Strategy'
    ],
    roles: [
      'Luxury Retail Manager',
      'Visual Merchandising Specialist',
      'Fashion Buyer & Planner',
      'Brand Strategy Associate'
    ],
    salary: '₹4.2L – ₹8.5L per annum',
    isDominant: true,
    backgroundColor: '#0038BC',
    textColor: '#FFFFFF'
  },
  {
    id: 'aviation',
    category: 'GLOBAL CAREERS',
    title: 'Aviation & Global Travel',
    description: 'Master the art of excellence at altitude. Train for careers that transcend borders.',
    image: 'https://images.unsplash.com/photo-1764547168047-47111f65814e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    duration: '9 Months • Completely Online',
    modules: [
      'Aviation Safety & Compliance',
      'Customer Service Excellence',
      'Airport Ground Operations',
      'Global Travel Management'
    ],
    roles: [
      'International Cabin Crew',
      'Airport Operations Manager',
      'VIP Ground Services Specialist',
      'Aviation Industry Consultant'
    ],
    salary: '₹5.5L – ₹12L per annum',
    backgroundColor: '#FFFFFF',
    textColor: '#0E2A47'
  },
  {
    id: 'logistics',
    category: 'HIGH DEMAND',
    title: 'Logistics & Supply Chain',
    description: 'The invisible architecture powering global commerce. Build systems that move the world.',
    image: 'https://images.unsplash.com/photo-1768796373708-e1b62a0f2900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    duration: '9 Months • Completely Online',
    modules: [
      'Supply Chain Fundamentals',
      'Inventory & Warehouse Management',
      'Transportation & Distribution',
      'Logistics Technology & Analytics'
    ],
    roles: [
      'Supply Chain Analyst',
      'Operations Coordinator',
      'Warehouse Operations Manager',
      'Logistics Strategy Specialist'
    ],
    salary: '₹4.8L – ₹9.5L per annum',
    backgroundColor: '#FFFFFF',
    textColor: '#0E2A47'
  },
  {
    id: 'hospitality',
    category: 'GUEST EXPERIENCE',
    title: 'Hospitality & Guest Experience',
    description: 'Craft unforgettable moments. Design experiences that elevate human connection.',
    image: 'https://images.unsplash.com/photo-1759038085950-1234ca8f5fed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGhvc3BpdGFsaXR5JTIwcmVjZXB0aW9uJTIwc2VydmljZXxlbnwxfHx8fDE3NzE4MzA0MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    duration: '9 Months • Completely Online',
    modules: [
      'Hotel Operations Management',
      'Guest Experience Design',
      'Food & Beverage Management',
      'Hospitality Marketing & Sales'
    ],
    roles: [
      'Hotel Operations Manager',
      'Guest Relations Manager',
      'Front Office Supervisor',
      'Event & Conference Coordinator'
    ],
    salary: '₹4.5L – ₹10L per annum',
    backgroundColor: '#FFFFFF',
    textColor: '#0E2A47'
  }
];

export function CareerEngine() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleCardClick = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 380;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      className="relative py-16 md:py-36 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FAFBFC 0%, #F5F7FA 100%)'
      }}
    >
      {/* Subtle Gradient Orbs - Premium Background */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] md:w-[800px] md:h-[800px] opacity-30 pointer-events-none">
        <div 
          className="absolute top-0 right-0 w-full h-full rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(107, 93, 211, 0.15) 0%, transparent 70%)'
          }}
        />
      </div>

      {/* Content Container - Asymmetric Layout */}
      <div className="relative">
        
        {/* Header Section - Left Aligned, Fixed Width */}
        <div className="px-6 md:px-12 lg:pl-24 lg:pr-12 mb-20">
          <div className="max-w-[1900px] mx-auto">
            <div className="flex items-end justify-between">
              
              {/* Left: Title and Subheading */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="max-w-xl"
              >
                {/* Eyebrow */}
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8125rem',
                    fontWeight: '600',
                    color: '#0038BC',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginBottom: '20px'
                  }}
                >
                  Direct-to-Industry Programs
                </div>

                <h2
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: 'clamp(1.75rem, 4vw, 4rem)',
                    lineHeight: '1.2',
                    letterSpacing: '-0.03em',
                    color: '#0E2A47',
                    fontWeight: '700',
                    marginBottom: '24px'
                  }}
                >
                  Choose Your Industry.
                </h2>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.125rem',
                    lineHeight: '1.6',
                    color: '#6B7280',
                    fontWeight: '400',
                    maxWidth: '520px'
                  }}
                >
                  Four meticulously designed diploma tracks. Each one a direct pathway to meaningful careers in modern India's fastest-growing sectors.
                </p>
              </motion.div>

              {/* Right: Navigation Buttons */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="hidden lg:flex items-center gap-3"
              >
                <motion.button
                  whileHover={{ scale: 1.08, backgroundColor: '#FFFFFF' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scroll('left')}
                  className="flex items-center justify-center w-14 h-14 rounded-full transition-all duration-400"
                  style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(14, 42, 71, 0.08)',
                    color: '#0E2A47',
                    cursor: 'pointer',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)'
                  }}
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.08, boxShadow: '0 8px 24px rgba(0, 56, 188, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scroll('right')}
                  className="flex items-center justify-center w-14 h-14 rounded-full transition-all duration-400"
                  style={{
                    background: 'linear-gradient(135deg, #0038BC 0%, #0052E0 100%)',
                    border: 'none',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    boxShadow: '0 8px 20px rgba(0, 56, 188, 0.3)'
                  }}
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Cards Section - Pushed Right, Overflows */}
        <div className="px-6 md:px-12">
          <div className="max-w-[1600px] mx-auto">
            <div 
              ref={scrollRef}
              className="flex gap-8 overflow-x-auto pb-16 scrollbar-hide justify-center"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
            >
              {industries.map((industry, index) => {
                const isExpanded = expandedCard === industry.id;
                const isHovered = hoveredCard === industry.id;
                
                // Varied card widths for premium asymmetry — responsive with min()
                const cardWidth = industry.isDominant
                  ? 'min(88vw, 380px)'
                  : index % 2 === 0
                    ? 'min(85vw, 340px)'
                    : 'min(85vw, 360px)';

                return (
                  <motion.div
                    key={industry.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1.1,
                      delay: index * 0.15,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    viewport={{ once: true }}
                    className="flex-shrink-0"
                    style={{
                      width: cardWidth
                    }}
                  >
                    {/* Ambient Background Glow Per Card */}
                    <div 
                      className="absolute -inset-8 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
                      style={{
                        background: industry.isDominant 
                          ? 'radial-gradient(circle, rgba(107, 93, 211, 0.15) 0%, transparent 70%)'
                          : 'radial-gradient(circle, rgba(14, 42, 71, 0.08) 0%, transparent 70%)',
                        zIndex: 0
                      }}
                    />

                    {/* Card Container */}
                    <motion.div
                      layout
                      onClick={() => handleCardClick(industry.id)}
                      onMouseEnter={() => setHoveredCard(industry.id)}
                      onMouseLeave={() => setHoveredCard(null)}
                      className="relative cursor-pointer group"
                      style={{
                        background: industry.isDominant 
                          ? 'linear-gradient(165deg, #0052E0 0%, #0038BC 50%, #002A8F 100%)'
                          : 'linear-gradient(to bottom, #FFFFFF 0%, #FEFEFE 100%)',
                        borderRadius: '32px',
                        padding: 'clamp(24px, 4vw, 48px)',
                        boxShadow: industry.isDominant
                          ? isHovered
                            ? '0 32px 80px -12px rgba(0, 56, 188, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.15), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)'
                            : '0 16px 64px -12px rgba(0, 56, 188, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.15)'
                          : isHovered
                            ? '0 24px 72px -12px rgba(14, 42, 71, 0.15), 0 0 0 1px rgba(14, 42, 71, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.8)'
                            : '0 12px 48px -12px rgba(14, 42, 71, 0.08), 0 0 0 1px rgba(14, 42, 71, 0.05), inset 0 1px 0 0 rgba(255, 255, 255, 0.6)',
                        transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                        minHeight: isExpanded ? 'auto' : 'clamp(400px, 60vw, 600px)',
                        display: 'flex',
                        flexDirection: 'column',
                        border: 'none',
                        position: 'relative',
                        zIndex: 1,
                        overflow: 'visible'
                      }}
                      whileHover={{ y: -16, scale: 1.02 }}
                    >
                      {/* Inner Edge Glow - Top highlight */}
                      <div 
                        className="absolute top-0 left-0 right-0 h-px"
                        style={{
                          background: industry.isDominant
                            ? 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%)'
                            : 'linear-gradient(90deg, transparent 0%, rgba(107, 93, 211, 0.2) 50%, transparent 100%)',
                          opacity: isHovered ? 1 : 0.5,
                          transition: 'opacity 0.6s ease',
                          borderRadius: '32px 32px 0 0'
                        }}
                      />

                      {/* Header: Date and Arrow */}
                      <div className="flex items-center justify-between mb-10">
                        <div
                          className="px-5 py-3 rounded-full relative overflow-hidden"
                          style={{
                            background: industry.isDominant 
                              ? 'rgba(255, 255, 255, 0.12)' 
                              : 'rgba(107, 93, 211, 0.04)',
                            border: industry.isDominant 
                              ? '1px solid rgba(255, 255, 255, 0.25)' 
                              : '1px solid rgba(107, 93, 211, 0.15)',
                            backdropFilter: 'blur(20px)',
                            boxShadow: industry.isDominant
                              ? 'inset 0 1px 0 0 rgba(255, 255, 255, 0.2)'
                              : 'inset 0 1px 0 0 rgba(255, 255, 255, 0.5)'
                          }}
                        >
                          {/* Inner shimmer effect */}
                          <div 
                            className="absolute inset-0"
                            style={{
                              background: 'linear-gradient(135deg, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
                              opacity: isHovered ? 0.5 : 0,
                              transition: 'opacity 0.6s ease'
                            }}
                          />
                          <span
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.8125rem',
                              fontWeight: '600',
                              color: industry.isDominant ? 'rgba(255, 255, 255, 0.95)' : '#6B5DD3',
                              letterSpacing: '0.03em',
                              position: 'relative',
                              zIndex: 1
                            }}
                          >
                            {industry.category}
                          </span>
                        </div>

                        <motion.div
                          className="flex items-center justify-center w-12 h-12 rounded-full cursor-pointer relative overflow-hidden"
                          style={{
                            background: industry.isDominant 
                              ? 'rgba(255, 255, 255, 0.12)' 
                              : 'rgba(14, 42, 71, 0.03)',
                            border: industry.isDominant 
                              ? '1px solid rgba(255, 255, 255, 0.25)' 
                              : '1px solid rgba(14, 42, 71, 0.08)',
                            backdropFilter: 'blur(20px)',
                            boxShadow: industry.isDominant
                              ? 'inset 0 1px 0 0 rgba(255, 255, 255, 0.2)'
                              : 'inset 0 1px 0 0 rgba(255, 255, 255, 0.5)',
                            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                          }}
                          whileHover={{ 
                            scale: 1.2,
                            rotate: -45,
                            background: industry.isDominant 
                              ? 'rgba(255, 255, 255, 0.25)' 
                              : 'rgba(107, 93, 211, 0.12)'
                          }}
                        >
                          {/* Radial glow on hover */}
                          <motion.div
                            className="absolute inset-0 rounded-full"
                            style={{
                              background: industry.isDominant
                                ? 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)'
                                : 'radial-gradient(circle, rgba(107, 93, 211, 0.2) 0%, transparent 70%)',
                              opacity: isHovered ? 1 : 0,
                              transition: 'opacity 0.5s ease'
                            }}
                          />
                          <ArrowRight 
                            className="w-4 h-4 relative z-10" 
                            style={{ 
                              color: industry.isDominant ? '#FFFFFF' : '#0E2A47',
                              transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                            }} 
                            strokeWidth={2.5} 
                          />
                        </motion.div>
                      </div>

                      {/* Title */}
                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '2rem',
                          lineHeight: '1.15',
                          fontWeight: '700',
                          color: industry.textColor,
                          marginBottom: '20px',
                          letterSpacing: '-0.03em',
                          textShadow: industry.isDominant ? '0 2px 20px rgba(0, 0, 0, 0.1)' : 'none'
                        }}
                      >
                        {industry.title}
                      </h3>

                      {/* Description */}
                      <p
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.9375rem',
                          lineHeight: '1.65',
                          color: industry.isDominant ? 'rgba(255, 255, 255, 0.88)' : '#6B7280',
                          fontWeight: '400',
                          marginBottom: '40px',
                          maxWidth: '90%'
                        }}
                      >
                        {industry.description}
                      </p>

                      {/* Image with Premium Framing */}
                      <div 
                        className="relative mt-auto overflow-hidden"
                        style={{
                          borderRadius: '24px',
                          aspectRatio: '4/3',
                          padding: '6px',
                          background: industry.isDominant
                            ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.05) 100%)'
                            : 'linear-gradient(135deg, rgba(107, 93, 211, 0.06) 0%, rgba(14, 42, 71, 0.03) 100%)',
                          boxShadow: industry.isDominant
                            ? 'inset 0 1px 0 0 rgba(255, 255, 255, 0.3), inset 0 -1px 0 0 rgba(0, 0, 0, 0.1)'
                            : 'inset 0 1px 0 0 rgba(255, 255, 255, 0.8), inset 0 -1px 0 0 rgba(14, 42, 71, 0.05)'
                        }}
                      >
                        <div 
                          className="relative w-full h-full overflow-hidden"
                          style={{
                            borderRadius: '20px'
                          }}
                        >
                          <motion.img
                            src={industry.image}
                            alt={industry.title}
                            className="w-full h-full object-cover"
                            style={{
                              transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
                              filter: isHovered ? 'saturate(1.15) brightness(1.05)' : 'saturate(1)'
                            }}
                            animate={{
                              scale: isHovered ? 1.1 : 1
                            }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          />
                          
                          {/* Multi-layer gradient overlays */}
                          <div 
                            className="absolute inset-0"
                            style={{
                              background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.01) 0%, transparent 40%, transparent 60%, rgba(0, 0, 0, 0.03) 100%)',
                              mixBlendMode: 'multiply'
                            }}
                          />
                          
                          {/* Subtle vignette */}
                          <div 
                            className="absolute inset-0"
                            style={{
                              background: 'radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.02) 100%)',
                              opacity: isHovered ? 0 : 1,
                              transition: 'opacity 0.8s ease'
                            }}
                          />

                          {/* Edge highlight on hover */}
                          <motion.div
                            className="absolute inset-0"
                            style={{
                              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 50%)',
                              opacity: isHovered ? 1 : 0,
                              transition: 'opacity 0.8s ease',
                              mixBlendMode: 'overlay'
                            }}
                          />
                        </div>
                      </div>

                      {/* Expanded Content */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="pt-12"
                            style={{
                              borderTop: industry.isDominant 
                                ? '1px solid rgba(255, 255, 255, 0.2)' 
                                : '1px solid rgba(14, 42, 71, 0.08)',
                              marginTop: '48px'
                            }}
                          >
                            <div className="space-y-12">
                              
                              {/* Duration */}
                              <div>
                                <div
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.6875rem',
                                    fontWeight: '700',
                                    color: industry.isDominant ? 'rgba(255, 255, 255, 0.65)' : '#9CA3AF',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.15em',
                                    marginBottom: '12px'
                                  }}
                                >
                                  Duration
                                </div>
                                <div
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    color: industry.textColor,
                                    lineHeight: '1.5'
                                  }}
                                >
                                  {industry.duration}
                                </div>
                              </div>

                              {/* Divider */}
                              <div style={{ 
                                height: '1px', 
                                background: industry.isDominant 
                                  ? 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.15) 50%, transparent 100%)' 
                                  : 'linear-gradient(90deg, transparent 0%, rgba(14, 42, 71, 0.1) 50%, transparent 100%)' 
                              }} />

                              {/* Core Modules */}
                              <div>
                                <div
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.6875rem',
                                    fontWeight: '700',
                                    color: industry.isDominant ? 'rgba(255, 255, 255, 0.65)' : '#9CA3AF',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.15em',
                                    marginBottom: '20px'
                                  }}
                                >
                                  Core Modules
                                </div>
                                <div className="space-y-4">
                                  {industry.modules.map((module, idx) => (
                                    <div
                                      key={idx}
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '0.9375rem',
                                        lineHeight: '1.6',
                                        color: industry.isDominant ? 'rgba(255, 255, 255, 0.88)' : '#4B5563',
                                        fontWeight: '400',
                                        paddingLeft: '20px',
                                        borderLeft: industry.isDominant
                                          ? '2px solid rgba(255, 255, 255, 0.2)'
                                          : '2px solid rgba(107, 93, 211, 0.15)'
                                      }}
                                    >
                                      {module}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Divider */}
                              <div style={{ 
                                height: '1px', 
                                background: industry.isDominant 
                                  ? 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.15) 50%, transparent 100%)' 
                                  : 'linear-gradient(90deg, transparent 0%, rgba(14, 42, 71, 0.1) 50%, transparent 100%)' 
                              }} />

                              {/* Career Roles */}
                              <div>
                                <div
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.6875rem',
                                    fontWeight: '700',
                                    color: industry.isDominant ? 'rgba(255, 255, 255, 0.65)' : '#9CA3AF',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.15em',
                                    marginBottom: '20px'
                                  }}
                                >
                                  Career Roles
                                </div>
                                <div className="space-y-3">
                                  {industry.roles.map((role, idx) => (
                                    <div
                                      key={idx}
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '0.875rem',
                                        lineHeight: '1.6',
                                        color: industry.isDominant ? 'rgba(255, 255, 255, 0.85)' : '#4B5563',
                                        fontWeight: '400'
                                      }}
                                    >
                                      {role}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Divider */}
                              <div style={{ 
                                height: '1px', 
                                background: industry.isDominant 
                                  ? 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.15) 50%, transparent 100%)' 
                                  : 'linear-gradient(90deg, transparent 0%, rgba(14, 42, 71, 0.1) 50%, transparent 100%)' 
                              }} />

                              {/* Salary Pathway */}
                              <div>
                                <div
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.6875rem',
                                    fontWeight: '700',
                                    color: industry.isDominant ? 'rgba(255, 255, 255, 0.65)' : '#9CA3AF',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.15em',
                                    marginBottom: '12px'
                                  }}
                                >
                                  Salary Pathway
                                </div>
                                <div
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '1.5rem',
                                    fontWeight: '700',
                                    color: industry.textColor,
                                    letterSpacing: '-0.02em'
                                  }}
                                >
                                  {industry.salary}
                                </div>
                              </div>

                              {/* CTA Button */}
                              <motion.button
                                whileHover={{ 
                                  y: -4, 
                                  scale: 1.02,
                                  boxShadow: industry.isDominant
                                    ? '0 12px 32px rgba(0, 0, 0, 0.15)'
                                    : '0 12px 32px rgba(14, 42, 71, 0.25)'
                                }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full mt-8 px-8 py-5 rounded-2xl transition-all duration-500 relative overflow-hidden"
                                style={{
                                  background: industry.isDominant 
                                    ? 'linear-gradient(to bottom, #FFFFFF 0%, #F8F8F8 100%)' 
                                    : 'linear-gradient(135deg, #0E2A47 0%, #1a3a5a 100%)',
                                  color: industry.isDominant ? '#6B5DD3' : '#FFFFFF',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '0.9375rem',
                                  fontWeight: '600',
                                  border: industry.isDominant ? 'none' : 'none',
                                  cursor: 'pointer',
                                  letterSpacing: '0.02em',
                                  boxShadow: industry.isDominant
                                    ? '0 4px 20px rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.8)'
                                    : '0 4px 20px rgba(14, 42, 71, 0.25), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)'
                                }}
                              >
                                {/* Button inner glow on hover */}
                                <motion.div
                                  className="absolute inset-0"
                                  style={{
                                    background: industry.isDominant
                                      ? 'linear-gradient(135deg, rgba(107, 93, 211, 0.1) 0%, transparent 50%)'
                                      : 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                                    opacity: 0
                                  }}
                                  whileHover={{ opacity: 1 }}
                                  transition={{ duration: 0.4 }}
                                />
                                <span className="relative z-10">Explore Program</span>
                              </motion.button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}