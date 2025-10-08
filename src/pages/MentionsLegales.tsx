const MentionsLegales = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-8 text-primary">Mentions Légales</h1>

          <div className="prose prose-lg max-w-none space-y-6 text-foreground">
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Éditeur du site</h2>
              <p className="text-muted-foreground leading-relaxed">
                Le site web MEVOS est édité par :<br />
                <strong>Mission Evangelique La Voie du Salut (MEVOS)</strong><br />
                Côte d'Ivoire
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                Téléphone : 07 47 88 22 43 / 01 41 63 49 93<br />
                Email : mevosmission@gmail.com<br />
                WhatsApp : 07 47 88 22 43
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Directeur de la publication</h2>
              <p className="text-muted-foreground leading-relaxed">
                Le directeur de la publication est le Pasteur principal de MEVOS.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Hébergement</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ce site est hébergé par Lovable<br />
                Pour plus d'informations, visitez : <a href="https://lovable.dev" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">lovable.dev</a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Propriété intellectuelle</h2>
              <p className="text-muted-foreground leading-relaxed">
                L'ensemble de ce site relève de la législation ivoirienne et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse de MEVOS.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Données personnelles</h2>
              <p className="text-muted-foreground leading-relaxed">
                Les informations recueillies via les formulaires de contact et de demande de prière sont destinées exclusivement à MEVOS pour le traitement de vos demandes et pour vous tenir informé de nos activités. Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Pour exercer ces droits ou pour toute question sur le traitement de vos données, contactez-nous à : mevosmission@gmail.com
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ce site peut être amené à vous demander l'acceptation des cookies pour des besoins de statistiques et d'affichage. Un cookie est une information déposée sur votre disque dur par le serveur du site que vous visitez.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Vous pouvez désactiver l'utilisation de cookies en sélectionnant les paramètres appropriés de votre navigateur. Cependant, une telle désactivation pourrait empêcher l'utilisation de certaines fonctionnalités de ce site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Limitation de responsabilité</h2>
              <p className="text-muted-foreground leading-relaxed">
                MEVOS s'efforce d'assurer au mieux de ses possibilités, l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, MEVOS ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition sur ce site.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                MEVOS ne pourra être tenue responsable des dommages directs et indirects causés au matériel de l'utilisateur, lors de l'accès au site, et résultant soit de l'utilisation d'un matériel ne répondant pas aux spécifications techniques requises, soit de l'apparition d'un bug ou d'une incompatibilité.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Liens hypertextes</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ce site peut contenir des liens hypertextes vers d'autres sites. MEVOS n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à l'accès, au contenu ou à l'utilisation de ces sites, ainsi qu'aux dommages pouvant résulter de la consultation des informations présentes sur ces sites.
              </p>
            </section>

            <section className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground italic">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentionsLegales;
