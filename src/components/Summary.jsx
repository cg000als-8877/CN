import { motion } from 'framer-motion';

export default function Summary() {
  return (
    <section id="about" className="py-32 bg-brand-navy">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Text Content - 60% */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:w-[60%]"
          >
            <h2 className="text-[40px] font-heading text-white mb-8">Professional Summary</h2>
            <div className="w-16 h-1 bg-brand-accent mb-10" />
            <p className="text-[18px] text-gray-300 font-light leading-loose">
              Senior Merchandising Professional with 12+ years of experience across the Knit & Woven garments industry — specializing in buyer sourcing, costing, order execution, T&A management, product development, and production follow-up. Trusted by leading international buyers to deliver on-time shipments while protecting profit margin.
            </p>
          </motion.div>

          {/* Abstract SVG Shape - 40% */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-[40%] flex justify-center"
          >
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-sm drop-shadow-2xl opacity-80">
              <path fill="#5FBFB3" d="M42.7,-73.4C55.9,-67.5,67.6,-57.4,76.5,-45.3C85.4,-33.2,91.5,-19.1,91.3,-5.1C91.1,8.9,84.7,22.8,76.7,35.7C68.7,48.6,59.1,60.5,47.1,69.5C35.1,78.5,20.6,84.6,5.3,81.5C-10.1,78.5,-24.8,66.4,-38.3,56.6C-51.8,46.8,-64,39.3,-72.6,28.7C-81.2,18.1,-86.2,4.4,-84.9,-8.8C-83.6,-22,-76,-34.7,-66.1,-44.6C-56.2,-54.5,-44,-61.6,-31.6,-68.2C-19.2,-74.8,-6.6,-80.9,7,-85.1C20.6,-89.3,38.1,-91.6,42.7,-73.4Z" transform="translate(100 100) scale(1.1)" />
              <path fill="#C9A24B" d="M37.6,-66.2C50.2,-59.8,62.8,-52.1,72.7,-41.3C82.6,-30.5,89.8,-16.5,88.4,-2.8C86.9,10.9,76.7,24.3,66.5,36.5C56.3,48.7,46.1,59.7,33.5,66.8C20.9,73.9,5.8,77,-9,75.4C-23.8,73.8,-38.3,67.5,-49.6,57.6C-60.9,47.7,-68.9,34.2,-74.3,19.7C-79.7,5.2,-82.5,-10.3,-78,-24.2C-73.5,-38.1,-61.7,-50.4,-48.1,-57.4C-34.5,-64.4,-19.1,-66.1,-3.5,-60.5C12.1,-54.9,25,-52.6,37.6,-66.2Z" transform="translate(100 100) scale(0.9)" />
            </svg>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
