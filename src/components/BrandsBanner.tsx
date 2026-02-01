import { useEffect, useState } from "react";
import beckhoffLogo from "@/assets/brands/beckhoff.svg";
import rockwellLogo from "@/assets/brands/rockwell.png";
import siemensLogo from "@/assets/brands/siemens.svg";
import keyenceLogo from "@/assets/brands/keyence.png";
import omronLogo from "@/assets/brands/omron.png";
import schneiderLogo from "@/assets/brands/schneider.png";
import linmotLogo from "@/assets/brands/linmot-new.png";
import fanucLogo from "@/assets/brands/fanuc-new.png";
import asyrilLogo from "@/assets/brands/asyril.png";
import cognexLogo from "@/assets/brands/cognex.png";

interface Brand {
  name: string;
  logo: string;
  height?: string;
}

const brands: Brand[] = [
  { name: "BECKHOFF", logo: beckhoffLogo },
  { name: "ROCKWELL", logo: rockwellLogo },
  { name: "SIEMENS", logo: siemensLogo },
  { name: "KEYENCE", logo: keyenceLogo },
  { name: "OMRON", logo: omronLogo },
  { name: "SCHNEIDER", logo: schneiderLogo },
  { name: "LINMOT", logo: linmotLogo, height: "h-12 md:h-16" },
  { name: "FANUC", logo: fanucLogo, height: "h-5 md:h-7" },
  { name: "ASYRIL", logo: asyrilLogo, height: "h-10 md:h-12" },
  { name: "COGNEX", logo: cognexLogo, height: "h-4 md:h-5" },
];

const BrandsBanner = () => {
  const [isReady, setIsReady] = useState(false);

  // Delay animation start to ensure proper layout calculation
  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsReady(true);
      });
    });
    return () => cancelAnimationFrame(timer);
  }, []);

  return (
    <section className="bg-industrial-dark py-12 md:py-16 overflow-hidden border-t border-primary/10">
      <div className="container mb-8 md:mb-10">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-primary font-medium">
          Nos références techniques
        </p>
      </div>
      
      <div className="relative overflow-hidden">
        {/* Gradient masks for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-industrial-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-industrial-dark to-transparent z-10 pointer-events-none" />
        
        {/* Marquee container - continuous scroll */}
        <div 
          className={`flex w-max ${isReady ? 'animate-marquee' : ''}`}
          style={{ willChange: 'transform' }}
        >
          {/* First set of logos */}
          {brands.map((brand, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 px-6 md:px-12 flex items-center justify-center group"
            >
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className={`${brand.height || "h-6 md:h-8"} w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300`}
              />
            </div>
          ))}
          {/* Second set of logos (duplicate for seamless loop) */}
          {brands.map((brand, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 px-6 md:px-12 flex items-center justify-center group"
            >
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className={`${brand.height || "h-6 md:h-8"} w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsBanner;
