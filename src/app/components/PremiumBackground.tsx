interface PremiumBackgroundProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function PremiumBackground({ variant = 'light', className = '' }: PremiumBackgroundProps) {
  const isDark = variant === 'dark';
  
  return (
    <>
      {/* Base Gradient Background */}
      <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-br from-neutral-950 via-black to-neutral-900' : 'bg-gradient-to-br from-white via-neutral-50 to-neutral-100'} ${className}`}></div>
      
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(to right, ${isDark ? 'white' : 'black'} 1px, transparent 1px), linear-gradient(to bottom, ${isDark ? 'white' : 'black'} 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }}></div>

      {/* Gradient Orbs */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/15 rounded-full blur-[140px]"></div>
      </div>

      {/* Geometric Shapes */}
      <div className={`absolute top-20 right-20 w-64 h-64 border ${isDark ? 'border-white/5' : 'border-black/5'} rounded-full`}></div>
      <div className={`absolute bottom-40 left-20 w-48 h-48 border ${isDark ? 'border-white/5' : 'border-black/5'} rotate-45`}></div>
      <div className={`absolute top-1/3 right-1/4 w-32 h-32 border-2 ${isDark ? 'border-white/[0.03]' : 'border-black/[0.03]'} rounded-2xl rotate-12`}></div>
      
      {/* Floating Accent Lines */}
      <div className="absolute top-1/4 left-0 right-0">
        <div className="max-w-[1800px] mx-auto flex justify-between items-center px-12">
          <div className={`w-24 h-px ${isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-black/10 to-transparent'}`}></div>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
        </div>
      </div>
      
      <div className="absolute bottom-1/4 left-0 right-0">
        <div className="max-w-[1800px] mx-auto flex justify-between items-center px-12">
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
          <div className={`w-24 h-px ${isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-black/10 to-transparent'}`}></div>
        </div>
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-0 left-0 w-96 h-96">
        <div className={`absolute top-12 left-12 w-20 h-20 border-t-2 border-l-2 ${isDark ? 'border-white/5' : 'border-black/5'}`}></div>
        <div className="absolute top-16 left-16 w-12 h-12 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full"></div>
      </div>
      
      <div className="absolute bottom-0 right-0 w-96 h-96">
        <div className={`absolute bottom-12 right-12 w-20 h-20 border-b-2 border-r-2 ${isDark ? 'border-white/5' : 'border-black/5'}`}></div>
        <div className="absolute bottom-16 right-16 w-12 h-12 bg-gradient-to-tl from-blue-500/10 to-transparent rounded-full"></div>
      </div>

      {/* Subtle Dot Pattern */}
      <div className="absolute top-32 right-1/3 flex gap-3">
        <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/5' : 'bg-black/5'}`}></div>
        <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/5' : 'bg-black/5'}`}></div>
        <div className="w-2 h-2 rounded-full bg-amber-500/20"></div>
      </div>
      
      <div className="absolute bottom-32 left-1/3 flex gap-3">
        <div className="w-2 h-2 rounded-full bg-blue-500/20"></div>
        <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/5' : 'bg-black/5'}`}></div>
        <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/5' : 'bg-black/5'}`}></div>
      </div>
    </>
  );
}
