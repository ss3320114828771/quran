"use client";

interface AnimatedBoxProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export default function AnimatedBox({ children, title, className = "" }: AnimatedBoxProps) {
  return (
    <div className={`group relative p-[1px] rounded-2xl overflow-hidden ${className}`}>
      {/* ADVANCED RGB ANIMATED BORDER 
          This absolute div creates the "spinning" glow effect behind the content
      */}
      <div className="absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#10b981_0%,#3b82f6_25%,#ef4444_50%,#eab308_75%,#10b981_100%)] opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

      {/* INNER CONTENT CONTAINER
          Glassmorphism effect with backdrop blur
      */}
      <div className="relative h-full w-full bg-slate-900/90 backdrop-blur-xl rounded-[15px] p-6 md:p-8 flex flex-col justify-center">
        
        {/* Optional Title with Gradient Text */}
        {title && (
          <h3 className="text-xl md:text-2xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:from-emerald-400 group-hover:to-cyan-400 transition-all duration-500">
            {title}
          </h3>
        )}

        {/* Inner Content Slot */}
        <div className="text-gray-400 group-hover:text-gray-200 transition-colors duration-300">
          {children}
        </div>

        {/* Decorative Corner Glow */}
        <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-emerald-500/10 blur-[40px] rounded-full group-hover:bg-emerald-500/20 transition-all" />
      </div>
    </div>
  );
}