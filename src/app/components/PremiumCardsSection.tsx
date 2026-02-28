import { ArrowRight, Award, Users, Briefcase, CheckCircle2, TrendingUp, Building2 } from 'lucide-react';
import { useState } from 'react';
import { PremiumBackground } from './PremiumBackground';

export function PremiumCardsSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cards = [
    {
      number: "01",
      icon: Award,
      title: "Gen AI Embedded Learning",
      subtitle: "Industry-Drafted Curriculum",
      description: "Learn with cutting-edge AI tools integrated into every module. Our curriculum leverages generative AI to personalize your learning path and accelerate skill mastery.",
      image: "https://images.unsplash.com/photo-1761250246894-ee2314939662?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRyYWluaW5nJTIwcHJvZmVzc2lvbmFsJTIwd29ya3Nob3B8ZW58MXx8fHwxNzcxMzEzMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      stats: [
        { icon: Building2, label: "Fortune 500", value: "Partners" },
        { icon: TrendingUp, label: "Market-Ready", value: "Skills" }
      ],
      tags: ["AI-Powered", "Personalized"],
      accent: "from-amber-500 to-orange-600"
    },
    {
      number: "02",
      icon: Users,
      title: "Learn from Industry Masters",
      subtitle: "Working Professionals Teaching",
      description: "Our Curriculum is drafted by Industry veterans who have worked with giants such as EY, Pepsi, Spice Jet to name a few. You learn only the skills companies are hiring for today.",
      image: "https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyeSUyMHByb2Zlc3Npb25hbCUyMG1lbnRvciUyMHRlYWNoaW5nfGVufDF8fHx8MTc3MTMxMzMzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      stats: [
        { icon: CheckCircle2, label: "Active", value: "Industry" },
        { icon: Award, label: "Expert", value: "Faculty" }
      ],
      tags: ["EY", "Pepsi", "SpiceJet"],
      accent: "from-blue-500 to-indigo-600"
    },
    {
      number: "03",
      icon: Briefcase,
      title: "Direct Path to Hired",
      subtitle: "150+ Hiring Partners",
      description: "We don't just give you a certificate. We build your resume and connect you directly with our 150+ hiring partners.",
      image: "https://images.unsplash.com/photo-1758518730384-be3d205838e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMGNhcmVlciUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzcxMzEzMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      stats: [
        { icon: Building2, label: "150+", value: "Partners" },
        { icon: TrendingUp, label: "Direct", value: "Placement" }
      ],
      tags: ["Career Support", "Guaranteed Connections"],
      accent: "from-emerald-500 to-teal-600"
    }
  ];

  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24 bg-white overflow-hidden">
      <PremiumBackground variant="light" />

      <div className="relative max-w-[1800px] mx-auto">
        {/* Section Header */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-black/20"></div>
            <span className="text-black/40 tracking-[0.3em] text-sm uppercase">Excellence Redefined</span>
          </div>
          
          {/* Premium Headline - Clean & Sleek */}
          <h2 
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.75rem, 4vw, 4rem)',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
              color: '#0E2A47',
              fontWeight: '700',
              marginBottom: '32px',
            }}
          >
            From Amateur to<br />
            Authority
          </h2>
          
          <p className="text-2xl md:text-3xl text-black/50 max-w-3xl leading-relaxed">
            Three pillars of institutional excellence.<br />One extraordinary outcome: Your career.
          </p>
        </div>

        {/* Premium Cards Grid - Apple Style */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const isHovered = hoveredCard === index;
            
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative"
              >
                {/* Card Container - Apple Premium Style */}
                <div className="relative h-auto min-h-[480px] lg:h-[750px] rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden bg-white transition-all duration-700 hover:scale-[1.02]"
                  style={{
                    boxShadow: isHovered 
                      ? '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05)'
                      : '0 10px 30px -5px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05)'
                  }}
                >
                  
                  {/* Background Image with Apple-style Treatment */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div 
                      className="w-full h-full transition-all duration-1000 ease-out"
                      style={{
                        transform: isHovered ? 'scale(1.05)' : 'scale(1)'
                      }}
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover"
                        style={{
                          filter: isHovered ? 'brightness(1.15) saturate(1.3)' : 'brightness(1.05) saturate(1.1)'
                        }}
                      />
                    </div>
                    
                    {/* Multi-layered Glass Gradient Overlay - Absorbing Effect */}
                    <div 
                      className="absolute inset-0 transition-opacity duration-700"
                      style={{
                        background: `
                          linear-gradient(
                            135deg,
                            ${card.accent.includes('amber') 
                              ? 'rgba(251, 191, 36, 0.15)' 
                              : card.accent.includes('blue') 
                              ? 'rgba(59, 130, 246, 0.15)' 
                              : 'rgba(16, 185, 129, 0.15)'} 0%,
                            transparent 30%,
                            transparent 70%,
                            rgba(0, 0, 0, 0.3) 100%
                          ),
                          linear-gradient(
                            to bottom,
                            rgba(0, 0, 0, 0.1) 0%,
                            transparent 20%,
                            transparent 50%,
                            rgba(0, 0, 0, 0.8) 85%,
                            rgba(0, 0, 0, 0.95) 100%
                          )
                        `,
                        backdropFilter: 'blur(0.5px)'
                      }}
                    ></div>
                    
                    {/* Enhanced Glass Effect on Hover - Immersive Color Wash */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      style={{
                        background: `
                          radial-gradient(
                            circle at 30% 20%,
                            ${card.accent.includes('amber') 
                              ? 'rgba(251, 191, 36, 0.25)' 
                              : card.accent.includes('blue') 
                              ? 'rgba(59, 130, 246, 0.25)' 
                              : 'rgba(16, 185, 129, 0.25)'} 0%,
                            ${card.accent.includes('amber') 
                              ? 'rgba(234, 88, 12, 0.15)' 
                              : card.accent.includes('blue') 
                              ? 'rgba(79, 70, 229, 0.15)' 
                              : 'rgba(20, 184, 166, 0.15)'} 40%,
                            transparent 70%
                          )
                        `,
                        backdropFilter: 'blur(1px)',
                        mixBlendMode: 'soft-light'
                      }}
                    ></div>

                    {/* Subtle Light Reflection - Top Edge */}
                    <div 
                      className="absolute top-0 left-0 right-0 h-32 opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                      style={{
                        background: `linear-gradient(
                          to bottom,
                          ${card.accent.includes('amber') 
                            ? 'rgba(251, 191, 36, 0.2)' 
                            : card.accent.includes('blue') 
                            ? 'rgba(59, 130, 246, 0.2)' 
                            : 'rgba(16, 185, 129, 0.2)'} 0%,
                          transparent 100%
                        )`
                      }}
                    ></div>
                  </div>

                  {/* Content - Apple Minimalist Layout */}
                  <div className="relative h-full flex flex-col p-6 md:p-10">
                    
                    {/* Top Section - Clean Number Badge */}
                    <div className="mb-auto">
                      <div 
                        className="inline-flex items-center justify-center w-14 h-14 rounded-2xl backdrop-blur-2xl transition-all duration-500"
                        style={{
                          background: isHovered 
                            ? `linear-gradient(135deg, ${card.accent.includes('amber') ? 'rgba(251, 191, 36, 0.9)' : card.accent.includes('blue') ? 'rgba(59, 130, 246, 0.9)' : 'rgba(16, 185, 129, 0.9)'} 0%, ${card.accent.includes('amber') ? 'rgba(234, 88, 12, 0.9)' : card.accent.includes('blue') ? 'rgba(79, 70, 229, 0.9)' : 'rgba(20, 184, 166, 0.9)'} 100%)`
                            : 'rgba(255, 255, 255, 0.15)',
                          border: '1px solid rgba(255, 255, 255, 0.2)'
                        }}
                      >
                        <Icon 
                          className="w-6 h-6 text-white transition-transform duration-500 group-hover:scale-110" 
                          strokeWidth={1.5} 
                        />
                      </div>
                    </div>

                    {/* Bottom Content Section */}
                    <div className="space-y-8">
                      
                      {/* Minimal Tags - Apple Style */}
                      <div className="flex gap-2 flex-wrap">
                        {card.tags.slice(0, 2).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-4 py-2 rounded-full backdrop-blur-xl text-white/90 text-xs tracking-wide transition-all duration-300"
                            style={{
                              background: 'rgba(255, 255, 255, 0.15)',
                              border: '1px solid rgba(255, 255, 255, 0.2)'
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Title Section - Bold Typography */}
                      <div className="space-y-4">
                        <h3
                          className="text-3xl md:text-5xl leading-[1.05] tracking-tight font-semibold"
                          style={{
                            color: '#ffffff',
                            textShadow: '0 2px 20px rgba(0, 0, 0, 0.3), 0 0 40px rgba(255, 255, 255, 0.1)',
                            letterSpacing: '-0.02em'
                          }}
                        >
                          {card.title}
                        </h3>
                        <div 
                          className="inline-block px-4 py-2 rounded-lg backdrop-blur-xl transition-all duration-500"
                          style={{
                            background: `linear-gradient(135deg, 
                              ${card.accent.includes('amber') 
                                ? 'rgba(251, 191, 36, 0.25)' 
                                : card.accent.includes('blue') 
                                ? 'rgba(59, 130, 246, 0.25)' 
                                : 'rgba(16, 185, 129, 0.25)'} 0%, 
                              rgba(255, 255, 255, 0.1) 100%)`,
                            border: `1px solid ${card.accent.includes('amber') 
                              ? 'rgba(251, 191, 36, 0.4)' 
                              : card.accent.includes('blue') 
                              ? 'rgba(59, 130, 246, 0.4)' 
                              : 'rgba(16, 185, 129, 0.4)'}`
                          }}
                        >
                          <p 
                            className="text-sm tracking-[0.15em] uppercase font-medium"
                            style={{
                              color: '#ffffff',
                              textShadow: `0 0 20px ${card.accent.includes('amber') 
                                ? 'rgba(251, 191, 36, 0.5)' 
                                : card.accent.includes('blue') 
                                ? 'rgba(59, 130, 246, 0.5)' 
                                : 'rgba(16, 185, 129, 0.5)'}`
                            }}
                          >
                            {card.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Description - Clean & Readable */}
                      <p className="text-white/90 text-lg leading-relaxed max-w-md font-light">
                        {card.description}
                      </p>

                      {/* Apple-Style CTA Button */}
                      <button 
                        className="group/btn relative overflow-hidden rounded-full transition-all duration-500"
                        style={{
                          background: isHovered 
                            ? 'rgba(255, 255, 255, 1)'
                            : 'rgba(255, 255, 255, 0.2)',
                          backdropFilter: 'blur(20px)',
                          border: '1px solid rgba(255, 255, 255, 0.3)'
                        }}
                      >
                        <div className="px-6 py-3 md:px-8 md:py-4 flex items-center justify-between gap-4">
                          <span 
                            className="text-base tracking-wide transition-colors duration-500"
                            style={{
                              color: isHovered ? '#000' : '#fff'
                            }}
                          >
                            Learn More
                          </span>
                          <ArrowRight 
                            className="w-5 h-5 transition-all duration-500 group-hover/btn:translate-x-1" 
                            style={{
                              color: isHovered ? '#000' : '#fff'
                            }}
                            strokeWidth={2} 
                          />
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Subtle Corner Accent - Only on Hover */}
                  <div 
                    className="absolute top-0 right-0 w-1 h-20 opacity-0 group-hover:opacity-100 transition-all duration-700"
                    style={{
                      background: `linear-gradient(to bottom, ${card.accent.includes('amber') ? 'rgb(251, 191, 36)' : card.accent.includes('blue') ? 'rgb(59, 130, 246)' : 'rgb(16, 185, 129)'}, transparent)`
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Signature Line */}
        <div className="mt-24 flex items-center justify-center gap-4">
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-black/20 to-transparent"></div>
          <span className="text-black/30 text-sm tracking-[0.2em] uppercase">The Gold Standard</span>
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-black/20 to-transparent"></div>
        </div>

        {/* USP Manifesto Section - Editorial Luxury */}
        <div className="mt-40 relative">
          {/* Sophisticated Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 relative">
            
            {/* USP 1 - Industry First Curriculum */}
            <div className="group relative overflow-hidden border-r border-black/5 hover:border-black/20 transition-all duration-700">
              <div className="py-8 px-6 md:p-16 relative">
                {/* Massive Roman Numeral Watermark */}
                <div 
                  className="absolute top-0 left-0 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-700 pointer-events-none"
                  style={{
                    fontSize: 'clamp(160px, 20vw, 280px)',
                    fontWeight: '300',
                    lineHeight: '1',
                    color: '#000',
                    fontFamily: 'Georgia, serif',
                    letterSpacing: '-0.05em'
                  }}
                >
                  I
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-8">
                  {/* Number Tag */}
                  <div className="inline-flex items-center gap-3">
                    <div className="w-12 h-px bg-black/20"></div>
                    <span className="text-black/40 text-xs tracking-[0.3em] uppercase font-medium">01</span>
                  </div>

                  {/* Main USP Text - Massive Typography */}
                  <h3 
                    className="text-3xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tight font-semibold text-black group-hover:tracking-tighter transition-all duration-500"
                    style={{
                      letterSpacing: '-0.02em'
                    }}
                  >
                    Industry<br />First<br />Curriculum
                  </h3>

                  {/* Supporting Element - Accent Bar */}
                  <div className="flex items-center gap-4 pt-4">
                    <div 
                      className="h-1 w-16 rounded-full group-hover:w-24 transition-all duration-500"
                      style={{
                        background: 'linear-gradient(90deg, #f59e0b 0%, #ea580c 100%)'
                      }}
                    ></div>
                  </div>

                  {/* Descriptor */}
                  <p className="text-black/50 text-base leading-relaxed max-w-xs">
                    Designed by veterans from Fortune 500 companies who know exactly what employers demand.
                  </p>

                  {/* Luxury Detail - Small Caps Label */}
                  <div className="pt-8">
                    <span 
                      className="text-xs tracking-[0.2em] uppercase text-black/30 font-medium border-t border-black/10 pt-4 inline-block"
                    >
                      Curriculum Excellence
                    </span>
                  </div>
                </div>

                {/* Hover Effect - Subtle Gradient Background */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at top left, rgba(245, 158, 11, 0.03) 0%, transparent 70%)'
                  }}
                ></div>
              </div>
            </div>

            {/* USP 2 - Accelerated Learning */}
            <div className="group relative overflow-hidden border-r border-black/5 hover:border-black/20 transition-all duration-700">
              <div className="py-8 px-6 md:p-16 relative">
                {/* Massive Roman Numeral Watermark */}
                <div 
                  className="absolute top-0 left-0 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-700 pointer-events-none"
                  style={{
                    fontSize: 'clamp(160px, 20vw, 280px)',
                    fontWeight: '300',
                    lineHeight: '1',
                    color: '#000',
                    fontFamily: 'Georgia, serif',
                    letterSpacing: '-0.05em'
                  }}
                >
                  II
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-8">
                  {/* Number Tag */}
                  <div className="inline-flex items-center gap-3">
                    <div className="w-12 h-px bg-black/20"></div>
                    <span className="text-black/40 text-xs tracking-[0.3em] uppercase font-medium">02</span>
                  </div>

                  {/* Main USP Text - Massive Typography */}
                  <h3 
                    className="text-3xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tight font-semibold text-black group-hover:tracking-tighter transition-all duration-500"
                    style={{
                      letterSpacing: '-0.02em'
                    }}
                  >
                    Accelerated<br />Learning
                  </h3>

                  {/* Supporting Element - Accent Bar */}
                  <div className="flex items-center gap-4 pt-4">
                    <div 
                      className="h-1 w-16 rounded-full group-hover:w-24 transition-all duration-500"
                      style={{
                        background: 'linear-gradient(90deg, #3b82f6 0%, #4f46e5 100%)'
                      }}
                    ></div>
                  </div>

                  {/* Descriptor */}
                  <p className="text-black/50 text-base leading-relaxed max-w-xs">
                    Intensive methodology that transforms beginners into industry-ready professionals in record time.
                  </p>

                  {/* Luxury Detail - Small Caps Label */}
                  <div className="pt-8">
                    <span 
                      className="text-xs tracking-[0.2em] uppercase text-black/30 font-medium border-t border-black/10 pt-4 inline-block"
                    >
                      Rapid Transformation
                    </span>
                  </div>
                </div>

                {/* Hover Effect - Subtle Gradient Background */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.03) 0%, transparent 70%)'
                  }}
                ></div>
              </div>
            </div>

            {/* USP 3 - Professional Certification */}
            <div className="group relative overflow-hidden">
              <div className="py-8 px-6 md:p-16 relative">
                {/* Massive Roman Numeral Watermark */}
                <div 
                  className="absolute top-0 left-0 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-700 pointer-events-none"
                  style={{
                    fontSize: 'clamp(160px, 20vw, 280px)',
                    fontWeight: '300',
                    lineHeight: '1',
                    color: '#000',
                    fontFamily: 'Georgia, serif',
                    letterSpacing: '-0.05em'
                  }}
                >
                  III
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-8">
                  {/* Number Tag */}
                  <div className="inline-flex items-center gap-3">
                    <div className="w-12 h-px bg-black/20"></div>
                    <span className="text-black/40 text-xs tracking-[0.3em] uppercase font-medium">03</span>
                  </div>

                  {/* Main USP Text - Massive Typography */}
                  <h3 
                    className="text-3xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tight font-semibold text-black group-hover:tracking-tighter transition-all duration-500"
                    style={{
                      letterSpacing: '-0.02em'
                    }}
                  >
                    Professional<br />Certification
                  </h3>

                  {/* Supporting Element - Accent Bar */}
                  <div className="flex items-center gap-4 pt-4">
                    <div 
                      className="h-1 w-16 rounded-full group-hover:w-24 transition-all duration-500"
                      style={{
                        background: 'linear-gradient(90deg, #10b981 0%, #14b8a6 100%)'
                      }}
                    ></div>
                  </div>

                  {/* Descriptor */}
                  <p className="text-black/50 text-base leading-relaxed max-w-xs">
                    Credentials recognized across industries that open doors to elite career opportunities.
                  </p>

                  {/* Luxury Detail - Small Caps Label */}
                  <div className="pt-8">
                    <span 
                      className="text-xs tracking-[0.2em] uppercase text-black/30 font-medium border-t border-black/10 pt-4 inline-block"
                    >
                      Institutional Recognition
                    </span>
                  </div>
                </div>

                {/* Hover Effect - Subtle Gradient Background */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at top left, rgba(16, 185, 129, 0.03) 0%, transparent 70%)'
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Detail */}
          <div className="mt-20 relative">
            {/* Central Statement */}
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-8">
                <div className="h-px w-24 bg-gradient-to-r from-transparent to-black/20"></div>
                <span className="text-black/20 text-xs tracking-[0.4em] uppercase font-medium">
                  Your Competitive Edge
                </span>
                <div className="h-px w-24 bg-gradient-to-l from-transparent to-black/20"></div>
              </div>
              
              {/* Large Statement Typography */}
              <p 
                className="text-3xl lg:text-4xl text-black/40 max-w-4xl mx-auto leading-[1.4] tracking-tight font-light"
                style={{
                  letterSpacing: '-0.015em'
                }}
              >
                Where traditional education takes years,<br />
                <span className="text-black/60 font-normal">we deliver mastery in months.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}