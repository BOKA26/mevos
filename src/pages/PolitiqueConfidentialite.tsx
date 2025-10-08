const PolitiqueConfidentialite = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-8 text-primary">Politique de Confidentialité</h1>

          <div className="prose prose-lg max-w-none space-y-6 text-foreground">
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                La présente Politique de Confidentialité a pour but de vous informer sur la manière dont Mission Evangelique La Voie du Salut (MEVOS) collecte, utilise et protège vos données personnelles lorsque vous utilisez notre site web ou nos services.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Nous nous engageons à protéger votre vie privée et à traiter vos données personnelles de manière responsable et transparente, conformément à la réglementation applicable en matière de protection des données.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Responsable du traitement</h2>
              <p className="text-muted-foreground leading-relaxed">
                Le responsable du traitement de vos données personnelles est :<br />
                <strong>Mission Evangelique La Voie du Salut (MEVOS)</strong><br />
                Email : mevosmission@gmail.com<br />
                Téléphone : 07 47 88 22 43 / 01 41 63 49 93
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Données collectées</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nous pouvons collecter les types de données personnelles suivants :
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Nom et prénom</li>
                <li>Adresse email</li>
                <li>Numéro de téléphone</li>
                <li>Requêtes de prière ou messages de contact</li>
                <li>Données de navigation (adresse IP, type de navigateur, pages visitées)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Finalités du traitement</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Vos données personnelles sont collectées et traitées pour les finalités suivantes :
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Répondre à vos demandes de contact ou de prière</li>
                <li>Vous informer de nos activités, cultes et événements</li>
                <li>Améliorer nos services et l'expérience utilisateur de notre site</li>
                <li>Assurer la sécurité de notre site web</li>
                <li>Respecter nos obligations légales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Base légale du traitement</h2>
              <p className="text-muted-foreground leading-relaxed">
                Le traitement de vos données personnelles repose sur :
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4 mt-4">
                <li><strong>Votre consentement</strong> : lorsque vous remplissez nos formulaires de contact ou de demande de prière</li>
                <li><strong>Notre intérêt légitime</strong> : pour améliorer nos services et communiquer avec notre communauté</li>
                <li><strong>Nos obligations légales</strong> : lorsque la loi nous impose de conserver certaines informations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Destinataires des données</h2>
              <p className="text-muted-foreground leading-relaxed">
                Vos données personnelles sont destinées exclusivement à l'équipe de MEVOS (pasteur, responsables de ministères) pour le traitement de vos demandes et pour vous tenir informé de nos activités.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers à des fins commerciales. Vos informations peuvent être partagées uniquement avec nos prestataires techniques (hébergement du site) qui agissent en notre nom et sous notre responsabilité.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Durée de conservation</h2>
              <p className="text-muted-foreground leading-relaxed">
                Vos données personnelles sont conservées pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées :
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4 mt-4">
                <li>Demandes de contact : 3 ans à compter de notre dernier échange</li>
                <li>Requêtes de prière : durée de traitement de la demande, puis archivage sécurisé</li>
                <li>Données de navigation : 13 mois maximum</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Vos droits</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Conformément à la réglementation applicable, vous disposez des droits suivants concernant vos données personnelles :
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li><strong>Droit d'accès</strong> : vous pouvez demander à accéder à vos données personnelles</li>
                <li><strong>Droit de rectification</strong> : vous pouvez demander à corriger vos données si elles sont inexactes</li>
                <li><strong>Droit à l'effacement</strong> : vous pouvez demander la suppression de vos données</li>
                <li><strong>Droit d'opposition</strong> : vous pouvez vous opposer au traitement de vos données</li>
                <li><strong>Droit à la limitation</strong> : vous pouvez demander la limitation du traitement de vos données</li>
                <li><strong>Droit à la portabilité</strong> : vous pouvez demander à recevoir vos données dans un format structuré</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Pour exercer ces droits, contactez-nous à : <a href="mailto:mevosmission@gmail.com" className="text-primary hover:underline">mevosmission@gmail.com</a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Sécurité des données</h2>
              <p className="text-muted-foreground leading-relaxed">
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre la perte, l'utilisation abusive, l'accès non autorisé, la divulgation, l'altération ou la destruction.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Cependant, aucune transmission de données sur Internet ou méthode de stockage électronique n'est totalement sûre. Nous ne pouvons donc garantir une sécurité absolue.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                Notre site peut utiliser des cookies pour améliorer votre expérience de navigation. Les cookies sont de petits fichiers texte stockés sur votre appareil. Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela peut affecter certaines fonctionnalités du site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Modifications de la politique</h2>
              <p className="text-muted-foreground leading-relaxed">
                Nous nous réservons le droit de modifier cette Politique de Confidentialité à tout moment. Les modifications seront publiées sur cette page avec une date de mise à jour. Nous vous encourageons à consulter régulièrement cette page pour rester informé de nos pratiques en matière de protection des données.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                Pour toute question concernant cette Politique de Confidentialité ou le traitement de vos données personnelles, vous pouvez nous contacter :
              </p>
              <div className="bg-muted/50 p-6 rounded-lg mt-4">
                <p className="text-foreground font-semibold mb-2">Mission Evangelique La Voie du Salut (MEVOS)</p>
                <p className="text-muted-foreground">Email : <a href="mailto:mevosmission@gmail.com" className="text-primary hover:underline">mevosmission@gmail.com</a></p>
                <p className="text-muted-foreground">Téléphone : 07 47 88 22 43 / 01 41 63 49 93</p>
                <p className="text-muted-foreground">WhatsApp : 07 47 88 22 43</p>
              </div>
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

export default PolitiqueConfidentialite;
