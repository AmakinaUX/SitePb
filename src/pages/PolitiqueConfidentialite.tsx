import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const PolitiqueConfidentialite = () => {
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
            Politique de Confidentialité
          </h1>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">1. Collecte des données personnelles</h2>
              <p className="text-muted-foreground text-justify">
                Amakina collecte des données personnelles uniquement lorsque vous nous les fournissez volontairement via notre formulaire de contact. Les données collectées peuvent inclure : votre nom, votre adresse email, votre numéro de téléphone, le nom de votre entreprise et le contenu de votre message.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">2. Utilisation des données</h2>
              <p className="text-muted-foreground text-justify">
                Les données personnelles collectées sont utilisées exclusivement pour :
              </p>
              <ul className="text-muted-foreground mt-4 space-y-2">
                <li>Répondre à vos demandes de contact et de devis</li>
                <li>Vous fournir les informations demandées sur nos services</li>
                <li>Améliorer nos services et notre site web</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">3. Protection des données</h2>
              <p className="text-muted-foreground text-justify">
                Amakina s'engage à protéger vos données personnelles. Nous mettons en œuvre des mesures de sécurité appropriées pour empêcher l'accès non autorisé, la modification, la divulgation ou la destruction de vos données personnelles.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">4. Partage des données</h2>
              <p className="text-muted-foreground text-justify">
                Amakina ne vend, n'échange ni ne loue vos données personnelles à des tiers. Vos données peuvent être partagées uniquement avec des prestataires de services qui nous aident à exploiter notre site web ou à mener nos activités, à condition que ces parties acceptent de garder ces informations confidentielles.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">5. Conservation des données</h2>
              <p className="text-muted-foreground text-justify">
                Vos données personnelles sont conservées pendant la durée nécessaire à la réalisation des finalités pour lesquelles elles ont été collectées, et dans le respect des obligations légales en vigueur.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">6. Vos droits</h2>
              <p className="text-muted-foreground text-justify">
                Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants :
              </p>
              <ul className="text-muted-foreground mt-4 space-y-2">
                <li>Droit d'accès à vos données personnelles</li>
                <li>Droit de rectification de vos données</li>
                <li>Droit à l'effacement de vos données</li>
                <li>Droit à la limitation du traitement</li>
                <li>Droit à la portabilité de vos données</li>
                <li>Droit d'opposition au traitement</li>
              </ul>
              <p className="text-muted-foreground mt-4 text-justify">
                Pour exercer ces droits, vous pouvez nous contacter à l'adresse : raphael.jeauneau@amakina.fr
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">7. Cookies</h2>
              <p className="text-muted-foreground text-justify">
                Notre site peut utiliser des cookies pour améliorer votre expérience de navigation. Les cookies sont de petits fichiers texte stockés sur votre appareil. Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela pourrait affecter certaines fonctionnalités du site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">8. Modifications</h2>
              <p className="text-muted-foreground text-justify">
                Amakina se réserve le droit de modifier cette politique de confidentialité à tout moment. Les modifications prendront effet dès leur publication sur le site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">9. Contact</h2>
              <p className="text-muted-foreground text-justify">
                Pour toute question concernant cette politique de confidentialité, vous pouvez nous contacter :
              </p>
              <ul className="text-muted-foreground mt-4 space-y-2">
                <li><strong>Email :</strong> raphael.jeauneau@amakina.fr</li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PolitiqueConfidentialite;