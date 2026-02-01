import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const MentionsLegales = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Mentions Légales
          </h1>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">1. Éditeur du site</h2>
              <p className="text-muted-foreground text-justify">
                Le présent site est édité par Amakina, société spécialisée dans l'automatisme et l'intégration de robots industriels.
              </p>
              <ul className="text-muted-foreground mt-4 space-y-2">
                <li><strong>Raison sociale :</strong> Amakina</li>
                <li><strong>Adresse :</strong> Paris, France</li>
                <li><strong>Téléphone :</strong> +33 (0)6 74 05 75 59</li>
                <li><strong>Email :</strong> raphael.jeauneau@amakina.fr</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">2. Directeur de la publication</h2>
              <p className="text-muted-foreground text-justify">
                Le directeur de la publication est Raphaël Jeauneau.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">3. Hébergement</h2>
              <p className="text-muted-foreground text-justify">
                Ce site est hébergé par Lovable (lovable.dev).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">4. Propriété intellectuelle</h2>
              <p className="text-muted-foreground text-justify">
                L'ensemble des contenus présents sur ce site (textes, images, graphismes, logo, icônes, etc.) sont la propriété exclusive d'Amakina ou de ses partenaires. Toute reproduction, distribution, modification, adaptation, retransmission ou publication, même partielle, de ces différents éléments est strictement interdite sans l'accord exprès par écrit d'Amakina.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">5. Limitation de responsabilité</h2>
              <p className="text-muted-foreground text-justify">
                Amakina s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, Amakina ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition sur ce site. En conséquence, Amakina décline toute responsabilité pour toute imprécision, inexactitude ou omission portant sur des informations disponibles sur ce site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">6. Cookies</h2>
              <p className="text-muted-foreground text-justify">
                Ce site peut utiliser des cookies pour améliorer l'expérience utilisateur. Pour plus d'informations, veuillez consulter notre politique de confidentialité.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MentionsLegales;