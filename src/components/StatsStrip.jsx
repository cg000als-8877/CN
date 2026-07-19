import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

function Counter({ from = 0, to, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && typeof to === 'number') {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * (to - from) + from));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(to);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function StatsStrip() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12 mb-8 border-y border-white/10 bg-dark-surface/30 backdrop-blur-md">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-white/5 md:divide-x">
        
        <div className="flex flex-col items-center justify-center">
          <div className="text-3xl md:text-5xl font-bold text-white mb-2">
            <Counter to={12} suffix="+" />
          </div>
          <div className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-medium">Years Experience</div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="text-3xl md:text-5xl font-bold text-white mb-2">
            <Counter to={20} suffix="+" />
          </div>
          <div className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-medium">Intl Buyers Handled</div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="text-3xl md:text-5xl font-bold text-white mb-2">
            <Counter to={4} />
          </div>
          <div className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-medium">Companies<br/>Full Order-Cycle</div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="text-3xl md:text-5xl font-bold text-white mb-2">
            <Counter to={100} suffix="%" />
          </div>
          <div className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-medium">On-Time Shipment<br/>Track Record</div>
        </div>

      </div>
    </div>
  );
}
