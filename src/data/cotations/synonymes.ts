/**
 * Cotations (plan 2, tâche 5) : les mots du médecin pour chercher un acte dans l'assistant, en plus du
 * libellé de la base et de ses codes (tirés des règles par `codesDesActes`, src/lib/cotations/assistant.ts).
 * Écrits à la main : ils ne cotent rien, ils trouvent la case à cocher. Aucun code ici (les codes viennent
 * de la base) ; un identifiant d'acte qui n'est pas dans la base fait échouer les tests.
 */
export const SYNONYMES: Record<string, string[]> = {
  ecg: ['ECG', 'EKG', 'électrocardiogramme', 'tracé', 'cœur'],
  frottis: ['frottis cervico-vaginal', 'dépistage du col', 'col de l\'utérus', 'HPV', 'FCU'],
  articulaire: ['infiltration', 'ponction', 'genou', 'épaule', 'canal carpien', 'bourse', 'corticoïde'],
  diu: ['stérilet', 'DIU', 'contraception', 'retrait de stérilet'],
  implant: ['implant', 'contraceptif', 'bras'],
  suture: ['plaie', 'points', 'coupure', 'parage', 'strip'],
  biopsie: ['biopsie cutanée', 'punch', 'peau', 'grain de beauté'],
  spirometrie: ['EFR', 'souffle', 'BPCO', 'débit expiratoire'],
  'examen-enfant': ['examen obligatoire', 'nourrisson', 'bébé', 'certificat du 8e jour', '9e mois', '24e mois'],
  'apres-hospit': ['sortie d\'hospitalisation', 'hôpital', 'retour à domicile'],
  deprescription: ['polymédication', 'médicaments', 'bilan de médication'],
  dossier: ['MDPH', 'APA', 'handicap', 'certificat MDPH', 'allocation'],
  'visite-longue': ['visite longue', 'neurodégénérative', 'Alzheimer', 'Parkinson'],
  'soins-palliatifs': ['palliatif', 'fin de vie'],
  imt: ['nouveau patient', 'déclaration de médecin traitant', 'ALD'],
  ccp: ['santé sexuelle', 'contraception', 'prévention', 'IST', 'pilule'],
  annonce: ['cancer', 'VIH', 'maladie grave'],
  'adressage-4j': ['adressage', 'correspondant', 'spécialiste', 'rendez-vous rapide'],
  'teleexpertise-donnee': ['téléexpertise', 'avis', 'donner un avis'],
  'teleexpertise-demandee': ['téléexpertise', 'demande d\'avis'],
  epg: ['co-parent', 'futur parent', 'second parent', 'grossesse', 'préparation à la naissance'],
  'avis-consultant': ['avis de consultant', 'avis ponctuel', 'consultant', 'demande d\'avis du médecin traitant', 'second avis', 'visite de consultant'],
  cso: ['obésité de l\'enfant', 'obésité', 'surpoids', 'courbe de corpulence', 'IMC'],
  cse: ['autisme', 'TSA', 'trouble du spectre de l\'autisme', 'enfant autiste'],
  ase: ['aide sociale à l\'enfance', 'protection de l\'enfance', 'placement', 'enfant placé', 'bilan d\'entrée'],
  cte: ['troubles du neuro-développement', 'TND', 'neurodéveloppement', 'retard de développement', 'relation parents-enfant', 'dépistage TND'],
  oreille: ['cérumen', 'bouchon', 'oreille', 'conduit auditif', 'lavage d\'oreille'],
  'canal-carpien': ['canal carpien', 'nerf médian', 'infiltration', 'poignet'],
  'test-evaluation': ['test cognitif', 'MMS', 'MMSE', 'MoCA', 'Hamilton', 'dépression', 'échelle', 'mémoire', 'troubles cognitifs'],
  'depistage-enfant': ['surdité', 'audition', 'vision', 'Lang', 'strabisme', 'dépistage sensoriel', 'enfant'],
  traumatologie: ['contention', 'attelle', 'strapping', 'entorse', 'clavicule', 'luxation', 'épaule', 'pronation douloureuse', 'coude', 'genou', 'cheville', 'immobilisation', 'semelle plâtrée'],
  'petit-geste': ['panaris', 'hémorroïde', 'thrombose hémorroïdaire', 'corps étranger', 'écharde', 'épistaxis', 'saignement de nez', 'méchage'],
  rdv: ['bilan prévention', 'Mon bilan prévention', 'prévention', 'rendez-vous', 'entretien de prévention', 'bilan de santé'],
};

/**
 * Les mots du médecin qui disent le CONTEXTE de la consultation (audit d'usage, R4, 14 décembre 2026), et les codes
 * qu'il en attend : la recherche rapide du moyeu les mène à la question (focus, la question ouverte), JAMAIS à une
 * réponse (aucune majoration ne se répond à la place du médecin ; une ligne du tableau vient après). `repli` : la question
 * où mener tant que celle-ci ne se pose pas (la garde ne se pose qu'un dimanche, un jour férié ou la nuit : le jour).
 * `nom` : ce que dit le résultat. Dans l'ordre de la page. Écrits à la main : ils ne cotent rien ; une question ou un
 * code qui n'est pas dans la base fait échouer les tests.
 */
export interface MotsDUneQuestion { nom: string; mots: string[]; codes?: string[]; repli?: string }
export const MOTS_DES_QUESTIONS: Record<string, MotsDUneQuestion> = {
  dateActe: { nom: 'La date de l’acte', mots: ['date', 'hier', 'autre jour'] },
  territoire: { nom: 'Le territoire (métropole ou outre-mer)', mots: ['outre-mer', 'DROM', 'DOM', 'Antilles', 'Guadeloupe', 'Martinique', 'Guyane', 'Réunion', 'Mayotte'] },
  lieu: { nom: 'Le lieu : cabinet, domicile ou téléconsultation', mots: ['domicile', 'visite', 'téléconsultation', 'téléconsult', 'TC', 'télé', 'vidéo', 'visio', 'EHPAD', 'cabinet'], codes: ['VG', 'TCG', 'MD', 'MDN', 'MDI', 'MDD'] },
  rangDomicile: { nom: 'Le patient vu lors du déplacement (premier, même famille)', mots: ['même famille', 'même domicile', 'deuxième patient'], repli: 'lieu' },
  jour: { nom: 'Le jour : semaine, samedi, dimanche ou férié', mots: ['dimanche', 'férié', 'samedi', 'week-end', 'weekend', 'pont'], codes: ['F', 'CRD', 'CRS'] },
  heure: { nom: 'L’heure : jour, soir ou nuit', mots: ['nuit', 'soir', 'soirée', 'minuit', 'heure'], codes: ['MN', 'MM', 'CRN', 'CRM', 'SHE'] },
  garde: { nom: 'La garde régulée', mots: ['garde', 'PDSA', 'permanence des soins', 'régulée', 'régulation'], codes: ['VRD', 'VRN', 'VRM', 'VRS'], repli: 'jour' },
  adresse: { nom: 'Adressé par le SAS ou le 15', mots: ['SAS', '15', 'SAMU', 'centre 15', 'adressé', 'service d’accès aux soins'], codes: ['SNP', 'MRT'] },
  urgence: { nom: 'L’urgence au sens de la NGAP', mots: ['urgence', 'urgent'], repli: 'jour' },
  age: { nom: 'L’âge du patient', mots: ['âge', 'âgé', 'personne âgée', '80 ans', 'enfant', 'nourrisson', 'bébé'], codes: ['MOP', 'MEG'] },
  relation: { nom: 'Le médecin traitant du patient', mots: ['médecin traitant', 'MT', 'de passage', 'nouveau patient'], codes: ['MCG'] },
  c2s: { nom: 'La complémentaire santé solidaire', mots: ['C2S', 'CSS', 'CMU', 'CMU-C', 'ACS', 'complémentaire santé solidaire'] },
  secteur: { nom: 'Ton secteur (1, OPTAM ou 2)', mots: ['secteur', 'OPTAM', 'dépassement', 'tarif opposable'] },
  zoneMontagne: { nom: 'La zone de montagne', mots: ['montagne', 'loi Montagne'], codes: ['MDM', 'IKM'], repli: 'lieu' },
  distanceAller: { nom: 'La distance (indemnités kilométriques)', mots: ['kilomètres', 'km', 'distance', 'indemnités kilométriques'], codes: ['IK'], repli: 'lieu' },
};
