/**
 * La licence de remplacement, conseil par conseil (MIGRATION.md § 9.ia). Une entrée par conseil
 * départemental de l'Ordre qui délivre la licence aux internes d'une faculté de médecine.
 * Relevé le 3 décembre 2026 sur le site de chaque conseil (citations et adresses lues :
 * `outils/licence-conseils/releves/*.json`). Une valeur `null` : le conseil ne la publie pas.
 * À relire chaque année avant le 30 novembre (dates de fin, pièces, adresses).
 *
 * ⚠️ Tailwind lit ce fichier : pas de mot anglais qui soit un nom de classe dans les textes.
 */
export interface ConseilLicence {
  /** Adresse de la fiche (figée une fois en ligne) : /licence-remplacement/<slug>. */
  slug: string;
  /** La ville des facultés, pour le titre : « Lille ». */
  ville: string;
  /** « à Lille », « en Île-de-France »… */
  aVille: string;
  region: string;
  /** « Nord (59) » */
  departement: string;
  /** « du Nord », « de Paris », « de La Réunion » */
  duDepartement: string;
  nomConseil: string;
  facs: string[];
  site: string;
  pageLicence: string | null;
  /** Comment envoyer, en une phrase affichée telle quelle. */
  envoi: string;
  /** Le geste principal de la fiche. */
  action: 'mail' | 'monespace' | 'courrier' | 'rdv' | 'page';
  email: string | null;
  /** Le questionnaire à remplir (PDF du conseil ou du Conseil national). */
  formulaire: string | null;
  telephone: string | null;
  adresse: string | null;
  /** Les pièces, telles que le conseil les écrit ; `null` : liste non publiée (le socle s'affiche). */
  pieces: string[] | null;
  dateFin: string | null;
  delai: string | null;
  frais: string | null;
  renouvellement: string | null;
  docteurJunior: string | null;
  disponibilite: string | null;
  /** Autres consignes utiles du conseil. */
  aSavoir: string[];
  /** Le conseil reçoit aussi le renouvellement par e-mail (le bouton « renouvellement » ne s'affiche que là). */
  renouvellementParMail?: boolean;
  sources: string[];
  verifieLe: string;
}

export const CONSEILS_LICENCE: ConseilLicence[] = [
  {
    "slug": "amiens",
    "ville": "Amiens",
    "aVille": "à Amiens",
    "region": "Nord et Normandie",
    "departement": "Somme (80)",
    "duDepartement": "de la Somme",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Somme",
    "facs": [
      "Université de Picardie Jules Verne"
    ],
    "site": "https://conseil80.ordre.medecin.fr/",
    "pageLicence": "https://conseil80.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Envoie le questionnaire et les pièces scannées par e-mail à cd.80@ordre.medecin.fr.",
    "action": "mail",
    "email": "cd.80@ordre.medecin.fr",
    "formulaire": "https://conseil80.ordre.medecin.fr/sites/default/files/documents/QUESTIONNAIRE%20DEMANDE%20DE%20LICENCE.pdf",
    "telephone": "03 22 33 07 42",
    "adresse": "Vallée des Vignes, bâtiment le Tanin, 34 avenue d’Allemagne, 80090 Amiens",
    "pieces": [
      "Le questionnaire, rempli, avec la phrase sur l’honneur recopiée à la main et signée",
      "2 photos d’identité",
      "Une photocopie de ta carte d’identité ou de ton passeport en cours de validité, certifiée conforme de ta main",
      "Ton certificat de scolarité",
      "Ton CV",
      "Le relevé de stages de l’ARS, avec le détail des semestres accomplis, leurs dates et leurs lieux",
      "Une photocopie de ton diplôme français de fin de 2e cycle, ou de ton diplôme de base européen"
    ],
    "dateFin": "Jusqu’au 30 novembre de chaque année.",
    "delai": "Le conseil t’envoie ta licence par la messagerie sécurisée « dans les meilleurs délais », sans délai chiffré.",
    "frais": null,
    "renouvellement": "Dès que tu as ton nouveau certificat de scolarité, à l’approche du 30 novembre, envoie-le avec une photo scannée par la messagerie sécurisée de Mon Espace Médecin, et vérifie tes coordonnées (portable, e-mail, adresse).",
    "docteurJunior": "Ton statut de docteur junior ne te dispense pas de la licence pour remplacer. L’inscription au tableau spécial se demande à part, sur Mon Espace Médecin, dans les 3 mois qui suivent ta nomination, avec un entretien confraternel obligatoire.",
    "disponibilite": null,
    "aSavoir": [
      "Le Bureau du conseil souhaite rencontrer chaque étudiant qui demande une licence, pour un entretien confraternel : prends rendez-vous au 03 22 33 07 42.",
      "La page demande des pièces scannées, mais la liste des pièces parle de 2 photos et d’une photocopie certifiée conforme : demande au conseil s’il veut aussi les papiers.",
      "Pense à demander ton immatriculation à l’Urssaf et à souscrire une assurance en responsabilité civile professionnelle."
    ],
    "sources": [
      "https://conseil80.ordre.medecin.fr/",
      "https://conseil80.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil80.ordre.medecin.fr/sites/default/files/documents/QUESTIONNAIRE%20DEMANDE%20DE%20LICENCE.pdf",
      "https://conseil80.ordre.medecin.fr/sites/default/files/documents/Documents%20pour%20demande%20licence.pdf",
      "https://conseil80.ordre.medecin.fr/docteur-junior",
      "https://conseil80.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "angers",
    "ville": "Angers",
    "aVille": "à Angers",
    "region": "Bretagne et Pays de la Loire",
    "departement": "Maine-et-Loire (49)",
    "duDepartement": "du Maine-et-Loire",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Maine-et-Loire",
    "facs": [
      "Université d’Angers"
    ],
    "site": "https://conseil49.ordre.medecin.fr/",
    "pageLicence": "https://conseil49.ordre.medecin.fr/formalites-avant-un-remplacement",
    "envoi": "Envoie ton dossier par courrier au conseil, 122 rue du château d’Orgemont, 49000 Angers.",
    "action": "courrier",
    "email": "cd.49@ordre.medecin.fr",
    "formulaire": "https://conseil49.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement.pdf",
    "telephone": "02 41 44 43 43",
    "adresse": "122, rue du château d’Orgemont, 49000 ANGERS",
    "pieces": [
      "Le questionnaire, sans oublier d’écrire à la main et de signer la phrase « J’atteste sur l’honneur la véracité des déclarations ci-dessus »",
      "2 photos d’identité, format carte d’identité",
      "Une photocopie de ta carte d’identité nationale",
      "Une attestation de la faculté de médecine qui indique ta date d’entrée en 3e cycle et le nombre de stages validés",
      "Ton certificat de scolarité de l’année en cours",
      "Un état récapitulatif de tes stages",
      "Dès que possible : ton attestation d’assurance responsabilité civile professionnelle de l’année, et ton attestation d’inscription à l’Urssaf (ou la preuve de ta démarche)"
    ],
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": "Envoie l’original de ta licence par courrier, avec le certificat de scolarité de l’année concernée.",
    "docteurJunior": null,
    "disponibilite": null,
    "aSavoir": [
      "Avec ta licence, tu peux aussi exercer, sous certaines conditions, comme adjoint d’un médecin installé : le conseil l’autorise pour 3 mois renouvelables, et la demande s’anticipe."
    ],
    "sources": [
      "https://conseil49.ordre.medecin.fr/",
      "https://conseil49.ordre.medecin.fr/formalites-avant-un-remplacement",
      "https://conseil49.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement.pdf",
      "https://conseil49.ordre.medecin.fr/contactez-nous",
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/maine-et-loire"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "besancon",
    "ville": "Besançon",
    "aVille": "à Besançon",
    "region": "Grand Est et Bourgogne-Franche-Comté",
    "departement": "Doubs (25)",
    "duDepartement": "du Doubs",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Doubs",
    "facs": [
      "Université Marie et Louis Pasteur"
    ],
    "site": "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/doubs",
    "pageLicence": null,
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.25@ordre.medecin.fr",
    "formulaire": null,
    "telephone": "03 81 81 13 88",
    "adresse": "6B rue Christiaan Huygens, 25000 Besançon",
    "pieces": null,
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": null,
    "disponibilite": null,
    "aSavoir": [
      "Le conseil ne publie pas sa démarche en ligne : appelle-le avant d’envoyer ton dossier.",
      "Le conseil n’a pas de site joignable : ses coordonnées sont celles que publie le Conseil national."
    ],
    "sources": [
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/doubs",
      "https://www.conseil-national.medecin.fr/etudiant-interne-docteur-junior/linterne-docteur-junior-remplacant"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "bobigny",
    "ville": "Bobigny",
    "aVille": "à Bobigny",
    "region": "Île-de-France",
    "departement": "Seine-Saint-Denis (93)",
    "duDepartement": "de la Seine-Saint-Denis",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Seine-Saint-Denis",
    "facs": [
      "Université Sorbonne Paris Nord"
    ],
    "site": "https://conseil93.ordre.medecin.fr/",
    "pageLicence": "https://conseil93.ordre.medecin.fr/remplacements",
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.93@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "01 45 28 08 64",
    "adresse": "2 rue Adèle, 93250 Villemomble",
    "pieces": [
      "Le questionnaire, remis par le conseil ou à télécharger sur le site du Conseil national",
      "Preuve de la validation du 2e cycle des études médicales, en France ou dans un pays de l’Union européenne ou de l’Espace économique européen",
      "Justificatif d’inscription en 3e cycle, ou de mise en disponibilité pour l’année universitaire en cours avec son motif",
      "Relevé des semestres de stage validés, délivré par la faculté ou l’Agence régionale de santé"
    ],
    "dateFin": "Le conseil écrit qu’elle est valable pendant un an, sans donner de date de fin.",
    "delai": null,
    "frais": null,
    "renouvellement": "Chaque année, si tu prouves que tu poursuis tes études, dans la limite de la durée réglementaire. Le conseil ne publie pas les pièces à fournir.",
    "docteurJunior": "Interne ou docteur junior inscrit au tableau spécial, tu peux remplacer avec une licence.",
    "disponibilite": "En disponibilité, tu peux la demander : joins la décision du directeur du centre hospitalier régional de rattachement qui en précise le motif.",
    "aSavoir": [
      "Le conseil ne nomme aucune faculté. La règle qu’il publie : la licence se demande en priorité au conseil du lieu de ta faculté, ici la Seine-Saint-Denis pour Sorbonne Paris Nord. Fais-le-lui confirmer en l’appelant.",
      "Son guide des remplacements prévoit de te rencontrer, si possible, avant de délivrer la licence."
    ],
    "sources": [
      "https://conseil93.ordre.medecin.fr/remplacements",
      "https://conseil93.ordre.medecin.fr/sites/default/files/documents/Les%20remplacements.pdf",
      "https://conseil93.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "bordeaux",
    "ville": "Bordeaux",
    "aVille": "à Bordeaux",
    "region": "Centre-Val de Loire et Nouvelle-Aquitaine",
    "departement": "Gironde (33)",
    "duDepartement": "de la Gironde",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Gironde",
    "facs": [
      "Université de Bordeaux"
    ],
    "site": "https://conseil33.ordre.medecin.fr/",
    "pageLicence": "https://conseil33.ordre.medecin.fr/la-licence-de-remplacement",
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "remplacement.33@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "05 56 00 02 10",
    "adresse": "5 bis rue Raymond Lavigne, 33100 Bordeaux",
    "pieces": null,
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": "Un docteur junior remplace avec une licence de remplacement dans la discipline du médecin remplacé. L’inscription au tableau spécial se demande à part, sur Mon Espace Médecin, dans les 3 mois qui suivent ta nomination, au conseil du département de ton CHU de rattachement.",
    "disponibilite": null,
    "aSavoir": [
      "La demande va au conseil du ressort de ta faculté ou du CHU où tu exerces tes fonctions.",
      "Pour une question, le secrétariat des remplacements répond à remplacement.33@ordre.medecin.fr.",
      "Avec une licence valide, tu peux demander au conseil un accès à son espace des annonces de remplacement.",
      "Une fois thésé et qualifié, ta licence devient caduque."
    ],
    "sources": [
      "https://conseil33.ordre.medecin.fr/",
      "https://conseil33.ordre.medecin.fr/la-licence-de-remplacement",
      "https://conseil33.ordre.medecin.fr/faq-remplacements",
      "https://conseil33.ordre.medecin.fr/les-remplacements",
      "https://conseil33.ordre.medecin.fr/linscription-au-tableau",
      "https://conseil33.ordre.medecin.fr/contactez-nous",
      "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "brest",
    "ville": "Brest",
    "aVille": "à Brest",
    "region": "Bretagne et Pays de la Loire",
    "departement": "Finistère (29)",
    "duDepartement": "du Finistère",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Finistère",
    "facs": [
      "Université de Bretagne Occidentale"
    ],
    "site": "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/finistere",
    "pageLicence": null,
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.29@ordre.medecin.fr",
    "formulaire": null,
    "telephone": "02 98 80 06 16",
    "adresse": "355 rue de l’Elorn 29229 Brest Cedex 2",
    "pieces": null,
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": null,
    "disponibilite": null,
    "aSavoir": [
      "Le conseil ne publie pas sa démarche en ligne : appelle-le avant d’envoyer ton dossier.",
      "Le conseil n’a pas de site : ses coordonnées sont celles que publie le Conseil national."
    ],
    "sources": [
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/finistere",
      "https://conseil35.ordre.medecin.fr/adresses-utiles-contacts",
      "https://www.conseil-national.medecin.fr/etudiant-interne-docteur-junior/linterne-docteur-junior-remplacant"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "caen",
    "ville": "Caen",
    "aVille": "à Caen",
    "region": "Nord et Normandie",
    "departement": "Calvados (14)",
    "duDepartement": "du Calvados",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Calvados",
    "facs": [
      "Université de Caen Normandie"
    ],
    "site": "https://conseil14.ordre.medecin.fr/",
    "pageLicence": null,
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.14@ordre.medecin.fr",
    "formulaire": null,
    "telephone": "02 31 86 38 28",
    "adresse": "13, rue Leverrier, 14000 Caen",
    "pieces": null,
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": null,
    "disponibilite": null,
    "aSavoir": [
      "Le conseil ne publie pas sa démarche en ligne : appelle-le avant d’envoyer ton dossier.",
      "Le conseil publie deux numéros : le 02 31 86 38 28 et le 02 31 38 29 01."
    ],
    "sources": [
      "https://conseil14.ordre.medecin.fr/",
      "https://conseil14.ordre.medecin.fr/sitemap",
      "https://conseil14.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "clermont-ferrand",
    "ville": "Clermont-Ferrand",
    "aVille": "à Clermont-Ferrand",
    "region": "Auvergne-Rhône-Alpes",
    "departement": "Puy-de-Dôme (63)",
    "duDepartement": "du Puy-de-Dôme",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Puy-de-Dôme",
    "facs": [
      "Université Clermont Auvergne"
    ],
    "site": "https://conseil63.ordre.medecin.fr/",
    "pageLicence": "https://conseil63.ordre.medecin.fr/la-licence-de-remplacement",
    "envoi": "Le conseil dit seulement de « prendre contact » avec lui, sans préciser comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.63@ordre.medecin.fr",
    "formulaire": "https://conseil63.ordre.medecin.fr/sites/default/files/documents/Questionnaire%20de%20demande%20de%20licence%20de%20remplacement.pdf",
    "telephone": "04 73 92 88 74",
    "adresse": "655 avenue de l’Europe, 63110 Beaumont",
    "pieces": [
      "Le questionnaire complété et signé, avec la mention manuscrite au-dessus de la signature",
      "Un document de la faculté qui prouve la validation de ton 2e cycle (diplôme de formation approfondie en sciences médicales)",
      "Un certificat de scolarité de la faculté pour l’année en cours",
      "La validation de tes semestres (document de la faculté)",
      "Une copie recto verso de ta carte d’identité, ou de ton passeport",
      "2 photos"
    ],
    "dateFin": "Jusqu’au 15 novembre de chaque année : elle vaut pour l’année universitaire (date publiée par le conseil : à lui faire confirmer).",
    "delai": null,
    "frais": null,
    "renouvellement": "Renouvelle ta licence à chaque nouvelle inscription à la faculté, auprès du conseil qui t’a délivré la première, en signalant tout changement de coordonnées. La liste des pièces du renouvellement n’est pas publiée.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se fait seulement au conseil du département de ton CHU de nomination, dans les 3 mois qui suivent ta nomination, avec un entretien ; elle se reconduit chaque année.",
    "disponibilite": null,
    "aSavoir": [
      "Le conseil compétent est celui du département de la faculté où tu es inscrit.",
      "Ton numéro de licence est celui de ton questionnaire : il figure sur tes contrats de remplacement.",
      "Perte ou vol : contacte tout de suite le conseil, qui te délivre un duplicata.",
      "2e cycle validé dans un autre pays de l’Union européenne ou de l’Espace économique européen : le conseil demande en plus une copie de ton titre de formation de base, traduit en français, et l’attestation de conformité à l’article 24 de la directive 2005/36/CE."
    ],
    "sources": [
      "https://conseil63.ordre.medecin.fr/la-licence-de-remplacement",
      "https://conseil63.ordre.medecin.fr/sites/default/files/documents/Liste%20des%20documents%20pour%20licence.pdf",
      "https://conseil63.ordre.medecin.fr/sites/default/files/documents/Questionnaire%20de%20demande%20de%20licence%20de%20remplacement.pdf",
      "https://conseil63.ordre.medecin.fr/inscription-dr-junior",
      "https://conseil63.ordre.medecin.fr/sites/default/files/documents/T%C3%A9l%C3%A9chargement%20de%20la%20fiche%20explicative.pdf",
      "https://conseil63.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "creteil",
    "ville": "Créteil et Kremlin-Bicêtre",
    "aVille": "à Créteil et au Kremlin-Bicêtre",
    "region": "Île-de-France",
    "departement": "Val-de-Marne (94)",
    "duDepartement": "du Val-de-Marne",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Val-de-Marne",
    "facs": [
      "UPEC (Créteil)",
      "Université Paris-Saclay (Kremlin-Bicêtre)"
    ],
    "site": "https://conseil94.ordre.medecin.fr/",
    "pageLicence": "https://conseil94.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Retourne ton dossier au conseil (il ne précise pas par quel moyen). S’il est complet, il te fixe un rendez-vous obligatoire avec un conseiller ordinal, dans ses locaux.",
    "action": "page",
    "email": "cd.94@ordre.medecin.fr",
    "formulaire": "https://conseil94.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement_0.pdf",
    "telephone": "01 42 07 78 66",
    "adresse": "4 rue Octave du Mesnil, 94048 Créteil Cedex",
    "pieces": [
      "Le questionnaire du site du conseil, rempli, daté et signé, avec la phrase « J’atteste sur l’honneur la véracité des déclarations ci-dessus » recopiée à la main",
      "Copie de ta carte d’identité ou de ton passeport en cours de validité, ou de ton livret de famille à jour, certifiée conforme de ta main, datée et signée",
      "2 photos d’identité (pas de photocopie)",
      "Certificat de scolarité de l’année en cours, en original : le coupon cartonné remis par la faculté",
      "Relevé individuel de stage : au Kremlin-Bicêtre, à demander à service-etudes-vie-etudiante.medecine@u-psud.fr ; à l’UPEC, à scolarite.medecine.specialite@u-pec.fr ; en médecine générale à l’UPEC, le document officiel de la faculté (stages à l’hôpital et chez le praticien), à demander à scolarite.medecine.generale@u-pec.fr ; sinon, au bureau des internes de l’AP-HP (bdi.aphp@sap.aphp.fr), daté, tamponné et signé",
      "Copie de ton diplôme de 2e cycle, ou de l’attestation de réussite",
      "Copie de ton attestation d’assurance responsabilité civile professionnelle (RCP), avec les dates de prise en charge ou au moins la date d’effet du contrat"
    ],
    "dateFin": "Jusqu’au 30 novembre de chaque année.",
    "delai": null,
    "frais": null,
    "renouvellement": "Envoie l’original de ta licence précédente, ton coupon cartonné original d’inscription à la faculté pour l’année à venir, 1 nouvelle photo d’identité et la copie de ton assurance RCP en cours de validité.",
    "docteurJunior": null,
    "disponibilite": null,
    "aSavoir": [
      "La licence est délivrée pour 6 ans au plus en médecine générale, et 8 ans selon les spécialités.",
      "Aucune licence n’est accordée au-delà des 3 ans qui suivent la fin théorique de l’internat.",
      "L’adresse en @u-psud.fr que donne le conseil pour le Kremlin-Bicêtre date de l’ancienne université Paris-Sud, aujourd’hui Paris-Saclay : vérifie-la auprès de ta scolarité."
    ],
    "sources": [
      "https://conseil94.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil94.ordre.medecin.fr/sites/default/files/documents/liste_pieces_a_fournir_licence_2.pdf",
      "https://conseil94.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement_0.pdf",
      "https://conseil94.ordre.medecin.fr/contactez-nous",
      "https://conseil94.ordre.medecin.fr/contrat-de-remplacement-sous-licence"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "dijon",
    "ville": "Dijon",
    "aVille": "à Dijon",
    "region": "Grand Est et Bourgogne-Franche-Comté",
    "departement": "Côte-d’Or (21)",
    "duDepartement": "de la Côte-d’Or",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Côte-d’Or",
    "facs": [
      "Université Bourgogne Europe"
    ],
    "site": "https://conseil21.ordre.medecin.fr/",
    "pageLicence": "https://conseil21.ordre.medecin.fr/licence",
    "envoi": "Dépose les pièces dans ton espace Mon Espace Médecin ; quand ta licence est prête, tu reçois un e-mail : appelle alors le 03 80 60 92 00 pour un rendez-vous avec un conseiller, qui finalise la démarche.",
    "action": "monespace",
    "email": "cd.21@ordre.medecin.fr",
    "formulaire": "https://conseil21.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement-1.pdf",
    "telephone": "03 80 60 92 00",
    "adresse": "7 boulevard Rembrandt, 21000 Dijon",
    "pieces": [
      "Le formulaire de demande, rempli",
      "Une attestation de validation de tes semestres de stage, à demander à ta faculté",
      "Un CV",
      "Un certificat de scolarité pour l’année en cours",
      "Une copie recto verso de ta pièce d’identité",
      "Une attestation d’assurance professionnelle",
      "Une photo d’identité au format JPG, recadrée, aux normes des documents d’identité"
    ],
    "dateFin": "Jusqu’au 30 novembre de l’année en cours, quelle que soit sa date d’émission.",
    "delai": "Le secrétariat traite ta demande sous quinzaine ; ton dossier doit être complet pour être traité au plus vite.",
    "frais": null,
    "renouvellement": "Dépose dans ton espace Mon Espace Médecin ton certificat de scolarité de l’année et une photo d’identité, en signalant tout changement d’adresse, de téléphone ou d’e-mail.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se demande sur Mon Espace Médecin, au conseil du département de ton CHU de rattachement, puis par un rendez-vous avec un conseiller ordinal, sans lequel elle n’est pas finalisée.",
    "disponibilite": null,
    "aSavoir": [
      "La page du conseil parle aussi d’un envoi par e-mail : en cas de doute, demande-lui quel canal utiliser.",
      "À ta première demande, tu reçois un numéro RPPS et une carte de professionnel de santé en formation."
    ],
    "sources": [
      "https://conseil21.ordre.medecin.fr/licence",
      "https://conseil21.ordre.medecin.fr/letudiant-titulaire-dune-licence",
      "https://conseil21.ordre.medecin.fr/le-medecin-remplacant",
      "https://conseil21.ordre.medecin.fr/inscription-dr-junior",
      "https://conseil21.ordre.medecin.fr/contactez-nous",
      "https://conseil21.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement-1.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "martinique",
    "ville": "Fort-de-France (Martinique)",
    "aVille": "en Martinique",
    "region": "Outre-mer",
    "departement": "Martinique (972)",
    "duDepartement": "de la Martinique",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Martinique",
    "facs": [
      "Université des Antilles"
    ],
    "site": "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/martinique",
    "pageLicence": null,
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.972@ordre.medecin.fr",
    "formulaire": null,
    "telephone": "05 96 69 60 89",
    "adresse": "80 rue de la République, 97200 Fort-de-France",
    "pieces": null,
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": null,
    "disponibilite": null,
    "aSavoir": [
      "Le conseil n’a pas de site et ne publie pas sa démarche en ligne : appelle-le avant d’envoyer ton dossier.",
      "Ni le conseil de Guadeloupe ni celui de Martinique ne disent s’ils délivrent la licence aux internes des Antilles. La règle nationale : en priorité le conseil du lieu de ta faculté (l’UFR Santé a son siège en Guadeloupe), ou celui du CHU où tu exerces. Appelle avant d’envoyer ton dossier."
    ],
    "sources": [
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/martinique",
      "https://www.conseil-national.medecin.fr/etudiant-interne-docteur-junior/linterne-docteur-junior-remplacant",
      "https://www2.univ-antilles.fr/sites/default/files/medias/deliberation_2023_18_organisation_2eme_cycle_medecine_modalites_cc.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "grenoble",
    "ville": "Grenoble",
    "aVille": "à Grenoble",
    "region": "Auvergne-Rhône-Alpes",
    "departement": "Isère (38)",
    "duDepartement": "de l’Isère",
    "nomConseil": "conseil départemental de l’Ordre des médecins de l’Isère",
    "facs": [
      "Université Grenoble Alpes"
    ],
    "site": "https://conseil38.ordre.medecin.fr/",
    "pageLicence": "https://conseil38.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Envoie le questionnaire et les pièces par la messagerie sécurisée de Mon Espace Médecin : la démarche est entièrement dématérialisée.",
    "action": "monespace",
    "email": "cd.38@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "04 76 51 56 00",
    "adresse": "1 A boulevard de la Chantourne, CS 20100, 38701 La Tronche Cedex",
    "pieces": [
      "2 photos d’identité conformes aux normes en vigueur, au format PDF",
      "1 photocopie d’une pièce d’identité en cours de validité, certifiée conforme à l’original de ta main",
      "1 certificat de scolarité de la faculté de médecine de Grenoble pour l’année universitaire en cours",
      "Le questionnaire rempli et signé, sans oublier de recopier la phrase manuscrite",
      "1 attestation de la faculté de médecine qui mentionne tes semestres validés"
    ],
    "dateFin": "Jusqu’au 30 novembre de chaque année.",
    "delai": null,
    "frais": null,
    "renouvellement": "Dès que tu as ton nouveau certificat de scolarité, envoie-le avec une photo d’identité scannée au format PDF par la messagerie de Mon Espace Médecin.",
    "docteurJunior": "Ton statut de docteur junior ne te dispense pas de la licence pour remplacer. L’inscription au tableau spécial se demande à part, dans les 3 mois qui suivent ta nomination, au conseil du département de ton CHU de rattachement, et se reconduit chaque année.",
    "disponibilite": null,
    "aSavoir": [
      "Le conseil compétent est celui du lieu de la faculté, ou de l’hôpital où tu exerces tes fonctions hospitalières.",
      "Ta licence t’est envoyée en recommandé avec accusé de réception, ou remise en main propre au siège sur présentation de ta pièce d’identité.",
      "Un changement de coordonnées passe par Mon Espace Médecin ou se fait sur place, jamais par e-mail ni par téléphone."
    ],
    "sources": [
      "https://conseil38.ordre.medecin.fr/licence-de-remplacement",
      "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
      "https://conseil38.ordre.medecin.fr/docteur-junior",
      "https://conseil38.ordre.medecin.fr/contactez-nous",
      "https://conseil38.ordre.medecin.fr/vous-etes-etudiants"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "la-reunion",
    "ville": "La Réunion",
    "aVille": "à La Réunion",
    "region": "Outre-mer",
    "departement": "La Réunion (974)",
    "duDepartement": "de La Réunion",
    "nomConseil": "conseil départemental de l’Ordre des médecins de La Réunion",
    "facs": [
      "Université de La Réunion"
    ],
    "site": "https://conseil974.ordre.medecin.fr/",
    "pageLicence": "https://conseil974.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "inscription.974@ordre.medecin.fr",
    "formulaire": "https://conseil974.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement.pdf",
    "telephone": "02 62 20 11 58",
    "adresse": "Résidence Halley, Hall A, rez-de-chaussée, 4 rue Camille Vergoz, 97400 Saint-Denis",
    "pieces": [
      "Le formulaire de demande rempli et signé, avec en page 3 la phrase « J’atteste sur l’honneur la véracité des déclarations ci-dessus » recopiée à la main",
      "Certificat de scolarité de l’année en cours",
      "Relevé de stage délivré par la faculté",
      "Attestation de l’hôpital précisant ton rattachement",
      "1 photo d’identité",
      "Copie de ta carte d’identité ou de ton passeport en cours de validité"
    ],
    "dateFin": "Jusqu’au 30 novembre de l’année en cours.",
    "delai": null,
    "frais": null,
    "renouvellement": "Chaque année : ton certificat de scolarité de la nouvelle année, la copie d’une pièce d’identité et une photo d’identité récente.",
    "docteurJunior": "La page licence du conseil ne parle pas des docteurs juniors. Ton inscription au tableau spécial se demande sur Mon Espace Médecin (« Inscription Dr Junior »), dans les 3 mois qui suivent ta nomination, puis un rendez-vous avec un conseiller t’est proposé.",
    "disponibilite": null,
    "aSavoir": [
      "Avant chaque remplacement, il te faut aussi l’autorisation du conseil dont dépend le médecin remplacé.",
      "Assure-toi en responsabilité civile professionnelle pour tes remplacements : le conseil le demande.",
      "Aucune licence ni aucun renouvellement au-delà de la 3e année qui suit la durée normale de ton DES (par exemple, pas au-delà de 6 ans pour un DES de médecine générale). Si ta soutenance a été reportée, tu peux être autorisé à remplacer avec une attestation du directeur de l’UFR."
    ],
    "sources": [
      "https://conseil974.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil974.ordre.medecin.fr/docteur-junior",
      "https://conseil974.ordre.medecin.fr/le-secretariat-administratif",
      "https://conseil974.ordre.medecin.fr/contactez-nous",
      "https://conseil974.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "lille",
    "ville": "Lille",
    "aVille": "à Lille",
    "region": "Nord et Normandie",
    "departement": "Nord (59)",
    "duDepartement": "du Nord",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Nord",
    "facs": [
      "Université de Lille",
      "Université catholique de Lille"
    ],
    "site": "https://conseil59.ordre.medecin.fr/",
    "pageLicence": "https://conseil59.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Envoie le questionnaire et les pièces scannées, en un seul envoi, par la messagerie sécurisée de Mon Espace Médecin : la démarche est entièrement dématérialisée.",
    "action": "monespace",
    "email": "licence.59@ordre.medecin.fr",
    "formulaire": "https://conseil59.ordre.medecin.fr/sites/default/files/documents/QUESTIONNAIRE%20DEMANDE%20DE%20LICENCE%20DE%20REMPLACEMENT_1.pdf",
    "telephone": "03 59 54 10 22",
    "adresse": "2, rue de la Collégiale, 59043 Lille Cedex",
    "pieces": [
      "Le questionnaire du conseil du Nord, rempli, avec la phrase « J’atteste sur l’honneur la véracité des déclarations ci-dessus » recopiée à la main, et ta signature précédée de « Lu et approuvé »",
      "Copie recto verso de ta carte d’identité, ou de ton passeport, en cours de validité",
      "1 photo d’identité",
      "Copie de ton diplôme de formation approfondie en sciences médicales (DFASM), ou l’attestation de réussite de la faculté : la mention du 2e cycle sur une attestation de la faculté ne suffit pas",
      "Ton certificat de scolarité de l’année universitaire en cours",
      "Médecine générale : l’attestation de la faculté de tes 3 semestres validés, dont 1 chez le praticien. Autres spécialités : ton relevé de stages (ARS)"
    ],
    "dateFin": "Jusqu’au 30 novembre de chaque année.",
    "delai": "Le conseil t’envoie ta licence par retour d’e-mail « dans les meilleurs délais », sans délai chiffré.",
    "frais": null,
    "renouvellement": "Dès que tu as ton nouveau certificat de scolarité, à l’approche du 30 novembre, envoie par la messagerie de Mon Espace Médecin ce certificat, la copie recto verso de ta pièce d’identité et une photo d’identité scannée.",
    "docteurJunior": "Ton statut de docteur junior ne te dispense pas de la licence pour remplacer. L’inscription au tableau spécial se demande à part, dans les 3 mois qui suivent ta nomination, au conseil du département du CHU qui t’a nommé.",
    "disponibilite": null,
    "aSavoir": [
      "Renomme chaque fichier comme le demande le conseil (« Questionnaire », « Pièce d’identité_recto », « Diplôme FASM »…) et envoie tout en une seule fois.",
      "Thèse soutenue sans le DES : joins une attestation sur l’honneur qui donne la date de ta soutenance. Droit au remords : joins son justificatif pour que ta spécialité soit modifiée.",
      "En cas de difficulté, le conseil répond au 03 59 54 10 22 ; le service des étudiants, à licence.59@ordre.medecin.fr."
    ],
    "sources": [
      "https://conseil59.ordre.medecin.fr/",
      "https://conseil59.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil59.ordre.medecin.fr/sites/default/files/documents/QUESTIONNAIRE%20DEMANDE%20DE%20LICENCE%20DE%20REMPLACEMENT_1.pdf",
      "https://conseil59.ordre.medecin.fr/docteur-junior",
      "https://conseil59.ordre.medecin.fr/enregistrement-des-internes",
      "https://conseil59.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "limoges",
    "ville": "Limoges",
    "aVille": "à Limoges",
    "region": "Centre-Val de Loire et Nouvelle-Aquitaine",
    "departement": "Haute-Vienne (87)",
    "duDepartement": "de la Haute-Vienne",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Haute-Vienne",
    "facs": [
      "Université de Limoges"
    ],
    "site": "https://conseil87.ordre.medecin.fr/",
    "pageLicence": "https://conseil87.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Prends contact avec le secrétariat, puis apporte toutes les pièces au conseil : il te remet ta licence et ton numéro de licence.",
    "action": "courrier",
    "email": "cd.87@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "05 55 77 17 82",
    "adresse": "19 rue Cruveilhier, 87000 Limoges",
    "pieces": [
      "Le questionnaire remis par le conseil, complété",
      "Une attestation de la faculté de médecine de Limoges qui reprend tes semestres validés : seul ce document sera accepté",
      "Un certificat de scolarité pour l’année en cours",
      "Une photocopie de ta carte d’identité, de ton passeport en cours de validité ou de ton livret de famille, certifiée conforme de ta main",
      "2 photos format carte d’identité, ni scannées ni photocopiées"
    ],
    "dateFin": "Jusqu’au « 31 novembre » de l’année en cours selon le conseil, quelle que soit sa date d’émission : cette date n’existe pas, fais-lui confirmer la vraie (sans doute le 30 novembre).",
    "delai": null,
    "frais": null,
    "renouvellement": "Avant la fin de validité, reprends contact avec le secrétariat et fournis ton certificat de scolarité de l’année, avec ton ancienne licence ou une photo d’identité. En année de recherche dans une autre faculté, ajoute l’attestation de la faculté qui le précise.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se demande sur Mon Espace Médecin, dans les 3 mois qui suivent ta nomination, au conseil du département de ton CHU de rattachement.",
    "disponibilite": null,
    "aSavoir": [
      "Adresse-toi au conseil du département de la faculté où tu es principalement inscrit.",
      "Ton numéro de licence doit figurer sur ton contrat et sur la demande d’autorisation de remplacement, que le médecin remplacé fait avant le début.",
      "En médecine générale, la licence ne se renouvelle plus au-delà de six ans après le début du 3e cycle.",
      "Thésé, inscrit au Tableau et encore en cours de DES de chirurgie : tu restes sous le régime des licences jusqu’à ton DES."
    ],
    "sources": [
      "https://conseil87.ordre.medecin.fr/",
      "https://conseil87.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil87.ordre.medecin.fr/etudiants",
      "https://conseil87.ordre.medecin.fr/inscription",
      "https://conseil87.ordre.medecin.fr/contactez-nous",
      "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "lyon",
    "ville": "Lyon",
    "aVille": "à Lyon",
    "region": "Auvergne-Rhône-Alpes",
    "departement": "Rhône (69)",
    "duDepartement": "du Rhône",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Rhône",
    "facs": [
      "Université Claude Bernard Lyon 1 (Lyon Est et Lyon Sud)"
    ],
    "site": "https://conseil69.ordre.medecin.fr/",
    "pageLicence": "https://conseil69.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Envoie ton dossier par courrier, ou remets-le à l’accueil du lundi au vendredi de 9 h à 17 h, en originaux : le conseil refuse toute photocopie, sauf la copie certifiée conforme de ta pièce d’identité qu’il demande.",
    "action": "courrier",
    "email": "remplacement-licence.69@ordre.medecin.fr",
    "formulaire": "https://conseil69.ordre.medecin.fr/sites/default/files/documents/Questionnaire%20demande%20de%20licence%20de%20remplacement.pdf",
    "telephone": "04 72 84 95 60",
    "adresse": "3 rue de la Part-Dieu, 69003 Lyon",
    "pieces": [
      "Le questionnaire rempli, avec la phrase sur l’honneur recopiée à la main et signée",
      "2 photos d’identité récentes et cartonnées (une pour le questionnaire, une pour la licence)",
      "1 copie de ta carte d’identité ou de ton passeport en cours de validité, certifiée conforme à l’original de ta main, datée et signée",
      "L’original de ton certificat de scolarité",
      "Médecine générale : l’attestation originale de la faculté qui dit que tu es inscrit en 3e cycle de médecine générale, que tu as fait 3 semestres dans des services agréés, dont un chez un praticien maître de stage (avec les dates), et ta date de nomination. Autres DES : l’attestation originale et actualisée du coordonnateur interrégional de la spécialité, avec tes semestres, leurs dates et leurs lieux",
      "Autres DES : le relevé individuel actualisé de tes stages, délivré par la faculté, avec les codes des DES de chaque semestre validé"
    ],
    "dateFin": "Jusqu’au 30 novembre : la licence est établie avec ton certificat de scolarité de l’année en cours et vaut jusqu’au 30 novembre de cette même année.",
    "delai": null,
    "frais": null,
    "renouvellement": "Avant le 30 novembre, envoie l’original de ton certificat de scolarité de l’année, l’original de ta licence à renouveler et une nouvelle photo d’identité récente (pas celle de l’ancienne licence).",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se demande à part, sur Mon Espace Médecin, dans les 3 mois qui suivent ta nomination, avec une réunion d’inscription obligatoire.",
    "disponibilite": null,
    "aSavoir": [
      "L’adresse remplacement-licence.69@ordre.medecin.fr sert aux questions : le dossier, lui, part en originaux.",
      "Si tu as soutenu ta thèse et validé tout ton internat, tu dois t’inscrire au Tableau : la licence ne t’est plus délivrée."
    ],
    "sources": [
      "https://conseil69.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil69.ordre.medecin.fr/sites/default/files/documents/Questionnaire%20demande%20de%20licence%20de%20remplacement.pdf",
      "https://conseil69.ordre.medecin.fr/inscription-dr-junior",
      "https://conseil69.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "marseille",
    "ville": "Marseille",
    "aVille": "à Marseille",
    "region": "Provence-Alpes-Côte d’Azur",
    "departement": "Bouches-du-Rhône (13)",
    "duDepartement": "des Bouches-du-Rhône",
    "nomConseil": "conseil départemental de l’Ordre des médecins des Bouches-du-Rhône",
    "facs": [
      "Aix-Marseille Université"
    ],
    "site": "https://conseil13.ordre.medecin.fr/",
    "pageLicence": "https://conseil13.ordre.medecin.fr/demande-dune-licence-de-remplacement",
    "envoi": "Envoie ton dossier par e-mail à cd.13@ordre.medecin.fr, par courrier recommandé avec accusé de réception, ou dépose-le sur place, 555 avenue du Prado.",
    "action": "mail",
    "email": "cd.13@ordre.medecin.fr",
    "formulaire": "https://conseil13.ordre.medecin.fr/sites/default/files/documents/CDOM%20-%20questionnaire%20licence%20remplacement.pdf",
    "telephone": "04 96 10 10 20",
    "adresse": "Ordre des Médecins, 555 Avenue du Prado - CS 10035, 13295 Marseille Cedex 08",
    "pieces": [
      "Le questionnaire de demande, dûment rempli et signé, avec la phrase sur l’honneur recopiée à la main",
      "2 photos d’identité, format 35 × 45 (la check-list du conseil en demande une)",
      "Une photocopie recto verso d’une pièce d’identité qui mentionne ta nationalité (carte d’identité ou passeport en cours de validité)",
      "Une attestation d’inscription en 3e cycle pour l’année en cours (la check-list du conseil demande aussi le certificat de scolarité de l’année)",
      "Une attestation sur l’honneur qu’aucune instance pouvant donner lieu à condamnation n’est en cours contre toi",
      "Une fiche de situation universitaire de la faculté qui précise tes semestres validés (de moins de 3 mois, selon la check-list)",
      "Facultatif : une attestation qui autorise le conseil à donner tes coordonnées aux médecins qui cherchent un remplaçant"
    ],
    "dateFin": "Jusqu’au 30 novembre de l’année universitaire : elle vaut à partir de la réception de ton dossier complet.",
    "delai": null,
    "frais": null,
    "renouvellement": "Ta licence se renouvelle chaque année, avec les mêmes pièces que la première demande.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se fait au conseil du département de ton CHU de rattachement, sur Mon Espace Médecin, et se reconduit chaque année.",
    "disponibilite": null,
    "aSavoir": [
      "Tu dois avoir terminé et validé le dernier stage nécessaire avant ta première demande.",
      "Une fois éditée et signée, ta licence t’est envoyée sur la messagerie sécurisée de Mon Espace Médecin.",
      "Tu ne peux remplacer que dans la spécialité de ton DES.",
      "Le conseil publie un modèle pour chaque attestation (inscription en 3e cycle, situation universitaire, non-condamnation, coordonnées) sur sa page licence."
    ],
    "sources": [
      "https://conseil13.ordre.medecin.fr/demande-dune-licence-de-remplacement",
      "https://conseil13.ordre.medecin.fr/sites/default/files/documents/Check%20List%20-%20Licence%20de%20remplacement.pdf",
      "https://conseil13.ordre.medecin.fr/sites/default/files/documents/CDOM%20-%20questionnaire%20licence%20remplacement.pdf",
      "https://conseil13.ordre.medecin.fr/docteur-junior",
      "https://conseil13.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03",
    "renouvellementParMail": true
  },
  {
    "slug": "montpellier",
    "ville": "Montpellier",
    "aVille": "à Montpellier",
    "region": "Occitanie",
    "departement": "Hérault (34)",
    "duDepartement": "de l’Hérault",
    "nomConseil": "conseil départemental de l’Ordre des médecins de l’Hérault",
    "facs": [
      "Faculté de médecine Montpellier-Nîmes"
    ],
    "site": "https://conseil34.ordre.medecin.fr/",
    "pageLicence": "https://conseil34.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Envoie ton dossier par e-mail à cd.34@ordre.medecin.fr, ou dépose-le au siège du conseil.",
    "action": "mail",
    "email": "cd.34@ordre.medecin.fr",
    "formulaire": "https://conseil34.ordre.medecin.fr/sites/default/files/documents/questionnaire%20de%20DEMANDE%20DE%20LICENCE%20DE%20REMPLACEMENT.pdf",
    "telephone": "04 67 15 66 70",
    "adresse": "285 rue Alfred Nobel, 34000 Montpellier",
    "pieces": [
      "Le questionnaire du conseil, rempli, avec la phrase « J’atteste sur l’honneur que les déclarations ci-dessus sont conformes à la vérité » recopiée à la main et signée",
      "Une photo d’identité",
      "Une photocopie d’une pièce d’identité",
      "Le relevé des semestres de stage validés, délivré par la faculté de médecine",
      "Ton certificat de scolarité de l’année en cours"
    ],
    "dateFin": null,
    "delai": "Le conseil te délivre ta licence « dans les meilleurs délais », sans délai chiffré.",
    "frais": null,
    "renouvellement": "Joins au questionnaire une photo d’identité, ton certificat de scolarité de l’année et l’original de ton ancienne licence, qui se dépose au siège ou s’envoie par courrier.",
    "docteurJunior": null,
    "disponibilite": null,
    "aSavoir": [
      "Le questionnaire te demande si tu veux apparaître dans le fichier des médecins remplaçants du conseil.",
      "Le questionnaire rappelle que tu disposes de trois ans au plus au-delà de la durée normale de ton 3e cycle pour obtenir une licence."
    ],
    "sources": [
      "https://conseil34.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil34.ordre.medecin.fr/sites/default/files/documents/questionnaire%20de%20DEMANDE%20DE%20LICENCE%20DE%20REMPLACEMENT.pdf",
      "https://conseil34.ordre.medecin.fr/docteur-junior",
      "https://conseil34.ordre.medecin.fr/les-remplacements",
      "https://conseil34.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "nancy",
    "ville": "Nancy",
    "aVille": "à Nancy",
    "region": "Grand Est et Bourgogne-Franche-Comté",
    "departement": "Meurthe-et-Moselle (54)",
    "duDepartement": "de la Meurthe-et-Moselle",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Meurthe-et-Moselle",
    "facs": [
      "Université de Lorraine"
    ],
    "site": "https://conseil54.ordre.medecin.fr/",
    "pageLicence": "https://conseil54.ordre.medecin.fr/remplacements",
    "envoi": "Envoie ton dossier par courrier (aucun dossier n’est accepté par e-mail), puis prends le rendez-vous obligatoire au 03 83 40 35 01 : ta licence t’est remise à l’issue de l’entretien.",
    "action": "courrier",
    "email": "cd.54@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "03 83 40 35 01",
    "adresse": "CDOM 4 allée de Saint-Cloud, 54600 Villers-lès-Nancy",
    "pieces": [
      "Le questionnaire du Conseil national",
      "Ton relevé de stages, à demander à la faculté de médecine de Nancy",
      "Une copie recto verso de ta carte d’identité, ou une copie de ton passeport, en cours de validité",
      "Ton certificat de scolarité de la faculté de médecine de Nancy pour l’année universitaire en cours",
      "2 photos format d’identité",
      "Une attestation de validation du 2e cycle des études médicales en France ou dans un État européen"
    ],
    "dateFin": "Le conseil écrit qu’elle est valable pendant un an, sans donner de date de fin.",
    "delai": null,
    "frais": null,
    "renouvellement": "Envoie le questionnaire du Conseil national, une photo d’identité et ton certificat de scolarité de la faculté de médecine de Nancy pour l’année en cours. La date du renouvellement n’est pas publiée.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se demande sur Mon Espace Médecin, puis par une visite obligatoire à un membre du conseil.",
    "disponibilite": null,
    "aSavoir": [
      "Aucune licence ni aucun renouvellement au-delà de la 3e année qui suit la durée normale de ton DES (au-delà de 6 ans en médecine générale).",
      "Quand tu remplaces : immatriculation à l’Urssaf dans les 8 jours qui suivent le début de ton activité, et assurance en responsabilité civile professionnelle."
    ],
    "sources": [
      "https://conseil54.ordre.medecin.fr/remplacements",
      "https://conseil54.ordre.medecin.fr/etudiants",
      "https://conseil54.ordre.medecin.fr/docteurs-juniors",
      "https://conseil54.ordre.medecin.fr/contactez-nous",
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/meurthe-et-moselle"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "nantes",
    "ville": "Nantes",
    "aVille": "à Nantes",
    "region": "Bretagne et Pays de la Loire",
    "departement": "Loire-Atlantique (44)",
    "duDepartement": "de la Loire-Atlantique",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Loire-Atlantique",
    "facs": [
      "Nantes Université"
    ],
    "site": "https://www.cdm44.org",
    "pageLicence": "https://www.cdm44.org/demande-de-licence-de-remplacement",
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.44@ordre.medecin.fr",
    "formulaire": "https://www.cdm44.org/media/document/Premiere%20Demande%20de%20licence%20de%20remplacement.pdf",
    "telephone": "02 40 20 18 50",
    "adresse": "8 Rue du Cherche Midi 44200 Nantes",
    "pieces": [
      "Le questionnaire de demande : réponds à chaque question, et recopie à la main l’attestation sur l’honneur avant la signature et la date",
      "2 photos d’identité",
      "Photocopie recto verso de ta carte d’identité, ou de ton passeport, en cours de validité",
      "Ton certificat de scolarité de l’année universitaire en cours",
      "Ton relevé de stages, à demander au département de médecine générale de la faculté de médecine de Nantes (médecine générale) ou à la direction des affaires médicales du CHU de Nantes (autres spécialités)"
    ],
    "dateFin": "Jusqu’au 30 novembre de l’année en cours.",
    "delai": null,
    "frais": null,
    "renouvellement": "Médecine générale : des photos d’identité, ton certificat de scolarité de l’année et la copie recto verso de ta pièce d’identité. Autres spécialités : 1 photo, les deux mêmes pièces et ton relevé de stages de la direction des affaires médicales du CHU de Nantes.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se demande en ligne sur Mon Espace Médecin dans les 3 mois qui suivent ta nomination, puis par un rendez-vous avec un conseiller ordinal ; elle se reconduit chaque année.",
    "disponibilite": null,
    "aSavoir": [
      "Mets à jour tes coordonnées (adresse, e-mail, téléphone) dans Mon Espace Médecin, à la première demande comme au renouvellement.",
      "La licence est délivrée par le conseil du lieu de ta faculté ; un article plus ancien du conseil cite aussi celui de l’établissement où tu fais tes stages.",
      "Le conseil ne prolonge pas exceptionnellement une licence qui arrive à échéance, sauf si la faculté a reporté ta soutenance de thèse : il faut alors une attestation du directeur de l’UFR.",
      "D’anciens articles du site parlent du 15 novembre : la liste actuelle des pièces dit 30 novembre."
    ],
    "sources": [
      "https://www.cdm44.org/demande-de-licence-de-remplacement",
      "https://www.cdm44.org/media/document/Documents%20%C3%A0%20fournir%20pour%20Licence%20de%20remplacement.pdf",
      "https://www.cdm44.org/media/document/Premiere%20Demande%20de%20licence%20de%20remplacement.pdf",
      "https://www.cdm44.org/dr-junior",
      "https://www.cdm44.org/media/document/Inscription%20Dr%20JUNIOR%20.pdf",
      "https://www.cdm44.org/contact",
      "https://www.cdm44.org/c-est-la-rentree-pensez-a-la-licence-de-remplacement",
      "https://www.cdm44.org/la-prolongation-dune-licence-de-remplacement-arrivant-a-echeance-peut-elle-etre-accordee-a-un-etudiant-par-le-conseil-departemental-ij",
      "https://www.cdm44.org/rappel-sur-les-conditions-de-remplacement-dun-etudiant-en-medecine-ij",
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/loire-atlantique"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "nice",
    "ville": "Nice",
    "aVille": "à Nice",
    "region": "Provence-Alpes-Côte d’Azur",
    "departement": "Alpes-Maritimes (06)",
    "duDepartement": "des Alpes-Maritimes",
    "nomConseil": "conseil départemental de l’Ordre des médecins des Alpes-Maritimes",
    "facs": [
      "Université Côte d’Azur"
    ],
    "site": "https://conseil06.ordre.medecin.fr/",
    "pageLicence": "https://conseil06.ordre.medecin.fr/premiere-licence-de-remplacement",
    "envoi": "Envoie les pièces par e-mail à cd.06@ordre.medecin.fr, et les photos par courrier ou dans la boîte aux lettres du conseil ; il te recontacte ensuite pour fixer un rendez-vous.",
    "action": "mail",
    "email": "cd.06@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "04 93 81 78 78",
    "adresse": "Villa Armenonville, 20 avenue des Fleurs, 06000 Nice",
    "pieces": [
      "Le questionnaire",
      "Ta carte d’identité recto verso, ou ton passeport",
      "L’attestation de stages validés, qui précise le nombre de semestres hospitaliers dans la spécialité, signée par le coordonnateur du DES et la faculté de médecine de Nice",
      "L’attestation de réussite au diplôme de 2e cycle des études médicales en France, ou ce diplôme, ou un diplôme équivalent d’un État de l’Union européenne",
      "Un justificatif d’inscription en 3e cycle pour l’année universitaire en cours : attestation d’inscription, copie de ta carte d’étudiant ou certificat de scolarité",
      "5 « vraies » photos d’identité, par courrier ou dans la boîte aux lettres du conseil (pas par e-mail)",
      "1 CV"
    ],
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": "Oui : le conseil écrit qu’un interne, ou un docteur junior inscrit au tableau spécial, peut remplacer avec une licence. L’inscription au tableau spécial vaut un an et se reconduit chaque année en envoyant le certificat de scolarité de l’année.",
    "disponibilite": "En disponibilité, la décision du directeur de ton CHR de rattachement qui te met en disponibilité, avec son motif, vaut justificatif d’inscription en 3e cycle.",
    "aSavoir": [],
    "sources": [
      "https://conseil06.ordre.medecin.fr/premiere-licence-de-remplacement",
      "https://conseil06.ordre.medecin.fr/dr-junior",
      "https://conseil06.ordre.medecin.fr/etudiant",
      "https://conseil06.ordre.medecin.fr/contactez-nous",
      "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "nimes",
    "ville": "Nîmes",
    "aVille": "à Nîmes",
    "region": "Occitanie",
    "departement": "Gard (30)",
    "duDepartement": "du Gard",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Gard",
    "facs": [
      "Faculté de médecine Montpellier-Nîmes (site de Nîmes)"
    ],
    "site": "https://conseil30.ordre.medecin.fr/",
    "pageLicence": "https://conseil30.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.30@ordre.medecin.fr",
    "formulaire": "https://conseil30.ordre.medecin.fr/sites/default/files/documents/Formulaire%20de%20demande%20de%20licence%20de%20remplacement.pdf",
    "telephone": "04 66 04 91 13",
    "adresse": "MPLS - 85 allée Norbert Wiener, 30000 Nîmes",
    "pieces": null,
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se demande au conseil du département de ton CHU de rattachement, entièrement en ligne sur Mon Espace Médecin.",
    "disponibilite": null,
    "aSavoir": [
      "Le conseil du Gard dit que la demande va au conseil du ressort de ta faculté ou du CHU où tu exerces : en poste au CHU de Nîmes, tu peux donc t’adresser à lui ; le conseil de l’Hérault peut aussi te la délivrer. Fais-le confirmer au 04 66 04 91 13.",
      "Le conseil ne publie pas sa démarche en ligne : appelle-le avant d’envoyer ton dossier.",
      "Un interne ou un docteur junior ne peut pas remplacer dans l’établissement où il est en stage : un maître de stage ne peut pas se faire remplacer par l’interne qu’il accueille."
    ],
    "sources": [
      "https://conseil30.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil30.ordre.medecin.fr/remplacer-avant-sa-these",
      "https://conseil30.ordre.medecin.fr/sites/default/files/documents/Formulaire%20de%20demande%20de%20licence%20de%20remplacement.pdf",
      "https://conseil30.ordre.medecin.fr/docteur-junior",
      "https://conseil30.ordre.medecin.fr/jeunes-medecins",
      "https://conseil30.ordre.medecin.fr/contactez-nous",
      "https://conseil30.ordre.medecin.fr/sites/default/files/documents/Remplacement%20%C3%A9tudiant%203%C3%A8me%20cycle%20et%20lieu%20de%20stage.pdf",
      "https://www.conseil-national.medecin.fr/etudiant-interne-docteur-junior/linterne-docteur-junior-remplacant"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "paris",
    "ville": "Paris",
    "aVille": "à Paris",
    "region": "Île-de-France",
    "departement": "Paris (75)",
    "duDepartement": "de Paris",
    "nomConseil": "conseil départemental de la Ville de Paris de l’Ordre des médecins",
    "facs": [
      "Université Paris Cité",
      "Sorbonne Université"
    ],
    "site": "https://conseil75.ordre.medecin.fr/",
    "pageLicence": "https://conseil75.ordre.medecin.fr/le-remplacant-interne-et-docteur-junior",
    "envoi": "Envoie ton dossier papier par la poste, et seulement par la poste : les fiches de pièces du conseil l’écrivent en tête.",
    "action": "courrier",
    "email": "cd.75@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "01 44 43 47 00",
    "adresse": "105 boulevard Pereire, 75017 Paris",
    "pieces": [
      "Le questionnaire, rempli et signé, avec la phrase « J’atteste sur l’honneur la véracité des déclarations ci-dessus » recopiée à la main",
      "Copie de ta carte d’identité (recto verso) ou de ton passeport en cours de validité, ou de ton livret de famille portant ton nom marital, certifiée conforme de ta main, datée et signée",
      "2 photos d’identité, ton nom et ton prénom au dos",
      "Certificat de scolarité : pas de copie de la carte électronique « Étudiant de Paris »",
      "Relevé individuel des stages, délivré par le bureau des internes de l’AP-HP ou par ta faculté : semestres accomplis avec dates et lieux, et date de nomination au concours de l’internat",
      "Certificat de validation du DCEM4 (diplôme ou attestation de réussite de fin de 2e cycle) : l’attestation du CNG ne suffit pas",
      "Fiche « autre spécialité » (hors médecine libérale) : en plus, l’attestation de ton enseignant coordonnateur détaillant les semestres validés dans la discipline",
      "Droit au remords : l’attestation qui le justifie",
      "En master ou en disponibilité : l’arrêté de mise en disponibilité délivré par l’AP-HP, en plus du certificat de scolarité",
      "Diplôme européen : des pièces complémentaires te seront demandées"
    ],
    "dateFin": "Le conseil écrit qu’elle est valable pendant un an, sans donner de date de fin.",
    "delai": null,
    "frais": null,
    "renouvellement": "Chaque année, si tu prouves que tu poursuis tes études, dans la limite de la durée réglementaire. Envoie le questionnaire rempli et signé, 1 photo d’identité et ton certificat de scolarité (en master ou en disponibilité, l’arrêté de l’AP-HP en plus).",
    "docteurJunior": "Interne ou docteur junior inscrit au tableau spécial, tu peux obtenir la licence. L’inscription au tableau spécial se fait au conseil du département de ton CHU de rattachement.",
    "disponibilite": "En master ou en disponibilité, tu peux la demander : joins l’arrêté de mise en disponibilité délivré par l’AP-HP, en plus du certificat de scolarité.",
    "aSavoir": [
      "Le conseil de Paris écrit qu’il ne délivre la licence qu’aux étudiants inscrits dans les facultés Paris V, Paris VI et Paris VII.",
      "Sa page propose deux fiches de pièces, « médecine libérale » et « autre spécialité » : prends celle de ta discipline.",
      "Ces fiches sont datées 2023-2024 : demande au conseil si la liste a changé avant d’envoyer.",
      "Les fiches de pièces du conseil donnent en tête un autre numéro, le 01 44 43 15 02."
    ],
    "sources": [
      "https://conseil75.ordre.medecin.fr/le-remplacant-interne-et-docteur-junior",
      "https://conseil75.ordre.medecin.fr/sites/default/files/documents/LICENCE%20DE%20REMPLACEMENT%20MEDECINE%20LIBERALE%20%282023-2024%29.pdf",
      "https://conseil75.ordre.medecin.fr/sites/default/files/documents/LICENCE%20DE%20REMPLACEMENT%20SPECIALITE%20%282023-2024%29.pdf",
      "https://conseil75.ordre.medecin.fr/contactez-nous",
      "https://conseil75.ordre.medecin.fr/docteur-junior"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "guadeloupe",
    "ville": "Pointe-à-Pitre (Guadeloupe)",
    "aVille": "en Guadeloupe",
    "region": "Outre-mer",
    "departement": "Guadeloupe (971)",
    "duDepartement": "de la Guadeloupe",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Guadeloupe",
    "facs": [
      "Université des Antilles"
    ],
    "site": "https://conseil971.ordre.medecin.fr/",
    "pageLicence": null,
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.971@ordre.medecin.fr",
    "formulaire": null,
    "telephone": "05 90 82 31 07",
    "adresse": "Espace Rocade, 97139 Les Abymes",
    "pieces": null,
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": null,
    "disponibilite": null,
    "aSavoir": [
      "Le conseil ne publie pas sa démarche en ligne : appelle-le avant d’envoyer ton dossier.",
      "Ni le conseil de Guadeloupe ni celui de Martinique ne disent s’ils délivrent la licence aux internes des Antilles. La règle nationale : en priorité le conseil du lieu de ta faculté (l’UFR Santé a son siège en Guadeloupe), ou celui du CHU où tu exerces. Appelle avant d’envoyer ton dossier."
    ],
    "sources": [
      "https://conseil971.ordre.medecin.fr/",
      "https://conseil971.ordre.medecin.fr/contactez-nous",
      "https://conseil971.ordre.medecin.fr/sites/default/files/documents/fiche_infos_utiles_2025.pdf",
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/guadeloupe",
      "https://www.conseil-national.medecin.fr/etudiant-interne-docteur-junior/linterne-docteur-junior-remplacant",
      "https://www2.univ-antilles.fr/sites/default/files/medias/deliberation_2023_18_organisation_2eme_cycle_medecine_modalites_cc.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "poitiers",
    "ville": "Poitiers",
    "aVille": "à Poitiers",
    "region": "Centre-Val de Loire et Nouvelle-Aquitaine",
    "departement": "Vienne (86)",
    "duDepartement": "de la Vienne",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Vienne",
    "facs": [
      "Université de Poitiers"
    ],
    "site": "https://conseil86.ordre.medecin.fr/",
    "pageLicence": "https://conseil86.ordre.medecin.fr/licences",
    "envoi": "Appelle le 05 49 61 61 00 pour fixer un entretien avec un conseiller ordinal : il est obligatoire pour une première licence.",
    "action": "rdv",
    "email": "cd.86@ordre.medecin.fr",
    "formulaire": null,
    "telephone": "05 49 61 61 00",
    "adresse": "14 rue de Beaupré, 86280 Saint-Benoît",
    "pieces": [
      "Le questionnaire de demande de licence, à remplir",
      "Ta pièce d’identité en cours de validité, et sa photocopie",
      "2 photos d’identité",
      "Un justificatif de la date de validation de ton 2e cycle et de la date du concours de l’internat (diplôme ou notification du CNG)",
      "Un certificat de la faculté, daté, signé et tamponné, qui valide tes semestres, avec les dates, le nom des chefs de service et celui des établissements (contacte la faculté avant de le retirer, pour qu’il soit signé)",
      "Ton certificat de scolarité de l’année universitaire en cours"
    ],
    "dateFin": "Jusqu’au 31 octobre, fin de l’année universitaire de référence, quelle que soit la date de délivrance (date publiée par le conseil : à lui faire confirmer).",
    "delai": null,
    "frais": null,
    "renouvellement": "Dépose ou envoie par la poste une demande écrite de renouvellement (en précisant si ton adresse a changé), 1 photo d’identité et ton certificat de scolarité de l’année. Garde ton ancienne licence, qui pourra t’être demandée.",
    "docteurJunior": null,
    "disponibilite": "Tes années de disponibilité comptent dans le délai maximal : aucune licence ni aucun renouvellement au-delà de la 3e année qui suit la durée normale de ton 3e cycle.",
    "aSavoir": [
      "Le lien du questionnaire sur le site du conseil ne fonctionne pas (relevé du 3 décembre 2026) : demande-le au conseil.",
      "La licence est délivrée par le conseil du lieu de la faculté où tu es inscrit pour l’année en cours, mais tous les conseils départementaux peuvent la remettre.",
      "Garde l’original de ta licence : le conseil ne délivre pas de duplicata.",
      "Thèse reportée : tu peux être autorisé à remplacer en justifiant ce report par une attestation du directeur de l’UFR."
    ],
    "sources": [
      "https://conseil86.ordre.medecin.fr/",
      "https://conseil86.ordre.medecin.fr/licences",
      "https://conseil86.ordre.medecin.fr/renouvellement-de-la-licence",
      "https://conseil86.ordre.medecin.fr/remplacements",
      "https://conseil86.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "reims",
    "ville": "Reims",
    "aVille": "à Reims",
    "region": "Grand Est et Bourgogne-Franche-Comté",
    "departement": "Marne (51)",
    "duDepartement": "de la Marne",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Marne",
    "facs": [
      "Université de Reims Champagne-Ardenne"
    ],
    "site": "https://conseil51.ordre.medecin.fr/",
    "pageLicence": "https://conseil51.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Prends contact avec le secrétariat, puis apporte toutes les pièces au conseil : il te remet ta licence et ton numéro de licence.",
    "action": "courrier",
    "email": "cd.51@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "03 26 06 52 33",
    "adresse": "3 rue de la Potière, 51450 Bétheny",
    "pieces": [
      "Le questionnaire remis par le conseil, complété",
      "Une attestation de la faculté de médecine de Reims qui reprend tes semestres validés : seul ce document sera accepté",
      "Un certificat de scolarité pour l’année en cours (la faculté l’authentifiera)",
      "Une photocopie recto verso de ta carte d’identité, de ton passeport en cours de validité ou de ton livret de famille, avec la mention « copie certifiée conforme à l’original le… », la date et ta signature",
      "Une photo d’identité au format JPG",
      "Une copie de ton diplôme de 2e cycle (DFASM)"
    ],
    "dateFin": "Jusqu’au 30 novembre de l’année en cours, quelle que soit sa date d’émission.",
    "delai": null,
    "frais": null,
    "renouvellement": "Avant la fin de validité, reprends contact avec le secrétariat et fournis ton certificat de scolarité de l’année, avec ton ancienne licence ou une photo d’identité. En année de recherche dans une autre faculté, ajoute l’attestation de la faculté qui le précise.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se demande sur Mon Espace Médecin dans les 3 mois qui suivent ta nomination, puis par une réunion d’inscription obligatoire.",
    "disponibilite": null,
    "aSavoir": [
      "Adresse-toi au conseil du département de la faculté où tu es principalement inscrit.",
      "Ton numéro de licence doit figurer sur ton contrat et sur la demande d’autorisation de remplacement.",
      "En médecine générale, la licence ne se renouvelle plus au-delà de six ans après le début du 3e cycle.",
      "Thésé et inscrit au Tableau, tu n’as plus besoin de licence, sauf si tu es encore en cours de DES de chirurgie.",
      "Le conseil publie deux numéros : le 03 26 06 52 33 et le 03 26 09 04 37."
    ],
    "sources": [
      "https://conseil51.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil51.ordre.medecin.fr/inscription-dr-junior",
      "https://conseil51.ordre.medecin.fr/contactez-nous",
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/marne"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "rennes",
    "ville": "Rennes",
    "aVille": "à Rennes",
    "region": "Bretagne et Pays de la Loire",
    "departement": "Ille-et-Vilaine (35)",
    "duDepartement": "d’Ille-et-Vilaine",
    "nomConseil": "conseil départemental de l’Ordre des médecins d’Ille-et-Vilaine",
    "facs": [
      "Université de Rennes"
    ],
    "site": "https://conseil35.ordre.medecin.fr/",
    "pageLicence": "https://conseil35.ordre.medecin.fr/licence-de-remplacement",
    "envoi": "Le conseil demande de lui « retourner » le questionnaire complété et signé, sans préciser comment : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.35@ordre.medecin.fr",
    "formulaire": "https://conseil35.ordre.medecin.fr/sites/default/files/documents/QUESTIONNAIRE%20licence_de_remplacement.pdf",
    "telephone": "02 99 67 45 45",
    "adresse": "4 Cours Raphaël Binet - CS 96551 - 35065 RENNES CEDEX",
    "pieces": [
      "Le questionnaire de demande, complété et signé, avec l’attestation sur l’honneur recopiée à la main",
      "2 photos d’identité, format 3,4 × 4,5 cm",
      "La photocopie recto verso de ta carte d’identité ou de ton passeport en cours de validité",
      "Ton certificat de scolarité de l’année universitaire en cours",
      "Médecine générale : le tableau de la faculté de Rennes qui prouve au moins 3 semestres validés, dont un chez le praticien généraliste agréé, maître de stage. Autres spécialités : le tableau de la faculté qui précise tes semestres spécifiques, en service agréé (avec la spécialité) et libres"
    ],
    "dateFin": "Jusqu’au 30 novembre de l’année en cours.",
    "delai": null,
    "frais": null,
    "renouvellement": "Envoie une photo d’identité et ton certificat de scolarité de l’année, en médecine générale comme dans toutes les spécialités ; tu peux les envoyer par e-mail à cd.35@ordre.medecin.fr.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se demande en ligne sur Mon Espace Médecin, au conseil du département de ton CHU de rattachement, avec un entretien obligatoire ; elle se reconduit chaque année.",
    "disponibilite": null,
    "aSavoir": [],
    "sources": [
      "https://conseil35.ordre.medecin.fr/licence-de-remplacement",
      "https://conseil35.ordre.medecin.fr/sites/default/files/documents/QUESTIONNAIRE%20licence_de_remplacement.pdf",
      "https://conseil35.ordre.medecin.fr/docteur-junior",
      "https://conseil35.ordre.medecin.fr/espace-etudiant-interne-dr-junior",
      "https://conseil35.ordre.medecin.fr/nous-contacter"
    ],
    "verifieLe": "2026-12-03",
    "renouvellementParMail": true
  },
  {
    "slug": "rouen",
    "ville": "Rouen",
    "aVille": "à Rouen",
    "region": "Nord et Normandie",
    "departement": "Seine-Maritime (76)",
    "duDepartement": "de la Seine-Maritime",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Seine-Maritime",
    "facs": [
      "Université de Rouen Normandie"
    ],
    "site": "https://conseil76.ordre.medecin.fr/",
    "pageLicence": "https://conseil76.ordre.medecin.fr/remplacementsinscriptions",
    "envoi": "Envoie ta demande par la messagerie sécurisée de Mon Espace Médecin ; en cas de difficulté seulement, à licencederemplacement.76@ordre.medecin.fr.",
    "action": "monespace",
    "email": "licencederemplacement.76@ordre.medecin.fr",
    "formulaire": "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf",
    "telephone": "02 35 71 02 18",
    "adresse": "44, rue Jeanne d’Arc, BP 135, 76002 Rouen",
    "pieces": [
      "Le questionnaire, dûment rempli",
      "Une attestation de la faculté ou de l’ARS qui valide tes semestres",
      "Ton certificat de scolarité de la faculté pour l’année universitaire en cours",
      "Copie recto verso de ta carte d’identité, ou copie de ton passeport, en cours de validité",
      "2 photos d’identité"
    ],
    "dateFin": "Jusqu’au 30 novembre de chaque année : fais-la renouveler pour chaque année universitaire.",
    "delai": null,
    "frais": null,
    "renouvellement": "Envoie par la messagerie de Mon Espace Médecin le questionnaire rempli, une photo, ton certificat de scolarité de l’année et ton ancienne licence.",
    "docteurJunior": "Docteur junior, tu dois demander une licence pour remplacer, et tu ne peux pas remplacer sur ton lieu de stage. L’inscription au tableau spécial se demande à part, dans les 3 mois qui suivent ta nomination.",
    "disponibilite": null,
    "aSavoir": [
      "Tu ne peux remplacer que dans la spécialité du DES que tu poursuis.",
      "Remplacement salarié : c’est à toi de communiquer le contrat au conseil avant le début, et il ne peut pas dépasser 3 mois.",
      "Avant de remplacer : immatriculation à l’Urssaf et assurance en responsabilité civile professionnelle."
    ],
    "sources": [
      "https://conseil76.ordre.medecin.fr/",
      "https://conseil76.ordre.medecin.fr/remplacementsinscriptions",
      "https://www.conseil-national.medecin.fr/sites/default/files/demande_de_licence_de_remplacement.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "saint-etienne",
    "ville": "Saint-Étienne",
    "aVille": "à Saint-Étienne",
    "region": "Auvergne-Rhône-Alpes",
    "departement": "Loire (42)",
    "duDepartement": "de la Loire",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Loire",
    "facs": [
      "Université Jean Monnet Saint-Étienne"
    ],
    "site": "https://conseil42.ordre.medecin.fr/",
    "pageLicence": "https://conseil42.ordre.medecin.fr/formalites",
    "envoi": "Prends rendez-vous au secrétariat au 04 77 59 11 11 : tes pièces sont collectées et vérifiées lors de ce rendez-vous.",
    "action": "rdv",
    "email": "cd.42@ordre.medecin.fr",
    "formulaire": "https://conseil42.ordre.medecin.fr/sites/default/files/documents/Questionnaire%20demande%20licence%20de%20remplacement.pdf",
    "telephone": "04 77 59 11 11",
    "adresse": "8 rue de l’Artisanat, 42270 Saint-Priest-en-Jarez",
    "pieces": [
      "Le formulaire de demande, complété, avec la phrase sur l’honneur recopiée à la main et signée",
      "L’original de l’attestation de la faculté de médecine de Saint-Étienne qui mentionne la validation de tes semestres",
      "2 photos d’identité identiques, format 35 × 45 mm",
      "Copie de ton certificat de scolarité de l’année universitaire en cours",
      "Copie recto verso de ta carte d’identité ou de ton passeport en cours de validité"
    ],
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": "Envoie par courrier postal l’original de ta licence périmée et ton certificat de scolarité de l’année universitaire en cours.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se fait en ligne sur Mon Espace Médecin, puis par un entretien confraternel avec le conseiller rapporteur.",
    "disponibilite": null,
    "aSavoir": [
      "Depuis le 1er mai 2026, le conseil n’accepte plus de remplacement déclaré sur papier : il se déclare sur Mon Espace Médecin, dans « Mon dossier ordinal », module « Remplacement ».",
      "2e cycle validé dans un autre pays de l’Union européenne ou de l’Espace économique européen : le conseil demande en plus une copie de ton titre de formation de base, traduit en français, et l’attestation de conformité à l’article 24 de la directive 2005/36/CE."
    ],
    "sources": [
      "https://conseil42.ordre.medecin.fr/",
      "https://conseil42.ordre.medecin.fr/formalites",
      "https://conseil42.ordre.medecin.fr/sites/default/files/documents/Formalit%C3%A9s%20Licence%20de%20remplacement.pdf",
      "https://conseil42.ordre.medecin.fr/sites/default/files/documents/Questionnaire%20demande%20licence%20de%20remplacement.pdf",
      "https://conseil42.ordre.medecin.fr/contactez-nous"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "strasbourg",
    "ville": "Strasbourg",
    "aVille": "à Strasbourg",
    "region": "Grand Est et Bourgogne-Franche-Comté",
    "departement": "Bas-Rhin (67)",
    "duDepartement": "du Bas-Rhin",
    "nomConseil": "conseil départemental de l’Ordre des médecins du Bas-Rhin",
    "facs": [
      "Université de Strasbourg"
    ],
    "site": "https://www.conseil-departemental-67-medecin.fr/",
    "pageLicence": null,
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.67@ordre.medecin.fr",
    "formulaire": null,
    "telephone": "03 88 61 56 12",
    "adresse": "57 rue du Général Offenstein CS 60077, 67024 STRASBOURG Cedex",
    "pieces": null,
    "dateFin": null,
    "delai": null,
    "frais": null,
    "renouvellement": null,
    "docteurJunior": "Ton statut de docteur junior ne te dispense pas de la licence pour remplacer. L’inscription au tableau spécial se demande à part, sur Mon Espace Médecin, dans les 3 mois qui suivent ta nomination, au conseil du département de ton CHU de rattachement.",
    "disponibilite": null,
    "aSavoir": [
      "Le conseil ne publie pas sa démarche en ligne : appelle-le avant d’envoyer ton dossier.",
      "Interne des hôpitaux, tu dois aussi demander l’autorisation de l’administration hospitalière pour remplacer."
    ],
    "sources": [
      "https://www.conseil-departemental-67-medecin.fr/",
      "https://www.conseil-departemental-67-medecin.fr/medecins/remplacant/",
      "https://www.conseil-departemental-67-medecin.fr/medecins/docteur-junior/",
      "https://www.conseil-departemental-67-medecin.fr/contactez-nous/",
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/bas-rhin"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "toulouse",
    "ville": "Toulouse",
    "aVille": "à Toulouse",
    "region": "Occitanie",
    "departement": "Haute-Garonne (31)",
    "duDepartement": "de la Haute-Garonne",
    "nomConseil": "conseil départemental de l’Ordre des médecins de la Haute-Garonne",
    "facs": [
      "Université de Toulouse, faculté de santé (Purpan et Rangueil)"
    ],
    "site": "https://conseil31.ordre.medecin.fr/",
    "pageLicence": "https://conseil31.ordre.medecin.fr/premiere-demande-de-licence-de-remplacement",
    "envoi": "Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant.",
    "action": "page",
    "email": "cd.31@ordre.medecin.fr",
    "formulaire": "https://conseil31.ordre.medecin.fr/sites/default/files/documents/FORMULAIRE%20DEMANDE%20DE%20LICENCE.pdf",
    "telephone": "05 62 71 65 50",
    "adresse": "9 avenue Jean Gonord, 31500 Toulouse",
    "pieces": [
      "Le questionnaire, dûment complété, avec la phrase sur l’honneur recopiée à la main et signée",
      "Photocopie de ta carte d’étudiant de la faculté de médecine de Toulouse avec la mention d’inscription en 3e cycle, ou photocopie de ton certificat de scolarité",
      "L’attestation de la faculté qui indique tes semestres validés : 3 en médecine générale, dont celui chez le praticien généraliste agréé ; pour les autres DES, le détail des semestres dans les services agréés, avec leurs dates et leurs lieux, certifié par l’enseignant coordonnateur ou le service du 3e cycle",
      "1 photo d’identité",
      "Photocopie de ta carte d’identité ou de ton passeport en cours de validité"
    ],
    "dateFin": "Jusqu’au 30 novembre, quelle que soit la date de délivrance ; elle vaut sur tout le territoire national et en outre-mer.",
    "delai": null,
    "frais": null,
    "renouvellement": "Envoie par e-mail ou par courrier ton ancienne licence, en précisant si tes informations sont à jour (ton adresse notamment), et la copie de ta carte d’étudiant de l’année en cours.",
    "docteurJunior": "Le conseil ne dit rien de la licence d’un docteur junior. L’inscription au tableau spécial se fait entièrement en ligne sur Mon Espace Médecin. Sa page dit encore que les internes de médecine générale n’y ont pas accès : fais-lui confirmer, la 4e année de docteur junior en médecine générale ayant commencé en 2026.",
    "disponibilite": null,
    "aSavoir": [
      "La licence est délivrée par le conseil du lieu de la faculté où tu es inscrit pour l’année en cours.",
      "Garde l’original de ta licence : le conseil ne délivre pas de duplicata.",
      "Tu ne reçois une licence que dans la spécialité de ton DES, et de ton option le cas échéant.",
      "Elle ne se renouvelle plus au-delà de 6 ans après l’inscription en 3e cycle en médecine générale, de 7 ans après la nomination pour un DES en 4 ans, de 8 ans pour un DES en 5 ans."
    ],
    "sources": [
      "https://conseil31.ordre.medecin.fr/",
      "https://conseil31.ordre.medecin.fr/premiere-demande-de-licence-de-remplacement",
      "https://conseil31.ordre.medecin.fr/renouveler-sa-licence",
      "https://conseil31.ordre.medecin.fr/docteur-junior",
      "https://conseil31.ordre.medecin.fr/conditions-legales-de-remplacement",
      "https://conseil31.ordre.medecin.fr/contactez-nous",
      "https://conseil31.ordre.medecin.fr/sites/default/files/documents/FORMULAIRE%20DEMANDE%20DE%20LICENCE.pdf",
      "https://conseil31.ordre.medecin.fr/sites/default/files/documents/PROCEDURE%20DE%20DEMANDE%20DE%20LICENCE.pdf"
    ],
    "verifieLe": "2026-12-03"
  },
  {
    "slug": "tours",
    "ville": "Tours",
    "aVille": "à Tours",
    "region": "Centre-Val de Loire et Nouvelle-Aquitaine",
    "departement": "Indre-et-Loire (37)",
    "duDepartement": "d’Indre-et-Loire",
    "nomConseil": "conseil départemental de l’Ordre des médecins d’Indre-et-Loire",
    "facs": [
      "Université de Tours"
    ],
    "site": "https://conseil37.ordre.medecin.fr/",
    "pageLicence": "https://conseil37.ordre.medecin.fr/1ere-demande-de-licence-de-remplacement",
    "envoi": "Envoie le questionnaire et tes pièces par e-mail (documents en pièces jointes uniquement), par la poste, ou dépose-les sur place.",
    "action": "mail",
    "email": "cd.37@ordre.medecin.fr",
    "formulaire": "https://conseil37.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement.pdf",
    "telephone": "02 47 61 25 12",
    "adresse": "CS14206, 11 rue Constantine, 37042 Tours Cedex 1",
    "pieces": [
      "Photocopie de ton certificat de scolarité de l’année universitaire en cours, délivré par une faculté de médecine française",
      "Attestation de la faculté de validation des semestres exigés (en médecine générale, 3 semestres dont celui chez le généraliste)",
      "Pour un DES : le détail des semestres accomplis en services agréés (dates et lieux), certifié par l’enseignant coordonnateur ou le service du 3e cycle",
      "2 photos d’identité",
      "Photocopie de ta carte d’identité ou de ton passeport en cours de validité",
      "Le questionnaire rempli et signé, sans oublier en page 3 la phrase « J’atteste sur l’honneur… » recopiée à la main"
    ],
    "dateFin": "Jusqu’au 30 novembre, quelle que soit la date de délivrance.",
    "delai": null,
    "frais": null,
    "renouvellement": "Envoie par e-mail (en pièces jointes), par la poste ou sur place : ton certificat de scolarité de l’année, la copie recto verso de ta pièce d’identité et une photo scannée en JPEG.",
    "docteurJunior": "Interne ou docteur junior, tu peux obtenir la licence. Ton inscription au tableau spécial des docteurs juniors se demande dans les 3 mois qui suivent ta nomination, au conseil du département de ton CHU de rattachement.",
    "disponibilite": null,
    "aSavoir": [
      "La licence est délivrée par le conseil du lieu de la faculté où tu es inscrit cette année : les internes en stage à Orléans sont inscrits à Tours.",
      "La licence ne se renouvelle plus au-delà de 6 ans après ton entrée en 3e cycle en médecine générale, de 7 ans pour un DES en 4 ans et de 8 ans pour un DES en 5 ans.",
      "Assure-toi en responsabilité civile professionnelle pour tes remplacements : le conseil le demande.",
      "Signale-lui tout changement de coordonnées (portable, e-mail, adresse postale)."
    ],
    "sources": [
      "https://conseil37.ordre.medecin.fr/1ere-demande-de-licence-de-remplacement",
      "https://conseil37.ordre.medecin.fr/renouvellement-licence",
      "https://conseil37.ordre.medecin.fr/inscription-dr-junior",
      "https://conseil37.ordre.medecin.fr/contactez-nous",
      "https://conseil37.ordre.medecin.fr/sites/default/files/documents/demande_de_licence_de_remplacement.pdf"
    ],
    "verifieLe": "2026-12-03",
    "renouvellementParMail": true
  },
  {
    "slug": "versailles-saint-quentin",
    "ville": "Versailles-Saint-Quentin",
    "aVille": "à Versailles-Saint-Quentin",
    "region": "Île-de-France",
    "departement": "Yvelines (78)",
    "duDepartement": "des Yvelines",
    "nomConseil": "conseil départemental de l’Ordre des médecins des Yvelines",
    "facs": [
      "UVSQ, Simone Veil-Santé (Montigny-le-Bretonneux)"
    ],
    "site": "https://www.cdyom.org/",
    "pageLicence": "https://www.cdyom.org/votre-premier-remplacement/",
    "envoi": "Envoie ton dossier par e-mail ou par courrier, puis appelle le secrétariat du conseil pour fixer le rendez-vous obligatoire où tu obtiendras ta licence.",
    "action": "mail",
    "email": "cd.78@ordre.medecin.fr",
    "formulaire": "https://www.cdyom.org/wp-content/uploads/2023/05/Formulaire-de-demande-de-LICENCE-DE-REMPLACEMENT-a-imprimer.pdf",
    "telephone": "01 30 80 82 82",
    "adresse": "1 rue de Verdun, bâtiment A, 78590 Noisy-le-Roi",
    "pieces": [
      "Le formulaire de demande rempli, avec la phrase « J’atteste sur l’honneur la véracité des déclarations ci-dessus » recopiée à la main, daté et signé",
      "Le document « Situation universitaire » délivré par ta faculté",
      "Le relevé de stages délivré par ta faculté",
      "Le certificat de scolarité de l’année en cours, visé par ta faculté",
      "Hors médecine générale : l’attestation de ton enseignant coordonnateur interrégional, avec le détail des semestres (dates et lieux), qui certifie que tu peux remplacer dans ta discipline",
      "2 photos d’identité selon la page du conseil ; sa fiche de pièces demande, elle, une photo .jpg de bonne qualité sur fond neutre",
      "Copie de ta pièce d’identité (recto verso pour une carte d’identité), avec la mention « Copie certifiée conforme à l’originale », datée et signée",
      "En master : le courrier du directeur de ton centre hospitalier régional de rattachement qui précise le motif de la mise en disponibilité",
      "Droit au remords : le document de l’ARS qui justifie les semestres validés dont tu gardes l’ancienneté"
    ],
    "dateFin": "Jusqu’au 15 novembre de l’année en cours.",
    "delai": null,
    "frais": null,
    "renouvellement": "Demande-le environ un mois avant le 15 novembre : l’original de ton ancienne licence, une nouvelle photo d’identité, le certificat de scolarité de la nouvelle année, et ta nouvelle adresse postale si elle a changé (en master, le courrier du directeur du centre hospitalier régional de rattachement).",
    "docteurJunior": null,
    "disponibilite": "En master, joins le courrier du directeur de ton centre hospitalier régional de rattachement qui précise le motif de la mise en disponibilité.",
    "aSavoir": [
      "Le conseil ne nomme aucune faculté. Selon la règle du Conseil national, la licence se demande en priorité au conseil du lieu de ta faculté : pour l’UVSQ (Montigny-le-Bretonneux), celui des Yvelines. Fais-le-lui confirmer en l’appelant.",
      "Avant d’envoyer ton dossier, vérifie ton adresse postale dans ton espace médecin : le conseil le demande.",
      "Sa fiche de pièces date de 2022-2023 : demande-lui si la liste a changé."
    ],
    "sources": [
      "https://www.cdyom.org/votre-premier-remplacement/",
      "https://www.cdyom.org/wp-content/uploads/2023/05/Pieces-a-fournir-Licence-de-remplacement.pdf",
      "https://www.cdyom.org/wp-content/uploads/2023/05/Formulaire-de-demande-de-LICENCE-DE-REMPLACEMENT-a-imprimer.pdf",
      "https://www.cdyom.org/wp-content/uploads/2025/04/Guide-du-remplacement-v2025.pdf",
      "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/yvelines"
    ],
    "verifieLe": "2026-12-03"
  }
];
