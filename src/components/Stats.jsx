import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function Counter({ from = 0, to, duration = 1.5, suffix = "" }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      let startTime;
      const animate = (time) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / (duration * 1000), 1);
        
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        
        setCount(Math.floor(from + (to - from) * easeProgress));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(to);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { value: 12, suffix: "+", label: "Years Experience" },
  { value: 20, suffix: "+", label: "International Buyers Handled" },
  { value: 4, suffix: "", label: "Companies — Full Order-Cycle Ownership" },
  { value: 100, suffix: "%", label: "On-Time Shipment Focus" },
];

export default function Stats() {
  return (
    <section className="py-20 bg-brand-surface relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col text-left space-y-3">
              <h3 className="text-4xl md:text-5xl font-heading text-white">
                <Counter to={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-sm text-brand-accent font-medium leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent" />
    </section>
  );
}
