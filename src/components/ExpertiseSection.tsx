import { Cpu, Zap, Shield, Gauge, BarChart3, Settings2, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";

const expertiseAreas = [
  {
    icon: Cpu,
    title: "Automates Programmables",
    description: "Beckhoff, Siemens, Omron",
    prestations: [
      "Programmation d'automates (Beckhoff, Siemens, Omron)",
      "Conception et câblage d'armoires électriques",
      "Développement d'interfaces homme-machine (IHM)",
      "Rétrofit et modernisation d'installations existantes",
      "Intégration de capteurs et actionneurs",
      "Communication industrielle (Profinet, Ethernet/IP, Modbus)",
      "Études électriques et schémas de principe",
    ],
  },
  {
    icon: Zap,
    title: "Robotique Industrielle",
    description: "Fanuc, Cobot Fanuc, Cobot Doozan",
    prestations: [
      "Programmation de robots industriels (Fanuc, Cobot Fanuc, Cobot Doozan)",
      "Conception et intégration de cellules robotisées",
      "Installation de cobots collaboratifs",
      "Systèmes de vision industrielle (Fanuc, Keyence, Omron, Cognex)",
      "Préhenseurs et outillages sur mesure",
      "Simulation et programmation hors-ligne",
      "Formation des opérateurs",
      "Sécurité machine et analyse de risques",
    ],
  },
  {
    icon: Shield,
    title: "Sécurité Machine",
    description: "Conformité CE, analyse des risques, systèmes de sécurité",
    prestations: [
      "Analyse de risques selon la directive machine",
      "Mise en conformité CE des équipements",
      "Installation de dispositifs de sécurité (barrières, scrutateurs)",
      "Audit sécurité de vos installations",
      "Rédaction de notices techniques",
      "Formation à la sécurité machine",
    ],
  },
  {
    icon: Gauge,
    title: "Supervision & IHM",
    description: "Interfaces opérateur, tableaux de bord",
    prestations: [
      "Conception d'interfaces homme-machine (IHM)",
      "Tableaux de bord et reporting en temps réel",
      "Historisation des données de production",
      "Alarmes et gestion des événements",
    ],
  },
  {
    icon: BarChart3,
    title: "Industrie 4.0",
    description: "Analyse de données, maintenance prédictive",
    prestations: [
      "Mise en place de solutions IoT industriel",
      "Collecte et analyse de données de production",
      "Maintenance prédictive basée sur l'IA",
      "Connectivité et interopérabilité des systèmes",
      "Dashboards et indicateurs de performance (KPI)",
      "Digitalisation des processus industriels",
    ],
  },
  {
    icon: Settings2,
    title: "Rétrofit & Upgrade",
    description: "Modernisation de machines, mise à niveau technologique",
    prestations: [
      "Modernisation d'automates et contrôleurs",
      "Mise à niveau de systèmes de commande",
      "Remplacement de composants obsolètes",
      "Amélioration des performances machines",
      "Migration vers nouvelles technologies",
      "Extension de durée de vie des équipements",
    ],
  },
];

const ExpertiseSection = () => {
  const [selectedExpertise, setSelectedExpertise] = useState<typeof expertiseAreas[0] | null>(null);

  return (
    <>
      <section id="expertise" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Notre Expertise
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Technologies et{" "}
              <span className="text-gradient">compétences</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Nous maîtrisons les technologies les plus avancées pour répondre à tous vos besoins industriels.
            </p>
          </div>

          {/* Expertise Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertiseAreas.map((area, index) => (
              <div
                key={index}
                className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/50 hover:shadow-glow transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <area.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-sm text-justify mb-4">
                  {area.description}
                </p>
                <Button 
                  variant="ghost" 
                  className="group/btn p-0 h-auto text-primary hover:text-primary"
                  onClick={() => setSelectedExpertise(area)}
                >
                  En savoir plus
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dialog for prestations */}
      <Dialog open={!!selectedExpertise} onOpenChange={() => setSelectedExpertise(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-xl">
              {selectedExpertise && (
                <>
                  <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                    <selectedExpertise.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  {selectedExpertise.title}
                </>
              )}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Découvrez nos prestations détaillées
            </DialogDescription>
          </DialogHeader>
          
          <div className="mt-4 space-y-3">
            {selectedExpertise?.prestations.map((prestation, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors animate-fade-in opacity-0"
                style={{ 
                  animationDelay: `${index * 75}ms`,
                  animationFillMode: 'forwards'
                }}
              >
                <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground text-sm">{prestation}</span>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ExpertiseSection;
