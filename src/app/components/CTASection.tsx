import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function CTASection() {
  const [formData, setFormData] = useState({
    name: '',
    career: '',
    email: '',
    phone: '',
    goal: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section 
      className="relative py-20 md:py-40 px-6 md:px-12 lg:px-24 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FAFAFA 0%, #F0F7FF 100%)'
      }}
    >
      {/* Subtle Background Texture */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(#0038BC 1px, transparent 1px),
            linear-gradient(90deg, #0038BC 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="relative max-w-4xl mx-auto">
        
        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.5rem, 4vw, 4rem)',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
              color: '#0E2A47',
              fontWeight: '700',
              marginBottom: '24px',
            }}
          >
            Ready to Start Early?
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
              lineHeight: '1.6',
              color: '#2C3A4B',
              fontWeight: '400',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Tell us where you want to go. We'll show you the fastest way there.
          </p>
        </motion.div>

        {/* Conversational Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="space-y-12 mb-16"
        >
          {/* Line 1: Name */}
          <div className="flex items-baseline gap-2 md:gap-4 flex-wrap">
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.125rem, 3vw, 1.75rem)',
                lineHeight: '1.4',
                color: '#2C3A4B',
                fontWeight: '400',
              }}
            >
              Hi, I'm
            </span>
            <input
              type="text"
              placeholder="your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="flex-1 min-w-0 w-full md:min-w-[250px] bg-transparent outline-none transition-all duration-300"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                lineHeight: '1.4',
                color: '#0E2A47',
                fontWeight: '500',
                borderBottom: '2px solid #0038BC40',
                paddingBottom: '8px',
              }}
              onFocus={(e) => {
                e.target.style.borderBottomColor = '#0038BC';
              }}
              onBlur={(e) => {
                e.target.style.borderBottomColor = '#0038BC40';
              }}
            />
          </div>

          {/* Line 2: Career Interest */}
          <div className="flex items-baseline gap-2 md:gap-4 flex-wrap">
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.125rem, 3vw, 1.75rem)',
                lineHeight: '1.4',
                color: '#2C3A4B',
                fontWeight: '400',
              }}
            >
              I want to build a career in
            </span>
            <input
              type="text"
              placeholder="Fashion / Logistics / Aviation / Hospitality"
              value={formData.career}
              onChange={(e) => setFormData({ ...formData, career: e.target.value })}
              className="flex-1 min-w-0 w-full md:min-w-[300px] bg-transparent outline-none transition-all duration-300"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                lineHeight: '1.4',
                color: '#0E2A47',
                fontWeight: '500',
                borderBottom: '2px solid #0038BC40',
                paddingBottom: '8px',
              }}
              onFocus={(e) => {
                e.target.style.borderBottomColor = '#0038BC';
              }}
              onBlur={(e) => {
                e.target.style.borderBottomColor = '#0038BC40';
              }}
            />
          </div>

          {/* Line 3: Email */}
          <div className="flex items-baseline gap-2 md:gap-4 flex-wrap">
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.125rem, 3vw, 1.75rem)',
                lineHeight: '1.4',
                color: '#2C3A4B',
                fontWeight: '400',
              }}
            >
              You can reach me at
            </span>
            <input
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="flex-1 min-w-0 w-full md:min-w-[280px] bg-transparent outline-none transition-all duration-300"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                lineHeight: '1.4',
                color: '#0E2A47',
                fontWeight: '500',
                borderBottom: '2px solid #0038BC40',
                paddingBottom: '8px',
              }}
              onFocus={(e) => {
                e.target.style.borderBottomColor = '#0038BC';
              }}
              onBlur={(e) => {
                e.target.style.borderBottomColor = '#0038BC40';
              }}
            />
          </div>

          {/* Line 4: Phone */}
          <div className="flex items-baseline gap-2 md:gap-4 flex-wrap">
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.125rem, 3vw, 1.75rem)',
                lineHeight: '1.4',
                color: '#2C3A4B',
                fontWeight: '400',
              }}
            >
              Or on
            </span>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="flex-1 min-w-0 w-full md:min-w-[220px] bg-transparent outline-none transition-all duration-300"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                lineHeight: '1.4',
                color: '#0E2A47',
                fontWeight: '500',
                borderBottom: '2px solid #0038BC40',
                paddingBottom: '8px',
              }}
              onFocus={(e) => {
                e.target.style.borderBottomColor = '#0038BC';
              }}
              onBlur={(e) => {
                e.target.style.borderBottomColor = '#0038BC40';
              }}
            />
          </div>

          {/* Line 5: Goal */}
          <div className="flex items-baseline gap-2 md:gap-4 flex-wrap">
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.125rem, 3vw, 1.75rem)',
                lineHeight: '1.4',
                color: '#2C3A4B',
                fontWeight: '400',
              }}
            >
              My goal is to
            </span>
            <input
              type="text"
              placeholder="get hired in 12 months"
              value={formData.goal}
              onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
              className="flex-1 min-w-0 w-full md:min-w-[280px] bg-transparent outline-none transition-all duration-300"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                lineHeight: '1.4',
                color: '#0E2A47',
                fontWeight: '500',
                borderBottom: '2px solid #0038BC40',
                paddingBottom: '8px',
              }}
              onFocus={(e) => {
                e.target.style.borderBottomColor = '#0038BC';
              }}
              onBlur={(e) => {
                e.target.style.borderBottomColor = '#0038BC40';
              }}
            />
          </div>
        </motion.form>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-4 px-8 py-4 md:px-12 md:py-6 rounded-2xl transition-all duration-300"
            style={{
              background: '#0038BC',
              color: '#FFFFFF',
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              fontWeight: '700',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 20px 50px -12px rgba(0, 56, 188, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 24px 60px -12px rgba(0, 56, 188, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 20px 50px -12px rgba(0, 56, 188, 0.4)';
            }}
          >
            Show Me My Path
            <ArrowRight 
              className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-2" 
              strokeWidth={2.5}
            />
          </motion.button>

          {/* Bottom Note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-8"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.9375rem',
              color: '#2C3A4B80',
              fontWeight: '400',
            }}
          >
            We'll get back to you within 24 hours. No spam, just career guidance.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}