# Consigne de relevé : licence de remplacement, conseil par conseil

Nous construisons, sur hippodoc.fr, une fiche par faculté de médecine qui dit à un interne exactement
comment demander sa **licence de remplacement** au conseil départemental de l'Ordre des médecins
(CDOM) du lieu de sa faculté. Date du relevé : 3 décembre 2026.

Pour CHAQUE conseil de ta liste :

1. Trouve sa page officielle sur la licence de remplacement (site `https://conseilXX.ordre.medecin.fr/`,
   XX = numéro du département, ex. conseil69, conseil971). Cherche aussi ses pages « remplacement »,
   « interne », « docteur junior », « étudiant », « contact ». N'utilise QUE des sources officielles
   (sites des conseils, conseil-national.medecin.fr, sites des universités ou ARS pour l'attestation des
   semestres). Jamais un forum, un blog, un concurrent.
2. Relève, chaque fois avec la citation exacte (mot pour mot, entre guillemets) et l'URL :
   - `page_licence` : URL de la page licence (ou null) ;
   - `canal` : comment envoyer la demande (formulaire en ligne, Mon Espace Médecin / monespace.medecin.fr,
     e-mail, courrier, dépôt sur place, rendez-vous) ; si plusieurs, lesquels ;
   - `email` : l'adresse e-mail publiée par le conseil POUR la licence (sinon l'adresse générale publiée,
     en le précisant) ; `telephone` et `adresse_postale` publiés ;
   - `formulaire` : URL du questionnaire / formulaire à remplir s'il est en ligne ;
   - `pieces` : la liste des pièces demandées, telle qu'écrite (nombre de photos, originaux ou copies,
     phrase manuscrite, casier judiciaire, attestation de qui : fac, coordonnateur, ARS…) ;
   - `date_fin` : jusqu'à quand vaut la licence (30 novembre ? autre ?) ;
   - `delai` : délai annoncé ; `frais` : frais annoncés (ou « aucun annoncé ») ;
   - `renouvellement` : ce qui change au renouvellement (pièces, quand) ;
   - `docteur_junior` : ce que la page dit des docteurs juniors (tableau spécial, licence) ;
   - `disponibilite` : ce qu'elle dit des internes en disponibilité ;
   - `facs` : quelle(s) faculté(s) le conseil couvre, ou ce qu'il dit du « conseil compétent »
     (faculté, lieu de stage, domicile ?) ;
   - `autres` : toute consigne utile (entretien, délai avant la date de fin, remise en main propre…).
3. Si une information n'est pas publiée, mets `null` et dis-le. N'invente rien, ne déduis rien d'un autre
   conseil. Si le site ne répond pas, dis-le et essaie une autre page du même site.
4. Écris le résultat en JSON (UTF-8, un objet par conseil, clés ci-dessus, plus `departement`,
   `nom_conseil`, `site`, `sources` = liste d'URL lues) dans le fichier indiqué, puis réponds par un
   résumé de 5 lignes au plus par conseil (ce qui est sûr, ce qui manque).

Les adresses e-mail et téléphones relevés sont ceux que le conseil publie lui-même : jamais l'adresse
d'une personne.
