import { ArrowRight, Bot, Wrench, Calendar, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-robot.jpg";
import AnimatedStat from "@/components/AnimatedStat";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Robot industriel automatisé"
          className="w-full h-full object-cover"
          style={{
            filter: "brightness(1.1) saturate(1.2)",
          }}
        />
        {/* Green glow overlay for luminous effect */}
        <div 
          className="absolute inset-0 mix-blend-screen opacity-30 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 60% 50%, hsl(145 63% 42% / 0.6) 0%, transparent 50%)",
          }}
        />
        <div 
          className="absolute inset-0 mix-blend-soft-light opacity-40 pointer-events-none animate-pulse-glow"
          style={{
            background: "radial-gradient(ellipse at 55% 45%, hsl(145 80% 50% / 0.5) 0%, transparent 40%)",
          }}
        />
        <div className="absolute inset-0 bg-hero-gradient opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark/50 to-transparent" />
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(145 63% 42% / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(145 63% 42% / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-sm font-medium mb-8 animate-fade-in">
            <Bot size={16} className="text-primary" />
            <span>Solutions d'automatisme industriel</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6 animate-slide-up">
            Construisons ensemble 
            <br />
            vos solutions en
            <br />
            <span className="text-gradient">automatisme</span>{" "}
            et{" "}
            <span className="text-gradient">robotique</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Amakina conçoit et intègre des solutions d’automatisme adaptées à vos besoins. De l’étude à la mise en service, nous vous accompagnons dans la réussite de vos projets.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Button 
              variant="hero" 
              size="xl"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Découvrir nos services
              <ArrowRight size={20} />
            </Button>
            <Button 
              variant="heroOutline" 
              size="xl"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Nous contacter
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-20 pt-10 border-t border-primary-foreground/10 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <AnimatedStat icon={Wrench} value={100} suffix="+" label="Dépannages réalisés" />
            <AnimatedStat icon={Bot} value={50} suffix="+" label="Robots intégrés" />
            <AnimatedStat icon={Calendar} value={7} label="Années d'expertise" />
            <AnimatedStat icon={Factory} value={40} suffix="+" label="Machines accompagnées" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
