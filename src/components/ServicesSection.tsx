import { Cog, Wrench, Bot, Eye, GraduationCap, PenTool, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useCallback } from "react";
import ConveyorAnimation from "./ConveyorAnimation";
import automationImg from "@/assets/service-automation.jpg";
import robotImg from "@/assets/service-robot.jpg";
import maintenanceImg from "@/assets/service-maintenance.jpg";
import visionImg from "@/assets/service-vision-new.png";
import formationImg from "@/assets/service-formation-new.png";
import conceptionImg from "@/assets/service-conception.jpg";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const services = [
  {
    icon: Cog,
    title: "Automatisation industrielle",
    description: "Conception et programmation de systèmes automatisés sur mesure. Armoires électriques, automates programmables (PLC), Interface Homme Machine (IHM).",
    image: automationImg,
    features: ["Programmation PLC", "Supervision", "Armoires électriques"],
  },
  {
    icon: Bot,
    title: "Intégration robotique",
    description: "Installation et mise en service de robots industriels. Cellules robotisées, cobots, lignes de production automatisées.",
    image: robotImg,
    features: ["Robots Industriels", "Cobots collaboratifs", "Tracking"],
  },
  {
    icon: Wrench,
    title: "Maintenance & SAV",
    description: "Maintenance préventive et curative de vos équipements. Dépannage rapide, mise à jour, optimisation de vos installations.",
    image: maintenanceImg,
    features: ["Maintenance préventive", "Dépannage", "Optimisation"],
  },
  {
    icon: Eye,
    title: "Vision industrielle",
    description: "Systèmes de vision pour le contrôle qualité, la traçabilité et le guidage robot. Caméras 2D/3D, deep learning et analyse d'images.",
    image: visionImg,
    features: ["Contrôle qualité", "Traçabilité", "Guidage robot"],
  },
  {
    icon: GraduationCap,
    title: "Formation",
    description: "Formation de vos équipes sur les automates, robots et systèmes de vision. Programmes adaptés à vos besoins et niveaux.",
    image: formationImg,
    features: ["Automates PLC", "Robotique", "Vision industrielle"],
  },
  {
    icon: PenTool,
    title: "Conception",
    description: "Études et conception de machines spéciales, bancs de test et équipements industriels sur mesure. Du cahier des charges à la réalisation.",
    image: conceptionImg,
    features: ["Machines spéciales", "Bancs de test", "Études techniques"],
  },
];

const ServicesSection = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [currentPage, setCurrentPage] = useState(0);

  const scrollToPage = (page: number) => {
    if (!api) return;
    // Page 0: shows Automatisation, Robotique, Maintenance
    // Page 1: shows Vision, Formation, Conception
    api.scrollTo(page === 0 ? 0 : 3);
    setCurrentPage(page);
  };

  const onSelect = useCallback(() => {
    if (!api) return;
    const index = api.selectedScrollSnap();
    setCurrentPage(index < 3 ? 0 : 1);
  }, [api]);

  // Setup event listeners when API is available
  const onApiReady = useCallback((emblaApi: CarouselApi) => {
    setApi(emblaApi);
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [onSelect]);

  return (
    <section id="services" className="py-24 bg-background overflow-hidden relative">
      {/* Conveyor Belt Animation Background */}
      <ConveyorAnimation />
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Nos Services
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Des solutions complètes pour votre{" "}
            <span className="text-gradient">industrie</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            De la conception à la maintenance, Amakina vous accompagne dans tous vos projets d'automatisation et de robotique industrielle.
          </p>
        </div>
      </div>

      {/* Services Carousel - Full width for partial card visibility */}
      <div className="px-4 md:px-8 lg:px-16 relative">
        <Carousel
          setApi={onApiReady}
          opts={{
            align: "start",
            loop: false,
            containScroll: false,
            skipSnaps: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-6">
            {services.map((service, index) => (
              <CarouselItem key={index} className="pl-6 basis-[85%] md:basis-[30%]">
                <div className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-500 h-[440px] flex flex-col">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden flex-shrink-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark to-transparent opacity-60" />
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                        {service.icon && <service.icon className="w-6 h-6 text-primary-foreground" />}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed text-justify">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {service.features.map((feature, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        
        {/* Navigation Arrows */}
        <button
          onClick={() => scrollToPage(0)}
          disabled={currentPage === 0}
          className="absolute left-2 lg:left-6 top-1/2 -translate-y-1/2 hidden md:flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-all z-10"
          aria-label="Page précédente"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
        <button
          onClick={() => scrollToPage(1)}
          disabled={currentPage === 1}
          className="absolute right-2 lg:right-6 top-1/2 -translate-y-1/2 hidden md:flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-all z-10"
          aria-label="Page suivante"
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center items-center gap-3 mt-10">
        {[0, 1].map((page) => (
          <button
            key={page}
            onClick={() => scrollToPage(page)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentPage === page
                ? "w-8 bg-primary"
                : "w-8 bg-muted hover:bg-muted-foreground/50"
            }`}
            aria-label={`Page ${page + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
