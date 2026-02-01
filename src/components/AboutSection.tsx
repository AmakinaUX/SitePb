import { Target, Siren, Search, Factory, Brain } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-hero-gradient text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
              À propos d'Amakina
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Des solutions industrielles{" "}
              <span className="text-gradient">agiles et sur-mesure</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed text-justify">
              Amakina est spécialisée en automatisme et robotique industrielle. Elle s’appuie sur plusieurs années d’expérience terrain en environnement industriel, au service de l’optimisation, du dépannage et de la mise en œuvre de solutions automatisées.
            </p>

            <div className="space-y-4">
              {[
                "Ingénierie spécialisée en automatisme et robotique",
                "Solutions sur mesure adaptées à votre secteur",
                "Support technique réactif et maintenance préventive",
                "Intégration flexible sur tout type d'équipement",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-primary-foreground/90">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Stats Cards */}
          <div className="grid grid-cols-2 gap-6">
            {[
              {
                icon: Search,
                value: "Approche production",
                label: "Interventions orientées performance",
              },
              {
                icon: Factory,
                value: "Expérience terrain",
                label: "Lignes automatisées & robotisées",
              },
              {
                icon: Brain,
                value: "Expertises clés",
                label: "FANUC • Beckhoff • Vision industrielle",
              },
              {
                icon: Siren,
                value: "Disponibilité",
                label: "Interventions planifiées ou urgentes",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 hover:bg-primary-foreground/10 transition-colors duration-300"
              >
                <stat.icon className="w-8 h-8 text-primary mb-4" />
                <div className="text-xl md:text-2xl font-bold text-primary-foreground mb-1 whitespace-nowrap">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
