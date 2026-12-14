/**
 * Cotations (plan 2, tâche 5) : les mots du médecin pour chercher un acte dans l'assistant, en plus du
 * libellé de la base et de ses codes (tirés des règles par `codesDesActes`, src/lib/cotations/assistant.ts).
 * Écrits à la main : ils ne cotent rien, ils trouvent la case à cocher. Aucun code ici (les codes viennent
 * de la base) ; un identifiant d'acte qui n'est pas dans la base fait échouer les tests.
 */
export const SYNONYMES: Record<string, string[]> = {
  ecg: ['électrocardiogramme', 'tracé', 'cœur'],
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
