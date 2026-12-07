/**
 * Cotations (MIGRATION.md § 9.io) : la base que lit le moteur (src/lib/cotations/moteur.ts).
 * fichier généré par outils/cotations/assembler.mjs — ne pas modifier à la main.
 * Ses questions, codes, tarifs et règles viennent des fiches (outils/cotations/fiches/), dont chaque
 * valeur cite un relevé mot pour mot (outils/cotations/releves/) d'un document du registre
 * (outils/cotations/sources/index.json) ; « releves » porte les extraits qu'elle cite. Pour la changer :
 * les fiches (outils/cotations/consigne-fiches.md), puis node outils/cotations/assembler.mjs.
 */
import type { Base } from '../../lib/cotations/types.ts';

export const BASE: Base = {
  "verifieLe": "2026-12-07",
  "questions": [
    {
      "id": "dateActe",
      "libelle": "Date de l'acte",
      "type": "date",
      "defaut": "",
      "sources": []
    },
    {
      "id": "territoire",
      "libelle": "Tu exerces…",
      "type": "choix",
      "options": [
        {
          "valeur": "metropole",
          "libelle": "en France métropolitaine"
        },
        {
          "valeur": "drom",
          "libelle": "en Guadeloupe, Martinique, Guyane, à La Réunion ou à Mayotte"
        }
      ],
      "defaut": "metropole",
      "sources": [
        "ameli-tarifs-mg-p-2-g"
      ]
    },
    {
      "id": "lieu",
      "libelle": "Où vois-tu le patient ?",
      "type": "choix",
      "options": [
        {
          "valeur": "cabinet",
          "libelle": "au cabinet"
        },
        {
          "valeur": "domicile",
          "libelle": "à domicile (y compris en établissement pour personnes âgées)"
        },
        {
          "valeur": "teleconsultation",
          "libelle": "en téléconsultation"
        },
        {
          "valeur": "sans-patient",
          "libelle": "sans le patient (téléexpertise, demande d'avis)"
        }
      ],
      "defaut": "cabinet",
      "sources": [
        "ameli-ngap-p-226-annexe-2-g",
        "ameli-ngap-p-226-annexe-2-vg",
        "ameli-ngap-p-229-annexe-2-tcg",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-36-art-14-9-4-hors-presence",
        "ameli-ngap-p-39-art-14-9-6-dossier"
      ]
    },
    {
      "id": "rangDomicile",
      "libelle": "Ce patient est…",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "premier",
          "libelle": "le premier patient vu lors de ce déplacement"
        },
        {
          "valeur": "famille",
          "libelle": "un patient suivant de la même famille, au même domicile (2e ou 3e)"
        },
        {
          "valeur": "famille-au-dela",
          "libelle": "le 4e patient ou plus de la même famille"
        },
        {
          "valeur": "etablissement",
          "libelle": "un patient suivant du même établissement pour personnes âgées (2e ou 3e)"
        },
        {
          "valeur": "etablissement-au-dela",
          "libelle": "le 4e patient ou plus de cet établissement"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-29-art-14-2-4",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "jour",
      "libelle": "Quel jour ?",
      "type": "choix",
      "options": [
        {
          "valeur": "ouvre",
          "libelle": "du lundi au vendredi"
        },
        {
          "valeur": "samedi-matin",
          "libelle": "le samedi avant midi"
        },
        {
          "valeur": "samedi-aprem",
          "libelle": "le samedi à partir de midi"
        },
        {
          "valeur": "pont",
          "libelle": "un lundi veille ou un vendredi lendemain de jour férié"
        },
        {
          "valeur": "dimanche-ferie",
          "libelle": "un dimanche ou un jour férié"
        }
      ],
      "defaut": "ouvre",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2025-03-19-art-2",
        "jo-decision-uncam-2024-10-29-art-7-ii",
        "ameli-tarifs-mg-p-24-note-4"
      ]
    },
    {
      "id": "heure",
      "libelle": "À quelle heure ?",
      "type": "choix",
      "options": [
        {
          "valeur": "jour",
          "libelle": "de 8 h à 19 h"
        },
        {
          "valeur": "19-20",
          "libelle": "de 19 h à 20 h"
        },
        {
          "valeur": "20-21",
          "libelle": "de 20 h à 21 h"
        },
        {
          "valeur": "21-24",
          "libelle": "de 21 h à minuit"
        },
        {
          "valeur": "0-6",
          "libelle": "de minuit à 6 h"
        },
        {
          "valeur": "6-8",
          "libelle": "de 6 h à 8 h"
        }
      ],
      "defaut": "jour",
      "sources": [
        "ameli-ngap-p-24-art-14-nuit",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "ameli-ngap-p-26-art-14-1-3"
      ]
    },
    {
      "id": "garde",
      "libelle": "Tu interviens à la demande du médecin chargé de la régulation ou du centre d'appel de l'association de permanence des soins (tu es de garde, ou tu remplaces le médecin de garde indisponible) ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "adresse",
      "libelle": "Le patient t'est adressé par…",
      "type": "choix",
      "options": [
        {
          "valeur": "non",
          "libelle": "personne"
        },
        {
          "valeur": "sas",
          "libelle": "le SAS (service d'accès aux soins), pour une prise en charge sous 48 heures"
        },
        {
          "valeur": "15",
          "libelle": "le 15 (régulation médicale de l'aide médicale urgente)"
        }
      ],
      "defaut": "non",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-2",
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6"
      ]
    },
    {
      "id": "sas24h",
      "libelle": "Visite faite dans les 24 heures qui suivent l'appel du SAS ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-5"
      ]
    },
    {
      "id": "urgence",
      "libelle": "Urgence au sens de la NGAP ?",
      "type": "oui-non",
      "defaut": false,
      "aide": "NGAP, article 14 : « une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme et nécessitant la mobilisation rapide de ressources humaines et matérielles ».",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-ii",
        "jo-decision-uncam-2024-10-29-art-8-iii-d"
      ]
    },
    {
      "id": "justifiee",
      "libelle": "La situation du patient ne permet pas de le recevoir au cabinet ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "mu",
      "libelle": "Tu as interrompu tes consultations pour partir sur-le-champ, à la demande du 15 ou à la demande expresse et motivée du patient ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "ameli-ngap-p-25-art-14-1"
      ]
    },
    {
      "id": "montagne",
      "libelle": "Ton cabinet ou le domicile du patient est-il en zone de montagne (loi Montagne) ?",
      "type": "oui-non",
      "defaut": false,
      "aide": "Toute la Corse en relève depuis le 1er janvier 2026.",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-8-ii",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "appel19h7h",
      "libelle": "La demande t'est parvenue entre 19 h et 7 h ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "age",
      "libelle": "Âge du patient",
      "type": "choix",
      "options": [
        {
          "valeur": "0-5",
          "libelle": "moins de 6 ans"
        },
        {
          "valeur": "6-15",
          "libelle": "de 6 à 15 ans"
        },
        {
          "valeur": "16-25",
          "libelle": "de 16 à 25 ans"
        },
        {
          "valeur": "26-79",
          "libelle": "de 26 à 79 ans"
        },
        {
          "valeur": "80",
          "libelle": "80 ans, pas encore 81"
        },
        {
          "valeur": "81-plus",
          "libelle": "81 ans et plus"
        }
      ],
      "defaut": "26-79",
      "sources": [
        "ameli-ngap-p-31-art-14-7",
        "jo-decision-uncam-2024-10-29-art-7-vii-b",
        "jo-convention-2024-06-04-p-134-135-art-87-4",
        "ameli-ngap-p-31-art-14-8",
        "ameli-ngap-p-48-art-15-2-5",
        "ameli-ngap-p-44-art-15-2-3-c",
        "jo-decision-uncam-2024-10-29-art-7-viii"
      ]
    },
    {
      "id": "relation",
      "libelle": "Ce patient est…",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "mt",
          "libelle": "le mien, ou celui du médecin que je remplace"
        },
        {
          "valeur": "associe",
          "libelle": "celui d'un associé (même cabinet ou maison de santé)"
        },
        {
          "valeur": "autre-mt",
          "libelle": "celui d'un autre médecin traitant (de passage)"
        },
        {
          "valeur": "sans-mt",
          "libelle": "sans médecin traitant"
        },
        {
          "valeur": "choisit",
          "libelle": "il me choisit aujourd'hui comme médecin traitant (ou le médecin que je remplace)"
        }
      ],
      "defaut": "a-preciser",
      "aide": "Remplaçant : si le médecin que tu remplaces est son médecin traitant, choisis « le mien, ou celui du médecin que je remplace » ; tu factures comme lui, sans MCG (convention, art. 10-4 et 18-3).",
      "sources": [
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "jo-convention-2024-06-04-p-18-art-18-2",
        "jo-decision-uncam-2024-10-29-art-7-i"
      ]
    },
    {
      "id": "adresseParMt",
      "libelle": "Son médecin traitant te l'a adressé (plan ou séquence de soins), et tu lui fais un retour écrit ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i"
      ]
    },
    {
      "id": "sollicite4j",
      "libelle": "Son médecin traitant, un urgentiste d'un service d'urgence autorisé ou le régulateur du 15 t'a sollicité, et tu le reçois dans les 4 jours ouvrés ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6"
      ]
    },
    {
      "id": "tcParcours",
      "libelle": "Le patient t'est-il orienté par son médecin traitant, ou relève-t-il d'une exception au parcours de soins, organisée dans un cadre territorial ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "oriente",
          "libelle": "orienté par son médecin traitant"
        },
        {
          "valeur": "exception",
          "libelle": "exception organisée dans un cadre territorial (moins de 16 ans ; pas de médecin traitant désigné, ou médecin traitant pas disponible dans le délai compatible avec son état ; urgence ; établissement pour personnes âgées dépendantes ou pour adultes handicapés ; personne écrouée)"
        },
        {
          "valeur": "non",
          "libelle": "ni l'un ni l'autre"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "jo-convention-2024-06-04-p-134-art-87-3",
        "jo-convention-2024-06-04-p-134-135-art-87-4"
      ]
    },
    {
      "id": "actes",
      "libelle": "Qu'as-tu fait en plus ?",
      "type": "actes",
      "options": [
        {
          "valeur": "ecg",
          "libelle": "Électrocardiogramme"
        },
        {
          "valeur": "frottis",
          "libelle": "Frottis (prélèvement cervicovaginal)"
        },
        {
          "valeur": "articulaire",
          "libelle": "Ponction, évacuation ou infiltration d'une articulation"
        },
        {
          "valeur": "diu",
          "libelle": "Stérilet (dispositif intra-utérin)"
        },
        {
          "valeur": "implant",
          "libelle": "Implant contraceptif (pose, retrait ou changement)"
        },
        {
          "valeur": "suture",
          "libelle": "Suture d'une plaie (parage et/ou suture)"
        },
        {
          "valeur": "biopsie",
          "libelle": "Biopsie de peau"
        },
        {
          "valeur": "spirometrie",
          "libelle": "Spirométrie"
        },
        {
          "valeur": "examen-enfant",
          "libelle": "Examen obligatoire de l'enfant"
        },
        {
          "valeur": "apres-hospit",
          "libelle": "Consultation après une hospitalisation"
        },
        {
          "valeur": "deprescription",
          "libelle": "Consultation longue de déprescription (80 ans et plus, au moins 10 médicaments, après un bilan de médication en pharmacie)"
        },
        {
          "valeur": "dossier",
          "libelle": "Dossier MDPH ou APA, ou passage de dossier entre médecins traitants (handicap sévère)"
        },
        {
          "valeur": "visite-longue",
          "libelle": "Visite longue à domicile"
        },
        {
          "valeur": "soins-palliatifs",
          "libelle": "Visite de soins palliatifs"
        },
        {
          "valeur": "imt",
          "libelle": "Première consultation comme médecin traitant d'un patient en ALD"
        },
        {
          "valeur": "ccp",
          "libelle": "Première consultation de santé sexuelle, de contraception et de prévention (moins de 26 ans)"
        },
        {
          "valeur": "annonce",
          "libelle": "Consultation initiale d'information et d'organisation de la prise en charge, après une consultation d'annonce"
        },
        {
          "valeur": "adressage-4j",
          "libelle": "J'adresse mon patient à un autre spécialiste, pour une prise en charge dans les 4 jours ouvrés"
        },
        {
          "valeur": "teleexpertise-donnee",
          "libelle": "Téléexpertise donnée à un professionnel de santé, sans le patient"
        },
        {
          "valeur": "teleexpertise-demandee",
          "libelle": "Demande de téléexpertise à un médecin ou à une sage-femme"
        }
      ],
      "defaut": [],
      "sources": []
    },
    {
      "id": "frottisDepistage",
      "libelle": "Frottis de dépistage du cancer du col, selon les recommandations de la HAS ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "ameli-ccam-livres-1-3-p-20-art-iii-3-a-5"
      ]
    },
    {
      "id": "articulaireGeste",
      "libelle": "Quel geste ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "ponction",
          "libelle": "ponction ou cytoponction"
        },
        {
          "valeur": "evacuation",
          "libelle": "évacuation de collection"
        },
        {
          "valeur": "injection",
          "libelle": "injection ou infiltration"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-5-iv-9"
      ]
    },
    {
      "id": "articulaireSiege",
      "libelle": "Où ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "membre-superieur",
          "libelle": "articulation ou bourse du membre supérieur"
        },
        {
          "valeur": "membre-inferieur",
          "libelle": "articulation ou bourse du membre inférieur"
        },
        {
          "valeur": "rachis",
          "libelle": "articulation vertébrale postérieure (infiltration)"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-5-iv-9"
      ]
    },
    {
      "id": "diuGeste",
      "libelle": "Quel geste ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "pose",
          "libelle": "pose"
        },
        {
          "valeur": "changement",
          "libelle": "changement"
        },
        {
          "valeur": "ablation-prehension",
          "libelle": "ablation par un matériel intra-utérin de préhension"
        },
        {
          "valeur": "ablation-simple",
          "libelle": "ablation sans matériel de préhension"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-5-iv-10",
        "ameli-ccam-complete-l-18827"
      ]
    },
    {
      "id": "implantGeste",
      "libelle": "Quel geste ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "pose",
          "libelle": "pose"
        },
        {
          "valeur": "ablation-changement",
          "libelle": "retrait ou changement"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ccam-complete-l-28168",
        "ameli-ccam-complete-l-28169",
        "ameli-ccam-complete-l-28170",
        "ameli-ccam-complete-l-28171"
      ]
    },
    {
      "id": "plaie",
      "libelle": "Quelle plaie ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "superficielle-face",
          "libelle": "superficielle (peau et tissu sous-cutané), de la face"
        },
        {
          "valeur": "superficielle-main",
          "libelle": "superficielle, de la main"
        },
        {
          "valeur": "superficielle-ailleurs",
          "libelle": "superficielle, ailleurs"
        },
        {
          "valeur": "profonde-face",
          "libelle": "profonde (peau et tissus mous, avec ou sans suture de muscle et de fascia), de la face"
        },
        {
          "valeur": "profonde-main",
          "libelle": "profonde, de la main"
        },
        {
          "valeur": "profonde-ailleurs",
          "libelle": "profonde, ailleurs"
        },
        {
          "valeur": "autre",
          "libelle": "avec lésion d'un tendon, d'un vaisseau, d'un nerf ou d'un viscère, plaie pulpo-unguéale, délabrement de la face, ou plaies de natures ou de sièges différents"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ccam-complete-l-27467",
        "ameli-ccam-complete-l-27482",
        "ameli-ccam-complete-l-27483",
        "ameli-ccam-complete-l-27484",
        "ameli-ccam-complete-l-27469",
        "ameli-ccam-complete-l-27475",
        "ameli-ccam-complete-l-27486",
        "ameli-ccam-complete-l-27493",
        "ameli-ccam-complete-l-27506",
        "ameli-ccam-complete-l-27501",
        "ameli-ccam-complete-l-27464",
        "ameli-ccam-livres-1-3-p-18-art-iii-2-modificateur-r"
      ]
    },
    {
      "id": "plaieLongueur",
      "libelle": "Longueur de la plaie (grand axe) ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "moins-3",
          "libelle": "moins de 3 cm"
        },
        {
          "valeur": "3-10",
          "libelle": "de 3 à 10 cm"
        },
        {
          "valeur": "plus-10",
          "libelle": "plus de 10 cm"
        }
      ],
      "defaut": "a-preciser",
      "aide": "Plusieurs plaies de même nature au même endroit : additionne leurs longueurs.",
      "sources": [
        "ameli-ccam-complete-l-27464",
        "ameli-ccam-complete-l-27469",
        "ameli-ccam-complete-l-27471",
        "ameli-ccam-complete-l-27473"
      ]
    },
    {
      "id": "soinsUrgence",
      "libelle": "Soins faits en urgence ?",
      "type": "oui-non",
      "defaut": false,
      "aide": "Un jour ouvré, au cabinet : soins d'urgence faits après avoir examiné le patient en urgence (modificateur M). La nuit, le dimanche ou un jour férié : acte non prévu 8 heures auparavant, pour une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme.",
      "sources": [
        "ameli-ccam-complete-l-30783",
        "ameli-ccam-complete-l-30767",
        "ameli-ccam-complete-l-28171"
      ]
    },
    {
      "id": "spiroBpco",
      "libelle": "Dépistage de la BPCO : plus de 40 ans, plus de 20 paquets par an, questionnaire de la HAS positif, et tu as suivi la formation à la spirométrie ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "jo-decision-uncam-2024-10-29-art-5-iv-11"
      ]
    },
    {
      "id": "examenEnfant",
      "libelle": "Quel examen obligatoire ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "coe-8j",
          "libelle": "dans les huit jours suivant la naissance"
        },
        {
          "valeur": "coe-8-10m",
          "libelle": "du jour des 8 mois à la veille du jour des 10 mois"
        },
        {
          "valeur": "coe-23-25m",
          "libelle": "du jour des 23 mois à la veille du jour des 25 mois"
        },
        {
          "valeur": "autre",
          "libelle": "un autre examen obligatoire"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ngap-p-32-art-14-9-coe",
        "ameli-memo-facturation-mg-p-2-coe",
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "hospitMotif",
      "libelle": "Le patient et son séjour à l'hôpital",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "insuffisance-cardiaque",
          "libelle": "insuffisant cardiaque polypathologique et polymédicamenté, hospitalisé en unité de court séjour pour un épisode de décompensation de sa pathologie (consultation en présence des aidants habituels)"
        },
        {
          "valeur": "severe",
          "libelle": "patient polypathologique, présentant une altération de l'autonomie nécessitant un suivi médical rapproché spécifique et la coordination avec au moins un intervenant paramédical, après un séjour en court séjour ou en psychiatrie avec intervention chirurgicale, ou pendant lequel a été diagnostiquée une pathologie chronique grave ou la décompensation d'une pathologie chronique grave préexistante"
        },
        {
          "valeur": "autre",
          "libelle": "autre patient ou autre séjour"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b",
        "jo-decision-uncam-2024-10-29-art-7-viii-a"
      ]
    },
    {
      "id": "hospitDelai",
      "libelle": "Sortie de l'hôpital il y a…",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "30j",
          "libelle": "30 jours au plus"
        },
        {
          "valeur": "45j",
          "libelle": "de 31 à 45 jours"
        },
        {
          "valeur": "2mois",
          "libelle": "de 46 jours à la fin du 2e mois"
        },
        {
          "valeur": "plus",
          "libelle": "plus longtemps"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b",
        "jo-decision-uncam-2024-10-29-art-7-viii-a"
      ]
    },
    {
      "id": "dossier",
      "libelle": "Quel dossier ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "mdph",
          "libelle": "premier certificat médical complet pour la MDPH"
        },
        {
          "valeur": "apa",
          "libelle": "dossier d'allocation personnalisée d'autonomie (APA)"
        },
        {
          "valeur": "changement-mt",
          "libelle": "passage du dossier entre l'ancien et le nouveau médecin traitant (handicap sévère)"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ngap-p-68-art-15-9-a-mph-1",
        "ameli-ngap-p-69-art-15-9-a-mph-2",
        "ameli-ngap-p-69-art-15-9-a-mph-3",
        "jo-decision-uncam-2024-10-29-art-7-viii-c"
      ]
    },
    {
      "id": "vlContexte",
      "libelle": "Pour quelle raison ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "neurodegeneratif",
          "libelle": "maladie neurodégénérative en ALD"
        },
        {
          "valeur": "80-ald",
          "libelle": "80 ans et plus, en ALD"
        },
        {
          "valeur": "premiere-visite-ald",
          "libelle": "première visite, patient en ALD (exonération du ticket modérateur), qui ne peut se déplacer et va te déclarer médecin traitant"
        },
        {
          "valeur": "premiere-visite-80",
          "libelle": "première visite, patient de plus de 80 ans sans ALD, qui ne peut se déplacer et va te déclarer médecin traitant"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-a",
        "ameli-ngap-p-44-art-15-2-3-c",
        "ameli-ngap-p-44-art-15-2-3-d",
        "ameli-memo-visites-longues-vsp-p-2-d"
      ]
    },
    {
      "id": "imtAld",
      "libelle": "Le patient est en ALD exonérante ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "ameli-ngap-p-83-art-18-2"
      ]
    },
    {
      "id": "annonceMotif",
      "libelle": "Après une consultation d'annonce de…",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser"
        },
        {
          "valeur": "mis",
          "libelle": "un cancer, une pathologie neurologique grave (avec potentiel évolutif ou à caractère chronique), une pathologie neurodégénérative, ou un trouble du neuro-développement"
        },
        {
          "valeur": "piv",
          "libelle": "une infection par le VIH"
        }
      ],
      "defaut": "a-preciser",
      "sources": [
        "ameli-ngap-p-74-art-15-9-b-mis",
        "ameli-ngap-p-75-art-15-9-b-piv"
      ]
    },
    {
      "id": "choixMajoration",
      "libelle": "Deux majorations sont possibles et ne se cumulent pas : laquelle factures-tu ?",
      "type": "choix",
      "options": [
        {
          "valeur": "a-preciser",
          "libelle": "à préciser (aucune des deux)"
        },
        {
          "valeur": "urgence",
          "libelle": "la majoration d'urgence (MU ; la nuit, MN ou MM ; le dimanche ou un jour férié, F)"
        },
        {
          "valeur": "deplacement",
          "libelle": "la majoration de déplacement (MD ; la nuit, MDN ou MDI ; le dimanche ou un jour férié, MDD)"
        }
      ],
      "defaut": "a-preciser",
      "aide": "Les IK sont remboursées si la visite ouvre droit à la MU ou à la majoration de déplacement (NGAP, article 13 C). Avec la majoration d'urgence de nuit ou du dimanche (MN, MM, F), le texte se lit de deux façons : l'outil le dit en « À vérifier ».",
      "sources": [
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "memeAgglomeration",
      "libelle": "Ton cabinet et la résidence du patient sont-ils dans la même agglomération, ou à moins de 2 km (1 km en montagne) ?",
      "type": "oui-non",
      "defaut": true,
      "sources": [
        "ameli-ngap-p-19-art-13-c"
      ]
    },
    {
      "id": "trajetMontagne",
      "libelle": "Le déplacement se fait-il en montagne (territoires de la loi Montagne ; toute la Corse depuis le 1er janvier 2026) ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-1",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "distanceAller",
      "libelle": "Distance de ton cabinet au domicile du patient, à l'aller (km)",
      "type": "nombre",
      "min": 0,
      "max": 300,
      "defaut": 0,
      "aide": "En kilomètres entiers, arrondis à l'unité inférieure.",
      "sources": [
        "ameli-ngap-p-19-art-13-c-1"
      ]
    },
    {
      "id": "secteur",
      "libelle": "Ton secteur (remplaçant : celui du médecin remplacé)",
      "type": "choix",
      "options": [
        {
          "valeur": "s1",
          "libelle": "secteur 1, ou secteur 2 avec OPTAM ou OPTAM-ACO"
        },
        {
          "valeur": "s2",
          "libelle": "secteur 2 sans OPTAM, au tarif opposable"
        }
      ],
      "defaut": "s2",
      "aide": "Remplaçant : c'est le secteur du médecin que tu remplaces (convention, art. 10-4). Avec un dépassement d'honoraires, la cotation change (C, V, COV, COA, TC) et l'outil ne la couvre pas.",
      "sources": [
        "ameli-ccam-complete-l-2",
        "ameli-tarifs-mg-p-24-notes-1-2",
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-122-art-74-depassement",
        "ameli-memo-secteur-2-p-1-lettre-cle-c",
        "jo-decision-uncam-2024-10-29-art-7-vii-b",
        "ameli-ngap-p-35-art-14-9-3-a-tc",
        "ameli-ngap-p-48-art-15-2-5"
      ]
    },
    {
      "id": "c2s",
      "libelle": "Patient bénéficiaire de la complémentaire santé solidaire ?",
      "type": "oui-non",
      "defaut": false,
      "sources": [
        "ameli-ngap-p-51-art-15-5-c2s"
      ]
    }
  ],
  "codes": [
    {
      "code": "CCP",
      "nomenclature": "NGAP",
      "libelle": "Consultation de contraception et de prévention",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 47.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-2-ccp"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-228-annexe-2-ccp"
      ]
    },
    {
      "code": "COB",
      "nomenclature": "NGAP",
      "libelle": "Examens obligatoires de l’enfant de 6 ans et plus pour le médecin généraliste exerçant en secteur à tarif opposable ou ayant adhéré à l’option pratique tarifaire maîtrisée ou pour les médecins en secteur à honoraires différents en cas de respect du tarif opposable",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 30,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-1-cob"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-227-annexe-2-cob",
        "jo-decision-uncam-2024-10-29-art-6-ii-cod-cob"
      ]
    },
    {
      "code": "COD",
      "nomenclature": "NGAP",
      "libelle": "Examens obligatoires de l’enfant de 0 à moins de 6 ans pour le médecin généraliste exerçant en secteur à tarif opposable ou ayant adhéré à l’option pratique tarifaire maîtrisée ou pour les médecins en secteur à honoraires différents en cas de respect du tarif opposable",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 35,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-1-cod"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-226-annexe-2-cod",
        "jo-decision-uncam-2024-10-29-art-6-ii-cod-cob"
      ]
    },
    {
      "code": "COE",
      "nomenclature": "NGAP",
      "libelle": "Consultation obligatoire de l’enfant",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 60,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-2-coe"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-229-annexe-2-coe"
      ]
    },
    {
      "code": "G",
      "nomenclature": "NGAP",
      "libelle": "consultation au cabinet du médecin généraliste",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 30,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-1-g",
            "ameli-tarifs-mg-p-2-g",
            "jo-convention-2024-06-04-p-122-art-74-30"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-226-annexe-2-g",
        "jo-decision-uncam-2024-10-29-art-6-ii-g-vg"
      ]
    },
    {
      "code": "GL1",
      "nomenclature": "NGAP",
      "libelle": "Consultation de sortie d’hospitalisation",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 60,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-6-gl1",
            "jo-decision-uncam-2024-10-29-art-6-ii-d"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-227-annexe-2-gl1",
        "jo-decision-uncam-2024-10-29-art-6-ii-gl"
      ]
    },
    {
      "code": "GL2",
      "nomenclature": "NGAP",
      "libelle": "Consultation de déprescription de patients hyperpolymédiqués",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 60,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-6-gl2",
            "jo-decision-uncam-2024-10-29-art-6-ii-d"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-227-annexe-2-gl2",
        "jo-decision-uncam-2024-10-29-art-6-ii-gl"
      ]
    },
    {
      "code": "GL3",
      "nomenclature": "NGAP",
      "libelle": "Consultation d’orientation vers un parcours médico-social",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 60,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-6-gl3",
            "jo-decision-uncam-2024-10-29-art-6-ii-d"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-227-annexe-2-gl3",
        "jo-decision-uncam-2024-10-29-art-6-ii-gl"
      ]
    },
    {
      "code": "IMT",
      "nomenclature": "NGAP",
      "libelle": "Consultation initiale d’inscription d’un médecin en tant que médecin traitant pour un patient relevant d’une ALD exonérante",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 60,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-3-imt"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-229-annexe-2-imt"
      ]
    },
    {
      "code": "MPH",
      "nomenclature": "NGAP",
      "libelle": "Consultation très complexe dans le cadre de l’amélioration de la prise en charge des personnes avec handicap ou en perte d’autonomie",
      "nature": "acte",
      "saisie": {
        "codePrestation": "CCE"
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 60,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-4-mph-mdph"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-67-68-art-15-9-a-mph",
        "jo-decision-uncam-2025-11-07-art-2-ii"
      ]
    },
    {
      "code": "RQD",
      "nomenclature": "NGAP",
      "libelle": "acte de demande d’une téléexpertise par un professionnel de santé auprès d’un médecin ou d’une sage-femme",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 10,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-172-annexe-1-art-1-rqd",
            "ameli-tarifs-mg-p-7-rqd"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-172-annexe-1-art-1-rqd",
        "ameli-tarifs-mg-p-7-rqd"
      ]
    },
    {
      "code": "TCG",
      "nomenclature": "NGAP",
      "libelle": "Consultation à distance réalisée entre un patient et un médecin généraliste ou une sage-femme dit « téléconsultant »",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 25,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-telemedecine-p-1-tcg"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-229-annexe-2-tcg"
      ]
    },
    {
      "code": "TE2",
      "nomenclature": "NGAP",
      "libelle": "Acte de téléexpertise d’un médecin ou d’une sage-femme sollicité par un autre professionnel de santé",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 23,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-te2",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "ameli-tarifs-mg-p-6-te2"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-187-annexe-1-art-2-te2",
        "ameli-ngap-p-229-annexe-2-te2",
        "ameli-tarifs-mg-p-6-te2"
      ]
    },
    {
      "code": "VG",
      "nomenclature": "NGAP",
      "libelle": "visite au domicile du patient du médecin généraliste",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 30,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-181-annexe-1-art-2-g-vg",
            "ameli-tarifs-mg-p-2-vg"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-226-annexe-2-vg",
        "jo-decision-uncam-2024-10-29-art-6-ii-g-vg"
      ]
    },
    {
      "code": "VL",
      "nomenclature": "NGAP",
      "libelle": "Visite très complexe réalisée au domicile du patient",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 60,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-7-vl-vsp",
            "ameli-tarifs-mg-p-8-vl",
            "jo-convention-2024-06-04-p-176-annexe-1-art-1-vl",
            "ameli-memo-visites-longues-vsp-p-1-a"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-229-annexe-2-vl"
      ]
    },
    {
      "code": "VSP",
      "nomenclature": "NGAP",
      "libelle": "Visite Soins Palliatifs",
      "nature": "acte",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 60,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-memo-facturation-mg-p-7-vl-vsp",
            "ameli-tarifs-mg-p-8-vsp",
            "jo-convention-2024-06-04-p-176-annexe-1-art-1-vsp",
            "ameli-memo-visites-longues-vsp-p-1-b"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-229-annexe-2-vsp"
      ]
    },
    {
      "code": "CRD",
      "nomenclature": "NGAP",
      "libelle": "Majoration spécifique de dimanche et jours fériés en cas de consultation au cabinet",
      "nature": "majoration",
      "saisie": {
        "tiersPayantObligatoire": true
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 26.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-179-annexe-1-art-1-crd",
            "ameli-tarifs-mg-p-21-crd"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-crd",
        "jo-convention-2024-06-04-p-178-annexe-1-art-1-pdsa",
        "ameli-ngap-p-90-art-22-3",
        "ameli-tarifs-mg-p-21-crd",
        "jo-convention-2024-06-04-p-79-art-50-1-dispense"
      ]
    },
    {
      "code": "CRM",
      "nomenclature": "NGAP",
      "libelle": "Majoration spécifique de milieu de nuit 0h-6h en cas de consultation au cabinet",
      "nature": "majoration",
      "saisie": {
        "tiersPayantObligatoire": true
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 51.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-179-annexe-1-art-1-crm",
            "ameli-tarifs-mg-p-21-crm"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-crm",
        "jo-convention-2024-06-04-p-178-annexe-1-art-1-pdsa",
        "ameli-ngap-p-90-art-22-3",
        "ameli-tarifs-mg-p-21-crm",
        "jo-convention-2024-06-04-p-79-art-50-1-dispense"
      ]
    },
    {
      "code": "CRN",
      "nomenclature": "NGAP",
      "libelle": "Majoration spécifique de nuit 20h-0h/6h-8h en cas de consultation au cabinet",
      "nature": "majoration",
      "saisie": {
        "tiersPayantObligatoire": true
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 42.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-179-annexe-1-art-1-crn",
            "ameli-tarifs-mg-p-20-crn"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-crn",
        "jo-convention-2024-06-04-p-178-annexe-1-art-1-pdsa",
        "ameli-ngap-p-90-art-22-3",
        "ameli-tarifs-mg-p-20-crn",
        "jo-convention-2024-06-04-p-79-art-50-1-dispense"
      ]
    },
    {
      "code": "CRS",
      "nomenclature": "NGAP",
      "libelle": "Majoration spécifique de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de consultation au cabinet",
      "nature": "majoration",
      "saisie": {
        "tiersPayantObligatoire": true
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 26.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "ameli-tarifs-mg-p-21-crs",
            "jo-decision-uncam-2025-03-19-art-3"
          ]
        }
      ],
      "sources": [
        "jo-decision-uncam-2025-03-19-art-2",
        "ameli-ngap-p-90-art-22-3",
        "ameli-tarifs-mg-p-21-crs",
        "jo-convention-2024-06-04-p-79-art-50-1-dispense"
      ]
    },
    {
      "code": "F",
      "nomenclature": "NGAP",
      "libelle": "Majoration de dimanche et jour férié",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 19.06,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-179-annexe-1-art-1-f",
            "ameli-tarifs-mg-p-22-23-f"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-f",
        "ameli-tarifs-mg-p-22-23-f",
        "ameli-ngap-p-24-art-14-a-1"
      ]
    },
    {
      "code": "MCG",
      "nomenclature": "NGAP",
      "libelle": "Majoration de coordination généraliste",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-173-annexe-1-art-1-mcg",
            "ameli-tarifs-mg-p-15-mcg"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-173-annexe-1-art-1-mcg",
        "ameli-tarifs-mg-p-15-mcg",
        "jo-decision-uncam-2024-10-29-art-7-i"
      ]
    },
    {
      "code": "MCU",
      "nomenclature": "NGAP",
      "libelle": "Majoration du médecin correspondant hors psychiatre sollicité par le médecin traitant dans les 4 jours ouvrés",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 15,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-mcu",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-78-art-49-4-mcu",
            "ameli-tarifs-mg-p-15-mcu"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-187-annexe-1-art-2-mcu",
        "ameli-tarifs-mg-p-15-mcu",
        "ameli-ngap-p-27-28-art-14-1-6"
      ]
    },
    {
      "code": "MD",
      "nomenclature": "NGAP",
      "libelle": "Majoration de déplacement pour visite à domicile justifiée",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 10,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-179-annexe-1-art-1-md",
            "ameli-tarifs-mg-p-21-22-md",
            "ameli-memo-visites-longues-vsp-p-2-note"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-md",
        "ameli-tarifs-mg-p-21-22-md",
        "ameli-ngap-p-28-art-14-2"
      ]
    },
    {
      "code": "MDD",
      "nomenclature": "NGAP",
      "libelle": "Majoration de déplacement pour visite à domicile justifiée de dimanche et jour férié",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 29.1,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdd",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-81-art-50-3",
            "ameli-tarifs-mg-p-22-mdd"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdd",
        "ameli-tarifs-mg-p-22-mdd",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "code": "MDI",
      "nomenclature": "NGAP",
      "libelle": "majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP) de 00 h 00 à 06 H 00",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 50,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdi",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-81-art-50-3",
            "ameli-tarifs-mg-p-22-mdi"
          ]
        }
      ],
      "sources": [
        "ameli-tarifs-mg-p-22-mdi",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdn-mdi-entete",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdi",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "code": "MDM",
      "nomenclature": "NGAP",
      "libelle": "Majoration de déplacement pour visite à domicile justifiée en montagne",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 15,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdm",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-128-art-80-1-mdm",
            "ameli-tarifs-mg-p-22-mdm",
            "jo-decision-uncam-2024-10-29-art-8-ii"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdm",
        "ameli-tarifs-mg-p-22-mdm",
        "ameli-ngap-p-29-art-14-2-5"
      ]
    },
    {
      "code": "MDN",
      "nomenclature": "NGAP",
      "libelle": "majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP) de 20 H 00 à 00 H 00 et de 06 H 00 à 08 H 00",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 45,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdn",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-81-art-50-3",
            "ameli-tarifs-mg-p-22-mdn"
          ]
        }
      ],
      "sources": [
        "ameli-tarifs-mg-p-22-mdn",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdn-mdi-entete",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdn",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "code": "MEG",
      "nomenclature": "NGAP",
      "libelle": "majoration enfant pour les médecins généralistes",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-172-annexe-1-art-1-meg",
            "ameli-tarifs-mg-p-14-meg",
            "ameli-memo-facturation-mg-p-1-meg"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-31-art-14-7",
        "jo-convention-2024-06-04-p-172-annexe-1-art-1-meg"
      ]
    },
    {
      "code": "MHP",
      "nomenclature": "NGAP",
      "libelle": "Majoration dimanche et nuit hors urgence",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-184-annexe-1-art-2-mhp",
            "ameli-tarifs-mg-p-14-mhp",
            "jo-convention-2024-06-04-p-80-art-50-2-mhp"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-184-annexe-1-art-2-mhp",
        "ameli-tarifs-mg-p-14-mhp",
        "ameli-ngap-p-91-art-22-4"
      ]
    },
    {
      "code": "MIC",
      "nomenclature": "NGAP",
      "libelle": "Majoration pour une consultation longue et complexe par le médecin traitant d’un patient insuffisant cardiaque après hospitalisation pour décompensation cardiaque",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 23,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-174-annexe-1-art-1-mic",
            "ameli-tarifs-mg-p-15-16-mic"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-174-annexe-1-art-1-mic",
        "ameli-tarifs-mg-p-15-16-mic",
        "ameli-ngap-p-52-art-15-5-a"
      ]
    },
    {
      "code": "MIS",
      "nomenclature": "NGAP",
      "libelle": "Majoration pour consultation initiale d’information du patient et de mise en place d’une stratégie thérapeutique pour les patients atteints de cancer ou de pathologie neurologique grave ou neurodégénérative ou d’un trouble du neuro-développement",
      "nature": "majoration",
      "saisie": {
        "codePrestation": "MTX"
      },
      "tarifs": [
        {
          "secteur": "s1",
          "montant": 30,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-177-annexe-1-art-1-mis",
            "ameli-memo-facturation-mg-p-5-mis",
            "ameli-tarifs-mg-p-18-19-mis",
            "ameli-memo-facturation-mg-p-5-note",
            "ameli-ngap-p-72-art-15-9-b-secteur"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-177-annexe-1-art-1-mis",
        "jo-convention-2024-06-04-p-177-annexe-1-art-1-mtx",
        "ameli-ngap-p-72-art-15-9-b-mtx",
        "ameli-ngap-p-74-art-15-9-b-mis"
      ]
    },
    {
      "code": "MM",
      "nomenclature": "NGAP",
      "libelle": "Majoration de nuit de 00h00 à 06H00",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 40,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-179-annexe-1-art-1-mm",
            "ameli-tarifs-mg-p-22-mm"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-mm",
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-nuit-dimanche",
        "ameli-tarifs-mg-p-22-mm",
        "ameli-ngap-p-24-art-14-a-1-bis"
      ]
    },
    {
      "code": "MN",
      "nomenclature": "NGAP",
      "libelle": "Majoration de nuit de 20H00 à 00H00 et de 06H00 à 08H00",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 35,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-179-annexe-1-art-1-mn",
            "ameli-tarifs-mg-p-22-mn"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-mn",
        "jo-convention-2024-06-04-p-179-annexe-1-art-1-nuit-dimanche",
        "ameli-tarifs-mg-p-22-mn",
        "ameli-ngap-p-24-art-14-a-1-bis"
      ]
    },
    {
      "code": "MOP",
      "nomenclature": "NGAP",
      "libelle": "Majoration personnes âgées du médecin non traitant",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "s1",
          "montant": 5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-172-annexe-1-art-1-mop",
            "ameli-tarifs-mg-p-14-15-mop",
            "ameli-tarifs-mg-p-24-note-6",
            "ameli-ngap-p-48-art-15-2-5"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-229-annexe-2-mop",
        "jo-convention-2024-06-04-p-172-annexe-1-art-1-mop",
        "ameli-tarifs-mg-p-14-15-mop"
      ]
    },
    {
      "code": "MRT",
      "nomenclature": "NGAP",
      "libelle": "Majoration du médecin traitant pour la consultation réalisée en urgence sur demande du centre de régulation médicale des urgences",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 15,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-173-annexe-1-art-1-mrt",
            "ameli-tarifs-mg-p-15-mrt",
            "jo-convention-2024-06-04-p-77-art-49-4-mrt"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-173-annexe-1-art-1-mrt",
        "ameli-tarifs-mg-p-15-mrt",
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "code": "MSH",
      "nomenclature": "NGAP",
      "libelle": "majoration de sortie d’hospitalisation",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 23,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-174-annexe-1-art-1-msh",
            "ameli-tarifs-mg-p-16-msh"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-52-53-art-15-5-b",
        "jo-convention-2024-06-04-p-174-annexe-1-art-1-msh",
        "ameli-tarifs-mg-p-16-msh"
      ]
    },
    {
      "code": "MU",
      "nomenclature": "NGAP",
      "libelle": "Majoration d’urgence du médecin généraliste",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 22.6,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-180-annexe-1-art-1-mu",
            "ameli-tarifs-mg-p-23-mu"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-180-annexe-1-art-1-mu",
        "ameli-tarifs-mg-p-23-mu",
        "ameli-ngap-p-25-art-14-1"
      ]
    },
    {
      "code": "MUT",
      "nomenclature": "NGAP",
      "libelle": "Majoration d’urgence du médecin traitant pour adressage vers le médecin correspondant dans les 4 jours ouvrés",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-mut",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-78-art-49-4-mut",
            "ameli-tarifs-mg-p-15-mut"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-187-annexe-1-art-2-mut",
        "ameli-tarifs-mg-p-15-mut",
        "ameli-ngap-p-27-28-art-14-1-6"
      ]
    },
    {
      "code": "MVR",
      "nomenclature": "NGAP",
      "libelle": "Majoration Visite rapide - médecin intervient au domicile du patient dans les 24 heures suivant l’appel de la régulation du SAS",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 10,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-mvr",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-77-art-49-2-mvr",
            "ameli-tarifs-mg-p-14-mvr"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-mvr",
        "ameli-tarifs-mg-p-14-mvr",
        "ameli-ngap-p-27-art-14-1-5"
      ]
    },
    {
      "code": "PIV",
      "nomenclature": "NGAP",
      "libelle": "Majoration pour consultation initiale d’information et organisation de la prise en charge en cas d’infection par le VIH",
      "nature": "majoration",
      "saisie": {
        "codePrestation": "MTX"
      },
      "tarifs": [
        {
          "secteur": "s1",
          "montant": 30,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-177-annexe-1-art-1-piv",
            "ameli-memo-facturation-mg-p-5-piv",
            "ameli-tarifs-mg-p-19-piv",
            "ameli-memo-facturation-mg-p-5-note",
            "ameli-ngap-p-72-art-15-9-b-secteur"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-177-annexe-1-art-1-piv",
        "jo-convention-2024-06-04-p-177-annexe-1-art-1-mtx",
        "ameli-ngap-p-72-art-15-9-b-mtx",
        "ameli-ngap-p-75-art-15-9-b-piv"
      ]
    },
    {
      "code": "SHE",
      "nomenclature": "NGAP",
      "libelle": "majoration pour prise en charge du patient entre 19 h et 21 h sur demande de la régulation SAS en sus de la cotation SNP ou sur demande de la régulation médicale en sus de la MRT",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-183-184-annexe-1-art-2-she",
            "ameli-tarifs-mg-p-14-she",
            "jo-convention-2024-06-04-p-77-art-49-2-she"
          ]
        }
      ],
      "sources": [
        "ameli-tarifs-mg-p-14-she",
        "jo-convention-2024-06-04-p-183-184-annexe-1-art-2-she",
        "ameli-ngap-p-26-art-14-1-3"
      ]
    },
    {
      "code": "SNP",
      "nomenclature": "NGAP",
      "libelle": "Majoration pour soins non programmés",
      "nature": "majoration",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 15,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-180-annexe-1-art-1-snp",
            "ameli-tarifs-mg-p-23-snp"
          ]
        }
      ],
      "sources": [
        "ameli-ngap-p-229-annexe-2-snp",
        "jo-convention-2024-06-04-p-180-annexe-1-art-1-snp",
        "ameli-ngap-p-26-art-14-1-3"
      ]
    },
    {
      "code": "VRD",
      "nomenclature": "NGAP",
      "libelle": "Majoration spécifique de dimanche et jours fériés en cas de visite",
      "nature": "majoration",
      "saisie": {
        "tiersPayantObligatoire": true
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 36.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrd",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-81-art-50-3",
            "ameli-tarifs-mg-p-21-vrd"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrd",
        "jo-convention-2024-06-04-p-187-annexe-1-art-2-pdsa",
        "ameli-ngap-p-90-art-22-3",
        "ameli-tarifs-mg-p-21-vrd",
        "jo-convention-2024-06-04-p-79-art-50-1-dispense"
      ]
    },
    {
      "code": "VRM",
      "nomenclature": "NGAP",
      "libelle": "Majoration spécifique de milieu de nuit 0h-6h en cas de visite",
      "nature": "majoration",
      "saisie": {
        "tiersPayantObligatoire": true
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 66,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrm",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-81-art-50-3",
            "ameli-tarifs-mg-p-21-vrm"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrm",
        "jo-convention-2024-06-04-p-187-annexe-1-art-2-pdsa",
        "ameli-ngap-p-90-art-22-3",
        "ameli-tarifs-mg-p-21-vrm",
        "jo-convention-2024-06-04-p-79-art-50-1-dispense"
      ]
    },
    {
      "code": "VRN",
      "nomenclature": "NGAP",
      "libelle": "Majoration spécifique de nuit 20h-0h/6h-8h en cas de visite",
      "nature": "majoration",
      "saisie": {
        "tiersPayantObligatoire": true
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 52.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrn",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-81-art-50-3",
            "ameli-tarifs-mg-p-20-21-vrn"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrn",
        "jo-convention-2024-06-04-p-187-annexe-1-art-2-pdsa",
        "ameli-ngap-p-90-art-22-3",
        "ameli-tarifs-mg-p-20-21-vrn",
        "jo-convention-2024-06-04-p-79-art-50-1-dispense"
      ]
    },
    {
      "code": "VRS",
      "nomenclature": "NGAP",
      "libelle": "Majoration spécifique de samedi, lundi veille de jour férié et vendredi lendemain de jour férié",
      "nature": "majoration",
      "saisie": {
        "tiersPayantObligatoire": true
      },
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 36.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrs",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-81-art-50-3",
            "ameli-tarifs-mg-p-21-vrs"
          ]
        }
      ],
      "sources": [
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrs",
        "jo-convention-2024-06-04-p-187-annexe-1-art-2-pdsa",
        "jo-decision-uncam-2025-03-19-art-2",
        "ameli-tarifs-mg-p-21-vrs",
        "jo-convention-2024-06-04-p-79-art-50-1-dispense"
      ]
    },
    {
      "code": "ID",
      "nomenclature": "NGAP",
      "libelle": "indemnité forfaitaire de déplacement pour des actes effectués à domicile autre que la visite pour le médecin généraliste",
      "nature": "indemnite",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 3.5,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-180-annexe-1-art-1-id",
            "ameli-tarifs-mg-p-23-id"
          ]
        }
      ],
      "sources": [
        "ameli-tarifs-mg-p-23-id",
        "jo-convention-2024-06-04-p-180-annexe-1-art-1-id"
      ]
    },
    {
      "code": "IK",
      "nomenclature": "NGAP",
      "libelle": "indemnité kilométrique en plaine",
      "nature": "indemnite",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 0.61,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-ik-plaine",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-180-annexe-1-art-1-ik-plaine",
            "ameli-tarifs-mg-p-23-ik"
          ]
        }
      ],
      "sources": [
        "ameli-tarifs-mg-p-23-ik",
        "ameli-ngap-p-19-art-13-c"
      ]
    },
    {
      "code": "IKM",
      "nomenclature": "NGAP",
      "libelle": "indemnité kilométrique en montagne",
      "nature": "indemnite",
      "saisie": {},
      "tarifs": [
        {
          "secteur": "tous",
          "montant": 1,
          "depuis": "2026-01-01",
          "statut": "en-vigueur",
          "sources": [
            "jo-convention-2024-06-04-p-188-annexe-1-art-2-ikm",
            "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026",
            "jo-convention-2024-06-04-p-128-art-80-1-ikm",
            "ameli-tarifs-mg-p-23-ikm"
          ]
        }
      ],
      "sources": [
        "ameli-tarifs-mg-p-23-ikm",
        "ameli-ngap-p-19-art-13-c"
      ]
    }
  ],
  "regles": [
    {
      "id": "ajout-ccp",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "ccp"
          },
          {
            "q": "age",
            "dans": [
              "0-5",
              "6-15",
              "16-25"
            ]
          }
        ]
      },
      "code": "CCP",
      "raison": "Première consultation de contraception, moins de 26 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-31-art-14-8"
      ]
    },
    {
      "id": "ajout-cob-6-15",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "egal": "autre"
          },
          {
            "q": "age",
            "egal": "6-15"
          }
        ]
      },
      "code": "COB",
      "raison": "Examen obligatoire de l'enfant, 6 ans et plus",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "ajout-cod",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "egal": "autre"
          },
          {
            "q": "age",
            "egal": "0-5"
          }
        ]
      },
      "code": "COD",
      "raison": "Examen obligatoire de l'enfant, moins de 6 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "ajout-coe",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "dans": [
              "coe-8j",
              "coe-8-10m",
              "coe-23-25m"
            ]
          },
          {
            "q": "age",
            "egal": "0-5"
          }
        ]
      },
      "code": "COE",
      "raison": "Examen obligatoire donnant lieu à certificat",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-9-coe"
      ]
    },
    {
      "id": "ajout-crd",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "CRD",
      "raison": "Garde régulée, le dimanche ou un jour férié",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "ameli-ngap-p-90-art-22-3-remplacant",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "ajout-crm",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "egal": "0-6"
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "CRM",
      "raison": "Garde régulée, en milieu de nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "ameli-ngap-p-90-art-22-3-remplacant",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "ajout-crn",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "CRN",
      "raison": "Garde régulée, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "ameli-ngap-p-90-art-22-3-remplacant",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "ajout-crs",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "samedi-aprem",
                  "pont"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "CRS",
      "raison": "Garde régulée, samedi ou jour de pont",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "ameli-ngap-p-90-art-22-3-remplacant",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite",
        "jo-decision-uncam-2025-03-19-art-2"
      ]
    },
    {
      "id": "ajout-f",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          }
        ]
      },
      "code": "F",
      "raison": "Urgence, le dimanche ou un jour férié",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence"
      ]
    },
    {
      "id": "ajout-f-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          }
        ]
      },
      "code": "F",
      "raison": "Urgence, le dimanche ou un jour férié",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence"
      ]
    },
    {
      "id": "ajout-f-domicile-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          }
        ]
      },
      "code": "F",
      "raison": "Urgence choisie, le dimanche ou un jour férié",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "ajout-gl1",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "q": "hospitDelai",
            "dans": [
              "30j",
              "45j"
            ]
          },
          {
            "un": [
              {
                "q": "hospitMotif",
                "egal": "autre"
              },
              {
                "tous": [
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "45j"
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "GL1",
      "raison": "Sortie d'hospitalisation depuis 45 jours au plus",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a",
        "jo-decision-uncam-2024-10-29-art-7-viii"
      ]
    },
    {
      "id": "ajout-gl1-sans-msh-mic",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "secteur",
            "egal": "s2"
          },
          {
            "q": "c2s",
            "egal": false
          }
        ]
      },
      "code": "GL1",
      "raison": "Sortie d’hospitalisation depuis 45 jours au plus",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a",
        "jo-decision-uncam-2024-10-29-art-7-viii",
        "ameli-ngap-p-51-art-15-5-c2s"
      ]
    },
    {
      "id": "ajout-gl2",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "deprescription"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          }
        ]
      },
      "code": "GL2",
      "raison": "Déprescription, au moins 10 lignes de traitement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-b",
        "jo-decision-uncam-2024-10-29-art-7-viii"
      ]
    },
    {
      "id": "ajout-ik-plaine-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "dans": [
              "urgence",
              "deplacement"
            ]
          },
          {
            "tous": [
              {
                "non": {
                  "q": "actes",
                  "contient": "visite-longue"
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-choix-vl-non-due",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "dans": [
              "urgence",
              "deplacement"
            ]
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "non": {
                  "un": [
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "neurodegeneratif"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "80-ald"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        },
                        {
                          "q": "age",
                          "dans": [
                            "80",
                            "81-plus"
                          ]
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "relation",
                          "egal": "choisit"
                        },
                        {
                          "un": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-ald"
                            },
                            {
                              "tous": [
                                {
                                  "q": "vlContexte",
                                  "egal": "premiere-visite-80"
                                },
                                {
                                  "q": "age",
                                  "egal": "81-plus"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-garde",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "ouvre"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "ouvre"
                  },
                  {
                    "q": "heure",
                    "egal": "0-6"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "dans": [
                      "samedi-aprem",
                      "pont"
                    ]
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-90-91-art-22-3-non-cumul"
      ]
    },
    {
      "id": "ajout-ik-plaine-md",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": false
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdd",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdd-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdd-samedi",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "samedi-aprem"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdi",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdi-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdn",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdn-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdn-choix-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mdn-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mu",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "tous": [
              {
                "non": {
                  "q": "actes",
                  "contient": "visite-longue"
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-mu-vl-non-due",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "non": {
                  "un": [
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "neurodegeneratif"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "80-ald"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        },
                        {
                          "q": "age",
                          "dans": [
                            "80",
                            "81-plus"
                          ]
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "relation",
                          "egal": "choisit"
                        },
                        {
                          "un": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-ald"
                            },
                            {
                              "tous": [
                                {
                                  "q": "vlContexte",
                                  "egal": "premiere-visite-80"
                                },
                                {
                                  "q": "age",
                                  "egal": "81-plus"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-pont",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "egal": "pont"
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-vl",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "neurodegeneratif"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "80-ald"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "choisit"
                  },
                  {
                    "un": [
                      {
                        "q": "vlContexte",
                        "egal": "premiere-visite-ald"
                      },
                      {
                        "tous": [
                          {
                            "q": "vlContexte",
                            "egal": "premiere-visite-80"
                          },
                          {
                            "q": "age",
                            "egal": "81-plus"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ik-plaine-vsp",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "actes",
                "contient": "soins-palliatifs"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "premier",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              },
              {
                "q": "relation",
                "egal": "mt"
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": false
          },
          {
            "q": "distanceAller",
            "plusDe": 2
          }
        ]
      },
      "code": "IK",
      "quantite": {
        "q": "distanceAller",
        "moins": 2,
        "allerRetour": true
      },
      "raison": "Plaine : aller et retour, 2 km déduits chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-ikm-montagne-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "dans": [
              "urgence",
              "deplacement"
            ]
          },
          {
            "tous": [
              {
                "non": {
                  "q": "actes",
                  "contient": "visite-longue"
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-choix-vl-non-due",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "dans": [
              "urgence",
              "deplacement"
            ]
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "non": {
                  "un": [
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "neurodegeneratif"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "80-ald"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        },
                        {
                          "q": "age",
                          "dans": [
                            "80",
                            "81-plus"
                          ]
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "relation",
                          "egal": "choisit"
                        },
                        {
                          "un": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-ald"
                            },
                            {
                              "tous": [
                                {
                                  "q": "vlContexte",
                                  "egal": "premiere-visite-80"
                                },
                                {
                                  "q": "age",
                                  "egal": "81-plus"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-garde",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "ouvre"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "ouvre"
                  },
                  {
                    "q": "heure",
                    "egal": "0-6"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "dans": [
                      "samedi-aprem",
                      "pont"
                    ]
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3",
        "ameli-ngap-p-90-91-art-22-3-non-cumul"
      ]
    },
    {
      "id": "ajout-ikm-montagne-md",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": false
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdd",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdd-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdd-samedi",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "samedi-aprem"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdi",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdi-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdn",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdn-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdn-choix-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mdn-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mu",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "tous": [
              {
                "non": {
                  "q": "actes",
                  "contient": "visite-longue"
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-mu-vl-non-due",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "non": {
                  "un": [
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "neurodegeneratif"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "80-ald"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        },
                        {
                          "q": "age",
                          "dans": [
                            "80",
                            "81-plus"
                          ]
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "relation",
                          "egal": "choisit"
                        },
                        {
                          "un": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-ald"
                            },
                            {
                              "tous": [
                                {
                                  "q": "vlContexte",
                                  "egal": "premiere-visite-80"
                                },
                                {
                                  "q": "age",
                                  "egal": "81-plus"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-pont",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "egal": "pont"
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-vl",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "neurodegeneratif"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "80-ald"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "choisit"
                  },
                  {
                    "un": [
                      {
                        "q": "vlContexte",
                        "egal": "premiere-visite-ald"
                      },
                      {
                        "tous": [
                          {
                            "q": "vlContexte",
                            "egal": "premiere-visite-80"
                          },
                          {
                            "q": "age",
                            "egal": "81-plus"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-ikm-montagne-vsp",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "actes",
                "contient": "soins-palliatifs"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "premier",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              },
              {
                "q": "relation",
                "egal": "mt"
              }
            ]
          },
          {
            "q": "memeAgglomeration",
            "egal": false
          },
          {
            "q": "trajetMontagne",
            "egal": true
          },
          {
            "q": "distanceAller",
            "plusDe": 1
          }
        ]
      },
      "code": "IKM",
      "quantite": {
        "q": "distanceAller",
        "moins": 1,
        "allerRetour": true
      },
      "raison": "Montagne : aller et retour, 1 km déduit chacun",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c",
        "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md",
        "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "ajout-imt",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "imt"
          },
          {
            "q": "relation",
            "egal": "choisit"
          },
          {
            "q": "imtAld",
            "egal": true
          }
        ]
      },
      "code": "IMT",
      "raison": "Patient en ALD qui te déclare médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-83-art-18-2"
      ]
    },
    {
      "id": "ajout-mcg",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "adresseParMt",
            "egal": true
          }
        ]
      },
      "code": "MCG",
      "raison": "Adressé par son médecin traitant, retour écrit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mcg-hors-plage",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          },
          {
            "non": {
              "tous": [
                {
                  "q": "jour",
                  "dans": [
                    "ouvre",
                    "samedi-matin"
                  ]
                },
                {
                  "q": "heure",
                  "dans": [
                    "jour",
                    "19-20"
                  ]
                }
              ]
            }
          },
          {
            "non": {
              "tous": [
                {
                  "q": "jour",
                  "dans": [
                    "ouvre",
                    "samedi-matin"
                  ]
                },
                {
                  "q": "heure",
                  "egal": "20-21"
                }
              ]
            }
          },
          {
            "q": "adresseParMt",
            "egal": true
          }
        ]
      },
      "code": "MCG",
      "raison": "Adressé par son médecin traitant, retour écrit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mcg-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "adresseParMt",
            "egal": true
          }
        ]
      },
      "code": "MCG",
      "raison": "Adressé par son médecin traitant, retour écrit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mcg-soir-garde",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          },
          {
            "q": "adresseParMt",
            "egal": true
          }
        ]
      },
      "code": "MCG",
      "raison": "Adressé par son médecin traitant, retour écrit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mcg-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "teleconsultation"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "tcParcours",
                    "dans": [
                      "oriente",
                      "exception"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "adresseParMt",
            "egal": true
          }
        ]
      },
      "code": "MCG",
      "raison": "Adressé par son médecin traitant, retour écrit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mcg-teleconsultation-hors-plage",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "teleconsultation"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "tcParcours",
                    "dans": [
                      "oriente",
                      "exception"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          },
          {
            "non": {
              "tous": [
                {
                  "q": "jour",
                  "dans": [
                    "ouvre",
                    "samedi-matin"
                  ]
                },
                {
                  "q": "heure",
                  "dans": [
                    "jour",
                    "19-20"
                  ]
                }
              ]
            }
          },
          {
            "non": {
              "tous": [
                {
                  "q": "jour",
                  "dans": [
                    "ouvre",
                    "samedi-matin"
                  ]
                },
                {
                  "q": "heure",
                  "egal": "20-21"
                }
              ]
            }
          },
          {
            "q": "adresseParMt",
            "egal": true
          }
        ]
      },
      "code": "MCG",
      "raison": "Adressé par son médecin traitant, retour écrit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mcg-teleconsultation-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "teleconsultation"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "tcParcours",
                    "dans": [
                      "oriente",
                      "exception"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "adresseParMt",
            "egal": true
          }
        ]
      },
      "code": "MCG",
      "raison": "Adressé par son médecin traitant, retour écrit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mcu",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          },
          {
            "q": "sollicite4j",
            "egal": true
          }
        ]
      },
      "code": "MCU",
      "raison": "Sollicité, reçu dans les 4 jours ouvrés",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mcu"
      ]
    },
    {
      "id": "ajout-mcu-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "teleconsultation"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "tcParcours",
                    "dans": [
                      "oriente",
                      "exception"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          },
          {
            "q": "sollicite4j",
            "egal": true
          }
        ]
      },
      "code": "MCU",
      "raison": "Sollicité, reçu dans les 4 jours ouvrés",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mcu",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-md-etablissement",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          }
        ]
      },
      "code": "MD",
      "raison": "Le patient ne peut pas venir au cabinet",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-memo-visites-longues-vsp-p-2-note"
      ]
    },
    {
      "id": "ajout-md-pont",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "q": "jour",
            "egal": "pont"
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          }
        ]
      },
      "code": "MD",
      "raison": "Le patient ne peut pas venir au cabinet",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-memo-visites-longues-vsp-p-2-note"
      ]
    },
    {
      "id": "ajout-md-premier",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": false
          }
        ]
      },
      "code": "MD",
      "raison": "Le patient ne peut pas venir au cabinet",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-memo-visites-longues-vsp-p-2-note"
      ]
    },
    {
      "id": "ajout-md-premier-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "tous": [
              {
                "non": {
                  "q": "actes",
                  "contient": "visite-longue"
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          }
        ]
      },
      "code": "MD",
      "raison": "Le patient ne peut pas venir au cabinet",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-memo-visites-longues-vsp-p-2-note"
      ]
    },
    {
      "id": "ajout-md-premier-choix-vl-non-due",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "non": {
                  "un": [
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "neurodegeneratif"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "80-ald"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        },
                        {
                          "q": "age",
                          "dans": [
                            "80",
                            "81-plus"
                          ]
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "relation",
                          "egal": "choisit"
                        },
                        {
                          "un": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-ald"
                            },
                            {
                              "tous": [
                                {
                                  "q": "vlContexte",
                                  "egal": "premiere-visite-80"
                                },
                                {
                                  "q": "age",
                                  "egal": "81-plus"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          }
        ]
      },
      "code": "MD",
      "raison": "Le patient ne peut pas venir au cabinet",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-memo-visites-longues-vsp-p-2-note"
      ]
    },
    {
      "id": "ajout-md-premier-vl",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "neurodegeneratif"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "80-ald"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "choisit"
                  },
                  {
                    "un": [
                      {
                        "q": "vlContexte",
                        "egal": "premiere-visite-ald"
                      },
                      {
                        "tous": [
                          {
                            "q": "vlContexte",
                            "egal": "premiere-visite-80"
                          },
                          {
                            "q": "age",
                            "egal": "81-plus"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "soins-palliatifs"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "MD",
      "raison": "Le patient ne peut pas venir au cabinet",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-memo-visites-longues-vsp-p-2-note"
      ]
    },
    {
      "id": "ajout-mdd",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          }
        ]
      },
      "code": "MDD",
      "raison": "Visite justifiée, le dimanche ou un jour férié",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "ajout-mdd-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          }
        ]
      },
      "code": "MDD",
      "raison": "Déplacement choisi : visite justifiée, le dimanche",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-29-art-14-2-3",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence"
      ]
    },
    {
      "id": "ajout-mdd-etablissement",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          }
        ]
      },
      "code": "MDD",
      "raison": "Visite justifiée le dimanche, en établissement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "id": "ajout-mdd-samedi",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "samedi-aprem"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          }
        ]
      },
      "code": "MDD",
      "raison": "Visite justifiée, à partir du samedi midi",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2",
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "id": "ajout-mdd-samedi-etablissement",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "samedi-aprem"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          }
        ]
      },
      "code": "MDD",
      "raison": "Visite justifiée le samedi, en établissement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2"
      ]
    },
    {
      "id": "ajout-mdi",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MDI",
      "raison": "Visite justifiée, en milieu de nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ajout-mdi-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          }
        ]
      },
      "code": "MDI",
      "raison": "Déplacement choisi : visite justifiée, milieu de nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence"
      ]
    },
    {
      "id": "ajout-mdi-etablissement",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MDI",
      "raison": "Visite justifiée en milieu de nuit, en établissement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ajout-mdm-etablissement",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "montagne",
            "egal": true
          }
        ]
      },
      "code": "MDM",
      "raison": "Visite justifiée, cabinet ou domicile en montagne",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "jo-decision-uncam-2024-10-29-art-8-ii",
        "jo-convention-2024-06-04-p-128-art-80-1-mdm",
        "jo-convention-2024-06-04-p-128-art-80-3",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4"
      ]
    },
    {
      "id": "ajout-mdm-pont",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "q": "jour",
            "egal": "pont"
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "montagne",
            "egal": true
          }
        ]
      },
      "code": "MDM",
      "raison": "Visite justifiée, cabinet ou domicile en montagne",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "jo-decision-uncam-2024-10-29-art-8-ii",
        "jo-convention-2024-06-04-p-128-art-80-1-mdm",
        "jo-convention-2024-06-04-p-128-art-80-3",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4"
      ]
    },
    {
      "id": "ajout-mdm-premier",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": false
          },
          {
            "q": "montagne",
            "egal": true
          }
        ]
      },
      "code": "MDM",
      "raison": "Visite justifiée, cabinet ou domicile en montagne",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "jo-decision-uncam-2024-10-29-art-8-ii",
        "jo-convention-2024-06-04-p-128-art-80-1-mdm",
        "jo-convention-2024-06-04-p-128-art-80-3",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4"
      ]
    },
    {
      "id": "ajout-mdm-premier-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "tous": [
              {
                "non": {
                  "q": "actes",
                  "contient": "visite-longue"
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "montagne",
            "egal": true
          }
        ]
      },
      "code": "MDM",
      "raison": "Visite justifiée, cabinet ou domicile en montagne",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "jo-decision-uncam-2024-10-29-art-8-ii",
        "jo-convention-2024-06-04-p-128-art-80-1-mdm",
        "jo-convention-2024-06-04-p-128-art-80-3",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4"
      ]
    },
    {
      "id": "ajout-mdm-premier-choix-vl-non-due",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "non": {
                  "un": [
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "neurodegeneratif"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "80-ald"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        },
                        {
                          "q": "age",
                          "dans": [
                            "80",
                            "81-plus"
                          ]
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "relation",
                          "egal": "choisit"
                        },
                        {
                          "un": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-ald"
                            },
                            {
                              "tous": [
                                {
                                  "q": "vlContexte",
                                  "egal": "premiere-visite-80"
                                },
                                {
                                  "q": "age",
                                  "egal": "81-plus"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          },
          {
            "q": "montagne",
            "egal": true
          }
        ]
      },
      "code": "MDM",
      "raison": "Visite justifiée, cabinet ou domicile en montagne",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "jo-decision-uncam-2024-10-29-art-8-ii",
        "jo-convention-2024-06-04-p-128-art-80-1-mdm",
        "jo-convention-2024-06-04-p-128-art-80-3",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4"
      ]
    },
    {
      "id": "ajout-mdm-premier-vl",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "neurodegeneratif"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "80-ald"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "choisit"
                  },
                  {
                    "un": [
                      {
                        "q": "vlContexte",
                        "egal": "premiere-visite-ald"
                      },
                      {
                        "tous": [
                          {
                            "q": "vlContexte",
                            "egal": "premiere-visite-80"
                          },
                          {
                            "q": "age",
                            "egal": "81-plus"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "soins-palliatifs"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              }
            ]
          },
          {
            "q": "montagne",
            "egal": true
          }
        ]
      },
      "code": "MDM",
      "raison": "Visite justifiée, cabinet ou domicile en montagne",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "jo-decision-uncam-2024-10-29-art-8-ii",
        "jo-convention-2024-06-04-p-128-art-80-1-mdm",
        "jo-convention-2024-06-04-p-128-art-80-3",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-29-art-14-2-4"
      ]
    },
    {
      "id": "ajout-mdn",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MDN",
      "raison": "Visite justifiée, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ajout-mdn-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          }
        ]
      },
      "code": "MDN",
      "raison": "Déplacement choisi : visite justifiée, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence"
      ]
    },
    {
      "id": "ajout-mdn-choix-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "deplacement"
          }
        ]
      },
      "code": "MDN",
      "raison": "Déplacement choisi : visite justifiée, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence"
      ]
    },
    {
      "id": "ajout-mdn-etablissement",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MDN",
      "raison": "Visite justifiée la nuit, en établissement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ajout-mdn-etablissement-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MDN",
      "raison": "Visite justifiée la nuit, en établissement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ajout-mdn-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": false
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MDN",
      "raison": "Visite justifiée, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ajout-meg",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "age",
            "egal": "0-5"
          }
        ]
      },
      "code": "MEG",
      "raison": "Enfant de moins de 6 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-31-art-14-7"
      ]
    },
    {
      "id": "ajout-meg-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "a-preciser",
                  "premier",
                  "famille",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              }
            ]
          },
          {
            "q": "age",
            "egal": "0-5"
          }
        ]
      },
      "code": "MEG",
      "raison": "Enfant de moins de 6 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-31-art-14-7"
      ]
    },
    {
      "id": "ajout-meg-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "teleconsultation"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "tcParcours",
                    "dans": [
                      "oriente",
                      "exception"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "age",
            "egal": "0-5"
          }
        ]
      },
      "code": "MEG",
      "raison": "Enfant de moins de 6 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-31-art-14-7",
        "ameli-memo-telemedecine-p-1-meg",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mhp",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  },
                  {
                    "non": {
                      "tous": [
                        {
                          "q": "jour",
                          "dans": [
                            "ouvre",
                            "samedi-matin"
                          ]
                        },
                        {
                          "q": "heure",
                          "egal": "20-21"
                        }
                      ]
                    }
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "heure",
                    "egal": "0-6"
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "0-6",
                      "6-8"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          }
        ]
      },
      "code": "MHP",
      "raison": "Nuit ou dimanche, hors régulation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa"
      ]
    },
    {
      "id": "ajout-mhp-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  },
                  {
                    "non": {
                      "tous": [
                        {
                          "q": "jour",
                          "dans": [
                            "ouvre",
                            "samedi-matin"
                          ]
                        },
                        {
                          "q": "heure",
                          "egal": "20-21"
                        }
                      ]
                    }
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "heure",
                    "egal": "0-6"
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "0-6",
                      "6-8"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          }
        ]
      },
      "code": "MHP",
      "raison": "Nuit ou dimanche, hors régulation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa"
      ]
    },
    {
      "id": "ajout-mhp-domicile-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          }
        ]
      },
      "code": "MHP",
      "raison": "Nuit ou dimanche, hors régulation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa"
      ]
    },
    {
      "id": "ajout-mhp-domicile-suivant",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  },
                  {
                    "non": {
                      "tous": [
                        {
                          "q": "jour",
                          "dans": [
                            "ouvre",
                            "samedi-matin"
                          ]
                        },
                        {
                          "q": "heure",
                          "egal": "20-21"
                        }
                      ]
                    }
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "heure",
                    "egal": "0-6"
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "0-6",
                      "6-8"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          }
        ]
      },
      "code": "MHP",
      "raison": "Nuit ou dimanche, hors régulation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-mhp-domicile-suivant-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          }
        ]
      },
      "code": "MHP",
      "raison": "Nuit ou dimanche, hors régulation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ajout-mhp-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          }
        ]
      },
      "code": "MHP",
      "raison": "Nuit ou dimanche, hors régulation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa"
      ]
    },
    {
      "id": "ajout-mhp-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "teleconsultation"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "tcParcours",
                    "dans": [
                      "oriente",
                      "exception"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "0-6",
                      "6-8"
                    ]
                  },
                  {
                    "non": {
                      "tous": [
                        {
                          "q": "jour",
                          "dans": [
                            "ouvre",
                            "samedi-matin"
                          ]
                        },
                        {
                          "q": "heure",
                          "egal": "20-21"
                        }
                      ]
                    }
                  }
                ]
              },
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              }
            ]
          }
        ]
      },
      "code": "MHP",
      "raison": "Nuit ou dimanche, hors régulation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mhp-teleconsultation-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "teleconsultation"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "tcParcours",
                    "dans": [
                      "oriente",
                      "exception"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "adresse",
            "egal": "non"
          }
        ]
      },
      "code": "MHP",
      "raison": "Nuit ou dimanche, hors régulation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mic",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "hospitMotif",
                "egal": "insuffisance-cardiaque"
              },
              {
                "q": "hospitDelai",
                "dans": [
                  "30j",
                  "45j",
                  "2mois"
                ]
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "MIC",
      "raison": "Insuffisant cardiaque, avant la fin du 2e mois",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-51-art-15-5-c2s",
        "ameli-ngap-p-51-art-15-5-tarif-opposable"
      ]
    },
    {
      "id": "ajout-mic-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "a-preciser",
                  "premier",
                  "famille",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "hospitMotif",
                "egal": "insuffisance-cardiaque"
              },
              {
                "q": "hospitDelai",
                "dans": [
                  "30j",
                  "45j",
                  "2mois"
                ]
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "MIC",
      "raison": "Insuffisant cardiaque, avant la fin du 2e mois",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-51-art-15-5-c2s",
        "ameli-ngap-p-51-art-15-5-tarif-opposable"
      ]
    },
    {
      "id": "ajout-mis",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "annonce"
          },
          {
            "q": "annonceMotif",
            "egal": "mis"
          },
          {
            "q": "secteur",
            "egal": "s1"
          }
        ]
      },
      "code": "MIS",
      "raison": "Après l’annonce d’une pathologie grave",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-74-art-15-9-b-mis",
        "ameli-ngap-p-74-art-15-9-b-mis-une-fois",
        "ameli-ngap-p-72-art-15-9-b-secteur"
      ]
    },
    {
      "id": "ajout-mm",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MM",
      "raison": "Urgence, en milieu de nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-24-art-14-a-1-bis"
      ]
    },
    {
      "id": "ajout-mm-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MM",
      "raison": "Urgence, en milieu de nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-24-art-14-a-1-bis"
      ]
    },
    {
      "id": "ajout-mm-domicile-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          }
        ]
      },
      "code": "MM",
      "raison": "Urgence choisie, en milieu de nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "ajout-mn",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MN",
      "raison": "Urgence, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-24-art-14-a-1-bis"
      ]
    },
    {
      "id": "ajout-mn-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MN",
      "raison": "Urgence, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-24-art-14-a-1-bis"
      ]
    },
    {
      "id": "ajout-mn-domicile-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          }
        ]
      },
      "code": "MN",
      "raison": "Urgence choisie, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "ajout-mn-domicile-choix-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          }
        ]
      },
      "code": "MN",
      "raison": "Urgence choisie, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "ajout-mn-domicile-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MN",
      "raison": "Urgence, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-24-art-14-a-1-bis"
      ]
    },
    {
      "id": "ajout-mn-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "code": "MN",
      "raison": "Urgence, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-24-art-14-a-1-bis"
      ]
    },
    {
      "id": "ajout-mop",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "age",
            "egal": "81-plus"
          },
          {
            "q": "relation",
            "egal": "sans-mt"
          },
          {
            "q": "secteur",
            "egal": "s1"
          }
        ]
      },
      "code": "MOP",
      "raison": "Plus de 80 ans, sans médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5",
        "ameli-tarifs-mg-p-24-note-6"
      ]
    },
    {
      "id": "ajout-mop-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "a-preciser",
                  "premier",
                  "famille",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              }
            ]
          },
          {
            "q": "age",
            "egal": "81-plus"
          },
          {
            "q": "relation",
            "egal": "sans-mt"
          },
          {
            "q": "secteur",
            "egal": "s1"
          }
        ]
      },
      "code": "MOP",
      "raison": "Plus de 80 ans, sans médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5",
        "ameli-tarifs-mg-p-24-note-6"
      ]
    },
    {
      "id": "ajout-mop-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "teleconsultation"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "tcParcours",
                    "dans": [
                      "oriente",
                      "exception"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "age",
            "egal": "81-plus"
          },
          {
            "q": "relation",
            "egal": "sans-mt"
          },
          {
            "q": "secteur",
            "egal": "s1"
          }
        ]
      },
      "code": "MOP",
      "raison": "Plus de 80 ans, sans médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5",
        "ameli-tarifs-mg-p-24-note-6"
      ]
    },
    {
      "id": "ajout-mph-apa",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "apa"
          },
          {
            "un": [
              {
                "q": "relation",
                "dans": [
                  "associe",
                  "autre-mt",
                  "sans-mt",
                  "choisit"
                ]
              },
              {
                "q": "age",
                "dans": [
                  "0-5",
                  "6-15",
                  "16-25",
                  "26-79"
                ]
              }
            ]
          }
        ]
      },
      "code": "MPH",
      "raison": "Dossier d'allocation personnalisée d'autonomie (APA)",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-xiv-b",
        "jo-convention-2024-06-04-p-126-art-78-1-mph-apa",
        "ameli-ngap-p-67-68-art-15-9-a-mph"
      ]
    },
    {
      "id": "ajout-mph-changement-mt",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "changement-mt"
          }
        ]
      },
      "code": "MPH",
      "raison": "Passage de dossier, handicap sévère",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-69-art-15-9-a-mph-2",
        "ameli-ngap-p-67-68-art-15-9-a-mph"
      ]
    },
    {
      "id": "ajout-mph-mdph",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "mdph"
          }
        ]
      },
      "code": "MPH",
      "raison": "Premier certificat MDPH complet",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-68-art-15-9-a-mph-1",
        "ameli-ngap-p-67-68-art-15-9-a-mph"
      ]
    },
    {
      "id": "ajout-mrt",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "MRT",
      "raison": "Médecin traitant, à la demande du 15",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt",
        "jo-convention-2024-06-04-p-77-art-49-4-mrt"
      ]
    },
    {
      "id": "ajout-mrt-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "MRT",
      "raison": "Médecin traitant, à la demande du 15",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt",
        "jo-convention-2024-06-04-p-77-art-49-4-mrt"
      ]
    },
    {
      "id": "ajout-msh",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "hospitMotif",
                "egal": "severe"
              },
              {
                "q": "hospitDelai",
                "egal": "30j"
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "MSH",
      "raison": "Sortie d’hospitalisation depuis 30 jours au plus",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-53-art-15-5-b",
        "ameli-ngap-p-51-art-15-5-c2s",
        "ameli-ngap-p-51-art-15-5-tarif-opposable"
      ]
    },
    {
      "id": "ajout-msh-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "a-preciser",
                  "premier",
                  "famille",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "hospitMotif",
                "egal": "severe"
              },
              {
                "q": "hospitDelai",
                "egal": "30j"
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "MSH",
      "raison": "Sortie d’hospitalisation depuis 30 jours au plus",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-53-art-15-5-b",
        "ameli-ngap-p-51-art-15-5-c2s",
        "ameli-ngap-p-51-art-15-5-tarif-opposable"
      ]
    },
    {
      "id": "ajout-mu",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "non": {
              "un": [
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "vlContexte",
                      "egal": "neurodegeneratif"
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "vlContexte",
                      "egal": "80-ald"
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    },
                    {
                      "q": "age",
                      "dans": [
                        "80",
                        "81-plus"
                      ]
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "choisit"
                    },
                    {
                      "un": [
                        {
                          "q": "vlContexte",
                          "egal": "premiere-visite-ald"
                        },
                        {
                          "tous": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-80"
                            },
                            {
                              "q": "age",
                              "egal": "81-plus"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      "code": "MU",
      "raison": "Consultations interrompues pour partir sur-le-champ",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-25-art-14-1",
        "ameli-ngap-p-25-art-14-1-cumul",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "ajout-mu-choix",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          },
          {
            "tous": [
              {
                "non": {
                  "q": "actes",
                  "contient": "visite-longue"
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          }
        ]
      },
      "code": "MU",
      "raison": "Consultations interrompues pour partir sur-le-champ",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-25-art-14-1",
        "ameli-ngap-p-25-art-14-1-cumul",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "ajout-mu-choix-vl-non-due",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "non": {
                  "un": [
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "neurodegeneratif"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "80-ald"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        },
                        {
                          "q": "age",
                          "dans": [
                            "80",
                            "81-plus"
                          ]
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "relation",
                          "egal": "choisit"
                        },
                        {
                          "un": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-ald"
                            },
                            {
                              "tous": [
                                {
                                  "q": "vlContexte",
                                  "egal": "premiere-visite-80"
                                },
                                {
                                  "q": "age",
                                  "egal": "81-plus"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          }
        ]
      },
      "code": "MU",
      "raison": "Consultations interrompues pour partir sur-le-champ",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-25-art-14-1",
        "ameli-ngap-p-25-art-14-1-cumul",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "ajout-mut",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "adressage-4j"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          }
        ]
      },
      "code": "MUT",
      "raison": "Adressé à un spécialiste sous 4 jours ouvrés",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut"
      ]
    },
    {
      "id": "ajout-mut-hors-plage",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "adressage-4j"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "non": {
              "tous": [
                {
                  "q": "jour",
                  "dans": [
                    "ouvre",
                    "samedi-matin"
                  ]
                },
                {
                  "q": "heure",
                  "dans": [
                    "jour",
                    "19-20"
                  ]
                }
              ]
            }
          },
          {
            "q": "garde",
            "egal": false
          }
        ]
      },
      "code": "MUT",
      "raison": "Adressé à un spécialiste sous 4 jours ouvrés",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut"
      ]
    },
    {
      "id": "ajout-mut-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "actes",
            "contient": "adressage-4j"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "MUT",
      "raison": "Adressé à un spécialiste sous 4 jours ouvrés",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-mvr",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "sas24h",
            "egal": true
          }
        ]
      },
      "code": "MVR",
      "raison": "Visite sous 24 heures après l’appel du SAS",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-27-art-14-1-5",
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-5",
        "jo-convention-2024-06-04-p-77-art-49-2-mvr"
      ]
    },
    {
      "id": "ajout-mvr-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "sas24h",
            "egal": true
          }
        ]
      },
      "code": "MVR",
      "raison": "Visite sous 24 heures après l’appel du SAS",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-27-art-14-1-5",
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-5",
        "jo-convention-2024-06-04-p-77-art-49-2-mvr"
      ]
    },
    {
      "id": "ajout-piv",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "annonce"
          },
          {
            "q": "annonceMotif",
            "egal": "piv"
          },
          {
            "q": "secteur",
            "egal": "s1"
          }
        ]
      },
      "code": "PIV",
      "raison": "Après l’annonce d’une infection par le VIH",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-75-art-15-9-b-piv",
        "ameli-ngap-p-75-art-15-9-b-piv-une-fois",
        "ameli-ngap-p-72-art-15-9-b-secteur"
      ]
    },
    {
      "id": "ajout-rqd",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "teleexpertise-demandee"
          }
        ]
      },
      "code": "RQD",
      "raison": "Demande de téléexpertise, consentement recueilli",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-40-art-14-9-6-derogation",
        "ameli-ngap-p-39-40-art-14-9-6-limite"
      ]
    },
    {
      "id": "ajout-rqd-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "a-preciser",
                  "premier",
                  "famille",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              }
            ]
          },
          {
            "q": "actes",
            "contient": "teleexpertise-demandee"
          }
        ]
      },
      "code": "RQD",
      "raison": "Demande de téléexpertise, consentement recueilli",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-40-art-14-9-6-derogation",
        "ameli-ngap-p-39-40-art-14-9-6-limite"
      ]
    },
    {
      "id": "ajout-rqd-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "actes",
            "contient": "teleexpertise-demandee"
          }
        ]
      },
      "code": "RQD",
      "raison": "Demande de téléexpertise, consentement recueilli",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-40-art-14-9-6-derogation",
        "ameli-ngap-p-39-40-art-14-9-6-limite"
      ]
    },
    {
      "id": "ajout-rqd-teleconsultation-parcours",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "non": {
              "q": "relation",
              "egal": "mt"
            }
          },
          {
            "q": "tcParcours",
            "dans": [
              "oriente",
              "exception"
            ]
          },
          {
            "q": "actes",
            "contient": "teleexpertise-demandee"
          }
        ]
      },
      "code": "RQD",
      "raison": "Demande de téléexpertise, consentement recueilli",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-40-art-14-9-6-derogation",
        "ameli-ngap-p-39-40-art-14-9-6-limite"
      ]
    },
    {
      "id": "ajout-she",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "egal": "19-20"
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SHE",
      "raison": "Entre 19 h et 21 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "jo-convention-2024-06-04-p-77-art-49-2-she"
      ]
    },
    {
      "id": "ajout-she-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "egal": "19-20"
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SHE",
      "raison": "Entre 19 h et 21 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "jo-convention-2024-06-04-p-77-art-49-2-she"
      ]
    },
    {
      "id": "ajout-she-domicile-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SHE",
      "raison": "Entre 19 h et 21 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "jo-convention-2024-06-04-p-77-art-49-2-she"
      ]
    },
    {
      "id": "ajout-she-mrt",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "egal": "19-20"
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SHE",
      "raison": "Entre 19 h et 21 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-2-she",
        "jo-convention-2024-06-04-p-77-art-49-4-mrt-non-cumul"
      ]
    },
    {
      "id": "ajout-she-mrt-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SHE",
      "raison": "Entre 19 h et 21 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-2-she",
        "jo-convention-2024-06-04-p-77-art-49-4-mrt-non-cumul"
      ]
    },
    {
      "id": "ajout-she-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SHE",
      "raison": "Entre 19 h et 21 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "jo-convention-2024-06-04-p-77-art-49-2-she"
      ]
    },
    {
      "id": "ajout-she-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "tcParcours",
            "dans": [
              "oriente",
              "exception"
            ]
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SHE",
      "raison": "Entre 19 h et 21 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "jo-convention-2024-06-04-p-77-art-49-2-she",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "ajout-snp",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SNP",
      "raison": "Adressé par le SAS, vu sous 48 heures",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-229-annexe-2-snp"
      ]
    },
    {
      "id": "ajout-snp-domicile",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SNP",
      "raison": "Adressé par le SAS, vu sous 48 heures",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-229-annexe-2-snp"
      ]
    },
    {
      "id": "ajout-snp-domicile-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SNP",
      "raison": "Adressé par le SAS, vu sous 48 heures",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-229-annexe-2-snp"
      ]
    },
    {
      "id": "ajout-snp-soir",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SNP",
      "raison": "Adressé par le SAS, vu sous 48 heures",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-229-annexe-2-snp"
      ]
    },
    {
      "id": "ajout-snp-teleconsultation",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "tcParcours",
            "dans": [
              "oriente",
              "exception"
            ]
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "SNP",
      "raison": "Adressé par le SAS, vu sous 48 heures",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-229-annexe-2-snp",
        "ameli-ngap-p-35-art-14-9-3-a-majorations",
        "jo-convention-2024-06-04-p-135-art-87-5",
        "jo-convention-2024-06-04-p-135-art-87-6"
      ]
    },
    {
      "id": "ajout-vl-80-ald",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "q": "vlContexte",
            "egal": "80-ald"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          }
        ]
      },
      "code": "VL",
      "raison": "80 ans et plus en ALD, médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-c",
        "ameli-ngap-p-44-art-15-2-3-a-c-trimestre",
        "ameli-memo-visites-longues-vsp-p-2-c"
      ]
    },
    {
      "id": "ajout-vl-neurodegeneratif",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "q": "vlContexte",
            "egal": "neurodegeneratif"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "VL",
      "raison": "Maladie neurodégénérative en ALD, médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-a",
        "ameli-ngap-p-44-art-15-2-3-a-c-trimestre",
        "ameli-memo-visites-longues-vsp-p-1-a"
      ]
    },
    {
      "id": "ajout-vl-premiere-visite",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "q": "relation",
            "egal": "choisit"
          },
          {
            "un": [
              {
                "q": "vlContexte",
                "egal": "premiere-visite-ald"
              },
              {
                "tous": [
                  {
                    "q": "vlContexte",
                    "egal": "premiere-visite-80"
                  },
                  {
                    "q": "age",
                    "egal": "81-plus"
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "VL",
      "raison": "Première visite, le patient te déclare médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-d",
        "ameli-ngap-p-44-art-15-2-3-d-une-seule",
        "ameli-memo-visites-longues-vsp-p-2-d"
      ]
    },
    {
      "id": "ajout-vrd",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "egal": "premier"
              }
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "VRD",
      "raison": "Garde régulée, le dimanche ou un jour férié",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "ameli-ngap-p-90-art-22-3-remplacant",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "ajout-vrm",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "egal": "premier"
              }
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "egal": "0-6"
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "VRM",
      "raison": "Garde régulée, en milieu de nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "ameli-ngap-p-90-art-22-3-remplacant",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "ajout-vrn",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "egal": "premier"
              }
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "VRN",
      "raison": "Garde régulée, la nuit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "ameli-ngap-p-90-art-22-3-remplacant",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "ajout-vrs",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "rangDomicile",
                "egal": "premier"
              }
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "samedi-aprem",
                  "pont"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "VRS",
      "raison": "Garde régulée, samedi ou jour de pont",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "ameli-ngap-p-90-art-22-3-remplacant",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite",
        "jo-decision-uncam-2025-03-19-art-2"
      ]
    },
    {
      "id": "ajout-vsp",
      "type": "ajout",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "soins-palliatifs"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "VSP",
      "raison": "Soins palliatifs, par le médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-b",
        "ameli-ngap-p-44-art-15-2-3-b-vsp",
        "ameli-memo-visites-longues-vsp-p-1-b"
      ]
    },
    {
      "id": "base-cob-16-25",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "egal": "autre"
          },
          {
            "q": "age",
            "egal": "16-25"
          }
        ]
      },
      "code": "COB",
      "raison": "Examen obligatoire de l'enfant, 6 ans et plus",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-vii-b",
        "ameli-memo-facturation-mg-p-1-cob"
      ]
    },
    {
      "id": "base-g-cabinet",
      "type": "base",
      "si": {
        "q": "lieu",
        "egal": "cabinet"
      },
      "code": "G",
      "raison": "Consultation au cabinet",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-226-annexe-2-g",
        "jo-decision-uncam-2024-10-29-art-6-ii-g-vg",
        "jo-convention-2024-06-04-p-122-art-74-reference"
      ]
    },
    {
      "id": "base-g-domicile-famille",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela"
            ]
          }
        ]
      },
      "code": "G",
      "raison": "Patient suivant de la même famille : consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "base-gl1-ou-msh-mic",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "GL1",
      "raison": "Sortie d’hospitalisation depuis 45 jours au plus",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a",
        "jo-decision-uncam-2024-10-29-art-7-viii",
        "ameli-ngap-p-51-art-15-5-c2s"
      ]
    },
    {
      "id": "base-gl3-apa",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "dossier",
                "egal": "apa"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          }
        ]
      },
      "code": "GL3",
      "raison": "Dossier APA, patient de plus de 80 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-c",
        "jo-decision-uncam-2024-10-29-art-7-viii"
      ]
    },
    {
      "id": "base-mph-apa-medecin-traitant",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "dossier",
                "egal": "apa"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          }
        ]
      },
      "code": "MPH",
      "raison": "Dossier d'allocation personnalisée d'autonomie (APA)",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-xiv-b",
        "jo-convention-2024-06-04-p-126-art-78-1-mph-apa",
        "ameli-ngap-p-67-68-art-15-9-a-mph"
      ]
    },
    {
      "id": "base-rqd",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "sans-patient"
          },
          {
            "q": "actes",
            "contient": "teleexpertise-demandee"
          }
        ]
      },
      "code": "RQD",
      "raison": "Demande de téléexpertise",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-39-40-art-14-9-6-limite",
        "ameli-ngap-p-39-art-14-9-6-dossier"
      ]
    },
    {
      "id": "base-tcg",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "un": [
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "tcParcours",
                "dans": [
                  "oriente",
                  "exception",
                  "non"
                ]
              }
            ]
          }
        ]
      },
      "code": "TCG",
      "raison": "Téléconsultation du médecin généraliste",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-8-iii-c",
        "jo-convention-2024-06-04-p-134-art-87-3",
        "jo-convention-2024-06-04-p-134-135-art-87-4"
      ]
    },
    {
      "id": "base-te2",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "sans-patient"
          },
          {
            "q": "actes",
            "contient": "teleexpertise-donnee"
          }
        ]
      },
      "code": "TE2",
      "raison": "Téléexpertise donnée, hors de la présence du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-36-art-14-9-4-hors-presence",
        "ameli-ngap-p-37-art-14-9-4-non-cumul"
      ]
    },
    {
      "id": "base-vg-domicile",
      "type": "base",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "a-preciser",
              "premier",
              "etablissement",
              "etablissement-au-dela"
            ]
          }
        ]
      },
      "code": "VG",
      "raison": "Visite à domicile",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-226-annexe-2-vg",
        "jo-decision-uncam-2024-10-29-art-6-ii-g-vg",
        "jo-convention-2024-06-04-p-122-art-74-reference",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1"
      ]
    },
    {
      "id": "exclusion-ccp-cob",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "CCP",
      "retire": "COB",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "exclusion-ccp-cod",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "CCP",
      "retire": "COD",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "exclusion-ccp-g",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "CCP",
      "retire": "G",
      "raison": "La consultation CCP remplace la consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-31-art-14-8"
      ]
    },
    {
      "id": "exclusion-ccp-meg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "CCP",
      "retire": "MEG",
      "raison": "Consultation complexe : pas de MEG",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-8-consultation-complexe",
        "ameli-ngap-p-54-art-15-8-a-a-meg-coordination"
      ]
    },
    {
      "id": "exclusion-ccp-mic",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "CCP",
      "retire": "MIC",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul"
      ]
    },
    {
      "id": "exclusion-ccp-mis",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "CCP",
      "retire": "MIS",
      "raison": "Pas avec une consultation complexe ou très complexe",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-ccp-msh",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "CCP",
      "retire": "MSH",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul"
      ]
    },
    {
      "id": "exclusion-ccp-piv",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "CCP",
      "retire": "PIV",
      "raison": "Pas avec une consultation complexe ou très complexe",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-cob-g",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "COB",
      "retire": "G",
      "raison": "L'examen obligatoire COB remplace la consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "exclusion-cod-g",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "COD",
      "retire": "G",
      "raison": "L'examen obligatoire COD remplace la consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "exclusion-cod-meg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "COD",
      "retire": "MEG",
      "raison": "Examen obligatoire : pas de MEG",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-33-art-14-9-meg"
      ]
    },
    {
      "id": "exclusion-coe-ccp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "COE",
      "retire": "CCP",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "exclusion-coe-g",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "COE",
      "retire": "G",
      "raison": "L'examen obligatoire COE remplace la consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-9-coe"
      ]
    },
    {
      "id": "exclusion-coe-meg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "COE",
      "retire": "MEG",
      "raison": "Examen obligatoire : pas de MEG",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-33-art-14-9-meg"
      ]
    },
    {
      "id": "exclusion-f-mhp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "F",
      "retire": "MHP",
      "raison": "Pas avec la majoration d’urgence",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "exclusion-gl1-g",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "GL1",
      "retire": "G",
      "raison": "La consultation longue GL1 remplace la consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a"
      ]
    },
    {
      "id": "exclusion-gl1-mic",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "GL1",
      "retire": "MIC",
      "raison": "GL1, MIC ou MSH : une seule par séjour",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a",
        "ameli-memo-facturation-mg-p-6-gl1"
      ]
    },
    {
      "id": "exclusion-gl1-msh",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "GL1",
      "retire": "MSH",
      "raison": "GL1, MIC ou MSH : une seule par séjour",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a",
        "ameli-memo-facturation-mg-p-6-gl1"
      ]
    },
    {
      "id": "exclusion-gl2-g",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "GL2",
      "retire": "G",
      "raison": "La consultation longue GL2 remplace la consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-b"
      ]
    },
    {
      "id": "exclusion-imt-ccp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "IMT",
      "retire": "CCP",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a",
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul",
        "ameli-ngap-p-32-art-14-8-consultation-complexe",
        "ameli-ngap-p-83-art-18-2-tres-complexe"
      ]
    },
    {
      "id": "exclusion-imt-cob",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "IMT",
      "retire": "COB",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "exclusion-imt-cod",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "IMT",
      "retire": "COD",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "exclusion-imt-g",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "IMT",
      "retire": "G",
      "raison": "La consultation IMT remplace la consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-83-art-18-2"
      ]
    },
    {
      "id": "exclusion-imt-meg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "IMT",
      "retire": "MEG",
      "raison": "Consultation IMT : pas de MEG",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-83-art-18-2-tres-complexe"
      ]
    },
    {
      "id": "exclusion-imt-mis",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "IMT",
      "retire": "MIS",
      "raison": "Pas avec une consultation complexe ou très complexe",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-imt-piv",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "IMT",
      "retire": "PIV",
      "raison": "Pas avec une consultation complexe ou très complexe",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-mdd-mhp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MDD",
      "retire": "MHP",
      "raison": "Pas avec la majoration de déplacement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "exclusion-mdi-mhp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MDI",
      "retire": "MHP",
      "raison": "Pas avec la majoration de déplacement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "exclusion-mdm-md",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MDM",
      "retire": "MD",
      "raison": "En zone de montagne, MDM remplace MD",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "jo-decision-uncam-2024-10-29-art-8-ii"
      ]
    },
    {
      "id": "exclusion-mdn-mhp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MDN",
      "retire": "MHP",
      "raison": "Pas avec la majoration de déplacement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "exclusion-mic-ik-pdsa",
      "type": "exclusion",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "un": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              },
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "garde": "MIC",
      "retire": "IK",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "exclusion-mic-ikm-pdsa",
      "type": "exclusion",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "un": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              },
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "garde": "MIC",
      "retire": "IKM",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "exclusion-mic-mdd",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MIC",
      "retire": "MDD",
      "raison": "Pas avec MSH ou MIC à domicile",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour"
      ]
    },
    {
      "id": "exclusion-mic-mdi",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MIC",
      "retire": "MDI",
      "raison": "Pas avec MSH ou MIC à domicile",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "id": "exclusion-mic-mdn",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MIC",
      "retire": "MDN",
      "raison": "Pas avec MSH ou MIC à domicile",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour"
      ]
    },
    {
      "id": "exclusion-mis-mic",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MIS",
      "retire": "MIC",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-mis-msh",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MIS",
      "retire": "MSH",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-mm-mhp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MM",
      "retire": "MHP",
      "raison": "Pas avec la majoration d’urgence",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "exclusion-mn-mhp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MN",
      "retire": "MHP",
      "raison": "Pas avec la majoration d’urgence",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "exclusion-mph-ccp",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "CCP",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a",
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul",
        "ameli-ngap-p-32-art-14-8-consultation-complexe",
        "ameli-ngap-p-67-68-art-15-9-a-mph"
      ]
    },
    {
      "id": "exclusion-mph-cob",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "COB",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "exclusion-mph-cod",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "COD",
      "plusEleve": true,
      "raison": "Seul l'acte le plus élevé est noté",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "exclusion-mph-g",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "G",
      "raison": "La consultation très complexe MPH remplace la consultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-67-68-art-15-9-a-mph"
      ]
    },
    {
      "id": "exclusion-mph-meg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "MEG",
      "raison": "Consultation très complexe : pas de MEG",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-67-art-15-9-a-meg-coordination"
      ]
    },
    {
      "id": "exclusion-mph-mic",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "MIC",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul"
      ]
    },
    {
      "id": "exclusion-mph-mis",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "MIS",
      "raison": "Pas avec une consultation complexe ou très complexe",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-mph-msh",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "MSH",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul"
      ]
    },
    {
      "id": "exclusion-mph-piv",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MPH",
      "retire": "PIV",
      "raison": "Pas avec une consultation complexe ou très complexe",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-msh-ik-pdsa",
      "type": "exclusion",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "un": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              },
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "garde": "MSH",
      "retire": "IK",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "exclusion-msh-ikm-pdsa",
      "type": "exclusion",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "un": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              },
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "garde": "MSH",
      "retire": "IKM",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "exclusion-msh-mdd",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MSH",
      "retire": "MDD",
      "raison": "Pas avec MSH ou MIC à domicile",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour"
      ]
    },
    {
      "id": "exclusion-msh-mdi",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MSH",
      "retire": "MDI",
      "raison": "Pas avec MSH ou MIC à domicile",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "id": "exclusion-msh-mdn",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "MSH",
      "retire": "MDN",
      "raison": "Pas avec MSH ou MIC à domicile",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour"
      ]
    },
    {
      "id": "exclusion-piv-mic",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "PIV",
      "retire": "MIC",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-piv-msh",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "PIV",
      "retire": "MSH",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul"
      ]
    },
    {
      "id": "exclusion-vl-meg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "VL",
      "retire": "MEG",
      "raison": "Visite très complexe : pas de MEG",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-45-art-15-2-3-meg"
      ]
    },
    {
      "id": "exclusion-vl-mic",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "VL",
      "retire": "MIC",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul"
      ]
    },
    {
      "id": "exclusion-vl-msh",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "VL",
      "retire": "MSH",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul"
      ]
    },
    {
      "id": "exclusion-vl-vg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "VL",
      "retire": "VG",
      "raison": "La visite longue VL remplace la visite",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-a-c-trimestre",
        "ameli-ngap-p-44-art-15-2-3-d-une-seule"
      ]
    },
    {
      "id": "exclusion-vsp-meg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "VSP",
      "retire": "MEG",
      "raison": "Visite très complexe : pas de MEG",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-45-art-15-2-3-meg",
        "ameli-ngap-p-44-art-15-2-3-b-vsp"
      ]
    },
    {
      "id": "exclusion-vsp-mic",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "VSP",
      "retire": "MIC",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul"
      ]
    },
    {
      "id": "exclusion-vsp-msh",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "VSP",
      "retire": "MSH",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul"
      ]
    },
    {
      "id": "exclusion-vsp-vg",
      "type": "exclusion",
      "si": {
        "toujours": true
      },
      "garde": "VSP",
      "retire": "VG",
      "raison": "La visite VSP remplace la visite",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-b-vsp"
      ]
    },
    {
      "id": "hors-champ-ccp-domicile",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "ccp"
          },
          {
            "q": "age",
            "dans": [
              "0-5",
              "6-15",
              "16-25"
            ]
          }
        ]
      },
      "raison": "Consultation CCP à domicile : le texte parle d’une consultation et ne dit rien du lieu. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-31-art-14-8"
      ]
    },
    {
      "id": "hors-champ-coe-et-imt",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "examen-enfant"
              },
              {
                "q": "examenEnfant",
                "dans": [
                  "coe-8j",
                  "coe-8-10m",
                  "coe-23-25m"
                ]
              },
              {
                "q": "age",
                "egal": "0-5"
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "imt"
              },
              {
                "q": "relation",
                "egal": "choisit"
              },
              {
                "q": "imtAld",
                "egal": true
              }
            ]
          }
        ]
      },
      "raison": "COE et IMT ne se cumulent pas (NGAP, article 11 A), au même tarif : coche l'un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "hors-champ-coe-et-mph",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "examen-enfant"
              },
              {
                "q": "examenEnfant",
                "dans": [
                  "coe-8j",
                  "coe-8-10m",
                  "coe-23-25m"
                ]
              },
              {
                "q": "age",
                "egal": "0-5"
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "tous": [
                      {
                        "q": "actes",
                        "contient": "dossier"
                      },
                      {
                        "q": "dossier",
                        "egal": "apa"
                      },
                      {
                        "q": "relation",
                        "egal": "mt"
                      },
                      {
                        "q": "age",
                        "dans": [
                          "80",
                          "81-plus"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "mdph"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "changement-mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  },
                  {
                    "un": [
                      {
                        "q": "relation",
                        "dans": [
                          "associe",
                          "autre-mt",
                          "sans-mt",
                          "choisit"
                        ]
                      },
                      {
                        "q": "age",
                        "dans": [
                          "0-5",
                          "6-15",
                          "16-25",
                          "26-79"
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "COE et MPH ne se cumulent pas (NGAP, article 11 A), au même tarif : coche l'un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "hors-champ-dossier-domicile",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "dans": [
              "mdph",
              "apa",
              "changement-mt"
            ]
          }
        ]
      },
      "raison": "Dossier MDPH ou APA, ou passage de dossier, à domicile : MPH et GL3 sont des consultations, et le texte ne dit rien du lieu. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-67-68-art-15-9-a-mph",
        "jo-decision-uncam-2024-10-29-art-7-viii-c"
      ]
    },
    {
      "id": "hors-champ-examen-enfant-hors-cabinet",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          }
        ]
      },
      "raison": "Examen obligatoire de l’enfant à domicile ou en téléconsultation : le texte parle des « consultations » du nourrisson et des examens de l’enfant (NGAP, article 14.9). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-9-coe",
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "hors-champ-garde-autre-consultation",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "ouvre"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "ouvre"
                  },
                  {
                    "q": "heure",
                    "egal": "0-6"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "dans": [
                      "samedi-aprem",
                      "pont"
                    ]
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          },
          {
            "un": [
              {
                "q": "actes",
                "contient": "examen-enfant"
              },
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "actes",
                "contient": "imt"
              },
              {
                "q": "actes",
                "contient": "ccp"
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "un": [
                      {
                        "q": "actes",
                        "contient": "visite-longue"
                      },
                      {
                        "q": "actes",
                        "contient": "soins-palliatifs"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "Garde régulée : la majoration spécifique accompagne « la consultation (visite) de référence » (NGAP, article 22-3), et l’acte coché change la consultation. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "jo-convention-2024-06-04-p-122-art-74-reference"
      ]
    },
    {
      "id": "hors-champ-garde-dimanche-nuit",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "raison": "Garde régulée la nuit d’un dimanche ou d’un jour férié : la majoration de nuit (CRN, CRM ; en visite VRN, VRM) et celle du dimanche et des jours fériés (CRD ; en visite VRD) valent toutes deux ; aucun texte ne dit laquelle prévaut (NGAP, article 22-3). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "jo-decision-uncam-2025-03-19-art-2",
        "ameli-ngap-p-24-art-14-a-1",
        "ameli-ngap-p-29-art-14-2-1",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2"
      ]
    },
    {
      "id": "hors-champ-garde-samedi-pont-nuit",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-matin"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "0-6",
                      "6-8"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "pont"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "0-6",
                      "6-8"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "raison": "Garde régulée la nuit d’un samedi ou d’un jour de pont : la majoration de nuit (CRN, CRM ; en visite VRN, VRM) et celle du samedi, du lundi veille et du vendredi lendemain de jour férié (CRS ; en visite VRS), qui ne dit pas d’heures, valent toutes deux ; aucun texte ne dit laquelle prévaut (NGAP, article 22-3). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3",
        "jo-decision-uncam-2025-03-19-art-2",
        "ameli-ngap-p-24-art-14-a-1",
        "ameli-ngap-p-29-art-14-2-1",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2"
      ]
    },
    {
      "id": "hors-champ-gl1-domicile",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "q": "hospitDelai",
            "dans": [
              "30j",
              "45j"
            ]
          },
          {
            "un": [
              {
                "q": "hospitMotif",
                "egal": "autre"
              },
              {
                "tous": [
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "45j"
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "Consultation de sortie d’hospitalisation (GL1) à domicile : le texte parle d’une consultation et ne dit rien du lieu ; à domicile, la visite longue existe. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a"
      ]
    },
    {
      "id": "hors-champ-gl1-et-gl2",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              },
              {
                "q": "hospitDelai",
                "dans": [
                  "30j",
                  "45j"
                ]
              },
              {
                "q": "hospitMotif",
                "dans": [
                  "autre",
                  "severe",
                  "insuffisance-cardiaque"
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          }
        ]
      },
      "raison": "GL1 et GL2 ne se cumulent pas (NGAP, article 11 A), au même tarif : coche l'un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "hors-champ-gl1-et-gl3",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              },
              {
                "q": "hospitDelai",
                "dans": [
                  "30j",
                  "45j"
                ]
              },
              {
                "q": "hospitMotif",
                "dans": [
                  "autre",
                  "severe",
                  "insuffisance-cardiaque"
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "GL1 et GL3 ne se cumulent pas (NGAP, article 11 A), au même tarif : coche l'un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "hors-champ-gl1-et-mph",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              },
              {
                "q": "hospitDelai",
                "dans": [
                  "30j",
                  "45j"
                ]
              },
              {
                "q": "hospitMotif",
                "dans": [
                  "autre",
                  "severe",
                  "insuffisance-cardiaque"
                ]
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "tous": [
                      {
                        "q": "actes",
                        "contient": "dossier"
                      },
                      {
                        "q": "dossier",
                        "egal": "apa"
                      },
                      {
                        "q": "relation",
                        "egal": "mt"
                      },
                      {
                        "q": "age",
                        "dans": [
                          "80",
                          "81-plus"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "mdph"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "changement-mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  },
                  {
                    "un": [
                      {
                        "q": "relation",
                        "dans": [
                          "associe",
                          "autre-mt",
                          "sans-mt",
                          "choisit"
                        ]
                      },
                      {
                        "q": "age",
                        "dans": [
                          "0-5",
                          "6-15",
                          "16-25",
                          "26-79"
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "GL1 et MPH ne se cumulent pas (NGAP, article 11 A), au même tarif : coche l'un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "hors-champ-gl2-domicile",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "deprescription"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          }
        ]
      },
      "raison": "Consultation de déprescription (GL2) à domicile : le texte parle d’une consultation et ne dit rien du lieu ; à domicile, la visite longue existe. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-b"
      ]
    },
    {
      "id": "hors-champ-gl2-et-gl3",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "GL2 et GL3 ne se cumulent pas (NGAP, article 11 A), au même tarif : coche l'un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "hors-champ-gl2-et-mph",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "tous": [
                      {
                        "q": "actes",
                        "contient": "dossier"
                      },
                      {
                        "q": "dossier",
                        "egal": "apa"
                      },
                      {
                        "q": "relation",
                        "egal": "mt"
                      },
                      {
                        "q": "age",
                        "dans": [
                          "80",
                          "81-plus"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "mdph"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "changement-mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  },
                  {
                    "un": [
                      {
                        "q": "relation",
                        "dans": [
                          "associe",
                          "autre-mt",
                          "sans-mt",
                          "choisit"
                        ]
                      },
                      {
                        "q": "age",
                        "dans": [
                          "0-5",
                          "6-15",
                          "16-25",
                          "26-79"
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "GL2 et MPH ne se cumulent pas (NGAP, article 11 A), au même tarif : coche l'un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a"
      ]
    },
    {
      "id": "hors-champ-imt-domicile",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "imt"
          },
          {
            "q": "relation",
            "egal": "choisit"
          },
          {
            "q": "imtAld",
            "egal": true
          }
        ]
      },
      "raison": "Consultation IMT à domicile : le texte parle d’une consultation et ne dit rien du lieu. Cas non couvert. À domicile, la visite longue (VL) vaut pour la première visite d’un patient en ALD qui te déclare médecin traitant : coche « Visite longue à domicile », raison « première visite, patient en ALD ».",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-83-art-18-2",
        "ameli-ngap-p-44-art-15-2-3-d",
        "ameli-memo-visites-longues-vsp-p-2-d"
      ]
    },
    {
      "id": "hors-champ-imt-et-mph",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "imt"
              },
              {
                "q": "relation",
                "egal": "choisit"
              },
              {
                "q": "imtAld",
                "egal": true
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "tous": [
                      {
                        "q": "actes",
                        "contient": "dossier"
                      },
                      {
                        "q": "dossier",
                        "egal": "apa"
                      },
                      {
                        "q": "relation",
                        "egal": "mt"
                      },
                      {
                        "q": "age",
                        "dans": [
                          "80",
                          "81-plus"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "mdph"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "changement-mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  },
                  {
                    "un": [
                      {
                        "q": "relation",
                        "dans": [
                          "associe",
                          "autre-mt",
                          "sans-mt",
                          "choisit"
                        ]
                      },
                      {
                        "q": "age",
                        "dans": [
                          "0-5",
                          "6-15",
                          "16-25",
                          "26-79"
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "IMT et MPH ne se cumulent pas (NGAP, articles 11 A, 15.9 et 18.2), au même tarif : coche l'un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a",
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul",
        "ameli-ngap-p-83-art-18-2-tres-complexe",
        "ameli-ngap-p-67-68-art-15-9-a-mph"
      ]
    },
    {
      "id": "hors-champ-mcg-et-mcu",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "un": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "teleconsultation"
                  },
                  {
                    "un": [
                      {
                        "q": "relation",
                        "egal": "mt"
                      },
                      {
                        "q": "tcParcours",
                        "dans": [
                          "oriente",
                          "exception"
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          },
          {
            "q": "adresseParMt",
            "egal": true
          },
          {
            "q": "sollicite4j",
            "egal": true
          }
        ]
      },
      "raison": "MCG et MCU ensemble : la MCU ne se cumule pas avec les majorations de la permanence des soins, et aucun texte ne dit si elle se cumule avec la MCG (NGAP, articles 2 bis et 14.1.6). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-i",
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6"
      ]
    },
    {
      "id": "hors-champ-mis-piv-et-cob",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "mis"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "piv"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "examen-enfant"
                  },
                  {
                    "q": "examenEnfant",
                    "egal": "autre"
                  },
                  {
                    "q": "age",
                    "egal": "6-15"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "examen-enfant"
                  },
                  {
                    "q": "examenEnfant",
                    "egal": "autre"
                  },
                  {
                    "q": "age",
                    "egal": "16-25"
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "MIS ou PIV avec la consultation COB : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-mis-piv-et-cod",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "mis"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "piv"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "examen-enfant"
              },
              {
                "q": "examenEnfant",
                "egal": "autre"
              },
              {
                "q": "age",
                "egal": "0-5"
              }
            ]
          }
        ]
      },
      "raison": "MIS ou PIV avec la consultation COD : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-mis-piv-et-coe",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "mis"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "piv"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "examen-enfant"
              },
              {
                "q": "examenEnfant",
                "dans": [
                  "coe-8j",
                  "coe-8-10m",
                  "coe-23-25m"
                ]
              },
              {
                "q": "age",
                "egal": "0-5"
              }
            ]
          }
        ]
      },
      "raison": "MIS ou PIV avec la consultation COE : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-mis-piv-et-gl1",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "mis"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "piv"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j"
                    ]
                  },
                  {
                    "un": [
                      {
                        "q": "hospitMotif",
                        "egal": "autre"
                      },
                      {
                        "tous": [
                          {
                            "q": "hospitMotif",
                            "egal": "severe"
                          },
                          {
                            "q": "hospitDelai",
                            "egal": "45j"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j"
                    ]
                  },
                  {
                    "q": "hospitMotif",
                    "dans": [
                      "autre",
                      "severe",
                      "insuffisance-cardiaque"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "MIS ou PIV avec la consultation GL1 : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-mis-piv-et-gl2",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "mis"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "piv"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          }
        ]
      },
      "raison": "MIS ou PIV avec la consultation GL2 : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-mis-piv-et-gl3",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "mis"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "annonce"
                  },
                  {
                    "q": "annonceMotif",
                    "egal": "piv"
                  },
                  {
                    "q": "secteur",
                    "egal": "s1"
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "MIS ou PIV avec la consultation GL3 : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-msh-mic-et-cob",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j",
                      "2mois"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "examen-enfant"
                  },
                  {
                    "q": "examenEnfant",
                    "egal": "autre"
                  },
                  {
                    "q": "age",
                    "egal": "6-15"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "cabinet"
                  },
                  {
                    "q": "actes",
                    "contient": "examen-enfant"
                  },
                  {
                    "q": "examenEnfant",
                    "egal": "autre"
                  },
                  {
                    "q": "age",
                    "egal": "16-25"
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "MSH ou MIC avec la consultation COB : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-msh-mic-et-cod",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j",
                      "2mois"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "examen-enfant"
              },
              {
                "q": "examenEnfant",
                "egal": "autre"
              },
              {
                "q": "age",
                "egal": "0-5"
              }
            ]
          }
        ]
      },
      "raison": "MSH ou MIC avec la consultation COD : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-msh-mic-et-coe",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j",
                      "2mois"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "examen-enfant"
              },
              {
                "q": "examenEnfant",
                "dans": [
                  "coe-8j",
                  "coe-8-10m",
                  "coe-23-25m"
                ]
              },
              {
                "q": "age",
                "egal": "0-5"
              }
            ]
          }
        ]
      },
      "raison": "MSH ou MIC avec la consultation COE : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-msh-mic-et-gl2",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j",
                      "2mois"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          }
        ]
      },
      "raison": "MSH ou MIC avec la consultation GL2 : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-msh-mic-et-gl3",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j",
                      "2mois"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "q": "secteur",
                "egal": "s1"
              },
              {
                "tous": [
                  {
                    "q": "secteur",
                    "egal": "s2"
                  },
                  {
                    "q": "c2s",
                    "egal": true
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "MSH ou MIC avec la consultation GL3 : aucun texte ne dit si elles s’y ajoutent. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "hors-champ-patient-suivant-urgence",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  },
                  {
                    "non": {
                      "tous": [
                        {
                          "q": "jour",
                          "dans": [
                            "ouvre",
                            "samedi-matin"
                          ]
                        },
                        {
                          "q": "heure",
                          "egal": "20-21"
                        }
                      ]
                    }
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "heure",
                    "egal": "0-6"
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "0-6",
                      "6-8"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          }
        ]
      },
      "raison": "Patient suivant d’un même déplacement, en urgence, la nuit, le dimanche ou un jour férié, hors régulation : aucun texte ne dit quelle majoration d’urgence suit les patients suivants (NGAP, articles 13.1 et 16). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-24-art-14-urgence"
      ]
    },
    {
      "id": "hors-champ-patient-suivant-urgence-soir",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "urgence",
            "egal": true
          }
        ]
      },
      "raison": "Patient suivant d’un même déplacement, en urgence, la nuit, le dimanche ou un jour férié, hors régulation : aucun texte ne dit quelle majoration d’urgence suit les patients suivants (NGAP, articles 13.1 et 16). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-24-art-14-urgence"
      ]
    },
    {
      "id": "hors-champ-samedi-apres-midi-matin",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "jour",
            "egal": "samedi-aprem"
          },
          {
            "q": "heure",
            "dans": [
              "0-6",
              "6-8"
            ]
          }
        ]
      },
      "raison": "Le samedi à partir de midi s’arrête à minuit : de minuit à 8 h le samedi, choisis « le samedi avant midi » ; après le samedi soir, c’est le dimanche.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2025-03-19-art-2",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2",
        "ameli-tarifs-mg-p-24-note-4",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "hors-champ-samedi-matin-soir",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "jour",
            "egal": "samedi-matin"
          },
          {
            "q": "heure",
            "dans": [
              "19-20",
              "20-21",
              "21-24"
            ]
          }
        ]
      },
      "raison": "Le samedi matin s’arrête à midi : le samedi soir, choisis « le samedi à partir de midi ».",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3",
        "jo-decision-uncam-2025-03-19-art-2",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2",
        "ameli-tarifs-mg-p-24-note-4",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "hors-champ-sans-patient-autre-acte",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "sans-patient"
          },
          {
            "un": [
              {
                "q": "actes",
                "contient": "ecg"
              },
              {
                "q": "actes",
                "contient": "frottis"
              },
              {
                "q": "actes",
                "contient": "articulaire"
              },
              {
                "q": "actes",
                "contient": "diu"
              },
              {
                "q": "actes",
                "contient": "implant"
              },
              {
                "q": "actes",
                "contient": "suture"
              },
              {
                "q": "actes",
                "contient": "biopsie"
              },
              {
                "q": "actes",
                "contient": "spirometrie"
              },
              {
                "q": "actes",
                "contient": "examen-enfant"
              },
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "q": "actes",
                "contient": "soins-palliatifs"
              },
              {
                "q": "actes",
                "contient": "imt"
              },
              {
                "q": "actes",
                "contient": "ccp"
              },
              {
                "q": "actes",
                "contient": "annonce"
              },
              {
                "q": "actes",
                "contient": "adressage-4j"
              }
            ]
          }
        ]
      },
      "raison": "Sans le patient, seules la téléexpertise et la demande de téléexpertise se cotent : les autres actes cochés se font en présence du patient. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-36-art-14-9-4-hors-presence",
        "ameli-ngap-p-39-art-14-9-6-dossier"
      ]
    },
    {
      "id": "hors-champ-sans-patient-sans-acte",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "sans-patient"
          },
          {
            "non": {
              "q": "actes",
              "contient": "teleexpertise-donnee"
            }
          },
          {
            "non": {
              "q": "actes",
              "contient": "teleexpertise-demandee"
            }
          }
        ]
      },
      "raison": "Sans le patient : coche la téléexpertise donnée ou la demande de téléexpertise.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-36-art-14-9-4-hors-presence",
        "ameli-ngap-p-39-art-14-9-6-dossier"
      ]
    },
    {
      "id": "hors-champ-sas-patient-suivant",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          }
        ]
      },
      "raison": "Adressé par le SAS, patient suivant d’un même déplacement : aucun texte ne dit comment le coter (NGAP, articles 13.1, 14.1.3 et 16). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1"
      ]
    },
    {
      "id": "hors-champ-sas-patient-suivant-soir",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          }
        ]
      },
      "raison": "Adressé par le SAS, patient suivant d’un même déplacement : aucun texte ne dit comment le coter (NGAP, articles 13.1, 14.1.3 et 16). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1"
      ]
    },
    {
      "id": "hors-champ-te2-et-rqd",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "sans-patient"
          },
          {
            "q": "actes",
            "contient": "teleexpertise-donnee"
          },
          {
            "q": "actes",
            "contient": "teleexpertise-demandee"
          }
        ]
      },
      "raison": "Téléexpertise donnée et demande de téléexpertise : la TE2 se facture « sans cumul possible avec aucun acte ou majoration de la NGAP » (article 14.9.4) : coche l’un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-37-art-14-9-4-non-cumul"
      ]
    },
    {
      "id": "hors-champ-urgence-dimanche-nuit",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          }
        ]
      },
      "raison": "Urgence la nuit d’un dimanche ou d’un jour férié : la majoration de nuit (MN, MM) et celle du dimanche (F) valent toutes deux ; aucun texte ne dit laquelle prévaut (NGAP, article 14 : « une majoration du dimanche ou une majoration de nuit »). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-a-1",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "hors-champ-visite-dimanche-nuit",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "un": [
              {
                "q": "urgence",
                "egal": true
              },
              {
                "q": "justifiee",
                "egal": true
              }
            ]
          }
        ]
      },
      "raison": "Visite la nuit d’un dimanche ou d’un jour férié, urgente ou justifiée : la majoration de nuit (MN, MM ; visite justifiée : MDN, MDI) et celle du dimanche (F ; MDD) valent toutes deux ; aucun texte ne dit laquelle prévaut (NGAP, article 14 : « une majoration du dimanche ou une majoration de nuit »). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-a-1",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-urgence"
      ]
    },
    {
      "id": "hors-champ-visite-longue-patient-suivant-famille",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela"
            ]
          },
          {
            "un": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "q": "actes",
                "contient": "soins-palliatifs"
              }
            ]
          }
        ]
      },
      "raison": "Visite longue ou de soins palliatifs d’un patient suivant de la même famille : les patients suivants comptent comme des consultations (NGAP, article 16). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "hors-champ-visite-longue-pdsa",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "un": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              },
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "neurodegeneratif"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "80-ald"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "choisit"
                  },
                  {
                    "un": [
                      {
                        "q": "vlContexte",
                        "egal": "premiere-visite-ald"
                      },
                      {
                        "tous": [
                          {
                            "q": "vlContexte",
                            "egal": "premiere-visite-80"
                          },
                          {
                            "q": "age",
                            "egal": "81-plus"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "soins-palliatifs"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "Visite longue ou de soins palliatifs la nuit, le dimanche, un jour férié ou le samedi après-midi : aucun texte ne dit quelle majoration de nuit, du dimanche ou de garde s’y ajoute. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-a-c-trimestre",
        "ameli-ngap-p-44-art-15-2-3-b-vsp",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-90-art-22-3"
      ]
    },
    {
      "id": "hors-champ-visite-montagne",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  },
                  {
                    "non": {
                      "tous": [
                        {
                          "q": "jour",
                          "dans": [
                            "ouvre",
                            "samedi-matin"
                          ]
                        },
                        {
                          "q": "heure",
                          "egal": "20-21"
                        }
                      ]
                    }
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "heure",
                    "egal": "0-6"
                  },
                  {
                    "non": {
                      "q": "jour",
                      "egal": "dimanche-ferie"
                    }
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "montagne",
            "egal": true
          }
        ]
      },
      "raison": "Visite justifiée en zone de montagne, la nuit, le dimanche, un jour férié ou le samedi après-midi : MDM (montagne) ou la majoration de nuit ou du dimanche (MDN, MDI, MDD) ? Le texte ne le dit pas (NGAP, article 14.2). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "id": "hors-champ-visite-montagne-soir",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "montagne",
            "egal": true
          }
        ]
      },
      "raison": "Visite justifiée en zone de montagne, la nuit, le dimanche, un jour férié ou le samedi après-midi : MDM (montagne) ou la majoration de nuit ou du dimanche (MDN, MDI, MDD) ? Le texte ne le dit pas (NGAP, article 14.2). Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-5",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "id": "hors-champ-visite-samedi-nuit",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "samedi-aprem"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          }
        ]
      },
      "raison": "Visite justifiée le samedi soir : la majoration de déplacement de nuit (MDN) et celle du dimanche, qui « s’applique à partir du samedi midi pour la visite à domicile justifiée » (MDD), valent toutes deux ; aucun texte ne dit laquelle prévaut. Cas non couvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-1",
        "jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2"
      ]
    },
    {
      "id": "hors-champ-vl-et-vsp",
      "type": "hors-champ",
      "si": {
        "tous": [
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "neurodegeneratif"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "vlContexte",
                    "egal": "80-ald"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "age",
                    "dans": [
                      "80",
                      "81-plus"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  },
                  {
                    "q": "rangDomicile",
                    "dans": [
                      "premier",
                      "etablissement",
                      "etablissement-au-dela"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "choisit"
                  },
                  {
                    "un": [
                      {
                        "q": "vlContexte",
                        "egal": "premiere-visite-ald"
                      },
                      {
                        "tous": [
                          {
                            "q": "vlContexte",
                            "egal": "premiere-visite-80"
                          },
                          {
                            "q": "age",
                            "egal": "81-plus"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "actes",
                "contient": "soins-palliatifs"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "premier",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              },
              {
                "q": "relation",
                "egal": "mt"
              }
            ]
          }
        ]
      },
      "raison": "VL et VSP ne se cumulent pas (NGAP, articles 11 A, 15.2.3 et 15.9), au même tarif : coche l’un des deux.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-15-art-11-a",
        "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a",
        "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a",
        "ameli-ngap-p-67-art-15-9-a-non-cumul",
        "jo-convention-2024-06-04-p-176-annexe-1-art-1-vl",
        "jo-convention-2024-06-04-p-176-annexe-1-art-1-vsp",
        "ameli-ngap-p-44-art-15-2-3-a-c-trimestre",
        "ameli-ngap-p-44-art-15-2-3-b-vsp"
      ]
    },
    {
      "id": "ne-pas-ajouter-ccp",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "actes",
            "contient": "ccp"
          },
          {
            "q": "age",
            "dans": [
              "26-79",
              "80",
              "81-plus"
            ]
          }
        ]
      },
      "code": "CCP",
      "raison": "Réservée aux moins de 26 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-31-art-14-8"
      ]
    },
    {
      "id": "ne-pas-ajouter-ccp-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "actes",
            "contient": "ccp"
          }
        ]
      },
      "code": "CCP",
      "raison": "Consultation complexe : hors du champ de la téléconsultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-memo-telemedecine-p-1-consultations-complexes",
        "ameli-ngap-p-32-art-14-8-consultation-complexe"
      ]
    },
    {
      "id": "ne-pas-ajouter-cob-adulte",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "egal": "autre"
          },
          {
            "q": "age",
            "dans": [
              "26-79",
              "80",
              "81-plus"
            ]
          }
        ]
      },
      "code": "COB",
      "raison": "Examens obligatoires de l’enfant, pas de l’adulte",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-227-annexe-2-cob",
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "ne-pas-ajouter-coe",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "dans": [
              "coe-8j",
              "coe-8-10m",
              "coe-23-25m"
            ]
          },
          {
            "q": "age",
            "dans": [
              "6-15",
              "16-25",
              "26-79",
              "80",
              "81-plus"
            ]
          }
        ]
      },
      "code": "COE",
      "raison": "Examens du nourrisson, jusqu'à 25 mois",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-9-coe"
      ]
    },
    {
      "id": "ne-pas-ajouter-f-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "un": [
          {
            "tous": [
              {
                "q": "lieu",
                "dans": [
                  "cabinet",
                  "domicile"
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "q": "garde",
                "egal": true
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "q": "garde",
                "egal": true
              }
            ]
          }
        ]
      },
      "code": "F",
      "raison": "Pas avec la garde régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-91-art-22-3-non-cumul",
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-180-annexe-1-art-1-note-3"
      ]
    },
    {
      "id": "ne-pas-ajouter-f-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "jour",
            "egal": "dimanche-ferie"
          }
        ]
      },
      "code": "F",
      "raison": "Majoration d’urgence : pas en téléconsultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-35-art-14-9-3-a-majorations",
        "jo-decision-uncam-2024-10-29-art-8-iii-d",
        "jo-convention-2024-06-04-p-80-art-50-2-teleconsultation",
        "ameli-memo-telemedecine-p-1-urgence"
      ]
    },
    {
      "id": "ne-pas-ajouter-g-famille-au-dela",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "famille-au-dela"
          }
        ]
      },
      "code": "G",
      "raison": "Deux consultations au plus après la visite",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ne-pas-ajouter-g-gl3-ou-mph",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "dossier",
                "egal": "apa"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          }
        ]
      },
      "code": "G",
      "raison": "GL3 ou MPH : pas de consultation G en plus",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-c",
        "ameli-ngap-p-69-art-15-9-a-mph-3",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "ne-pas-ajouter-gl1-hors-conditions",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "un": [
              {
                "q": "relation",
                "dans": [
                  "associe",
                  "autre-mt",
                  "sans-mt",
                  "choisit"
                ]
              },
              {
                "q": "hospitDelai",
                "dans": [
                  "2mois",
                  "plus"
                ]
              }
            ]
          }
        ]
      },
      "code": "GL1",
      "raison": "Médecin traitant, dans les 45 jours après la sortie",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a"
      ]
    },
    {
      "id": "ne-pas-ajouter-gl1-moins-de-80-ans",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "age",
            "dans": [
              "0-5",
              "6-15",
              "16-25",
              "26-79"
            ]
          }
        ]
      },
      "code": "GL1",
      "raison": "Réservée aux patients de plus de 80 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a"
      ]
    },
    {
      "id": "ne-pas-ajouter-gl2-moins-de-80-ans",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "deprescription"
          },
          {
            "q": "age",
            "dans": [
              "0-5",
              "6-15",
              "16-25",
              "26-79"
            ]
          }
        ]
      },
      "code": "GL2",
      "raison": "Réservée aux patients de plus de 80 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-b",
        "jo-decision-uncam-2024-10-29-art-7-viii"
      ]
    },
    {
      "id": "ne-pas-ajouter-gl2-relation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "deprescription"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "GL2",
      "raison": "Réservée au médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-b"
      ]
    },
    {
      "id": "ne-pas-ajouter-id-visite",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": false
          },
          {
            "q": "mu",
            "egal": false
          }
        ]
      },
      "code": "ID",
      "raison": "Pas d’indemnité forfaitaire pour la visite du généraliste",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-18-art-13-a-visite",
        "jo-convention-2024-06-04-p-180-annexe-1-art-1-id",
        "ameli-tarifs-mg-p-23-id"
      ]
    },
    {
      "id": "ne-pas-ajouter-id-visite-pont",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "egal": "pont"
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": false
          }
        ]
      },
      "code": "ID",
      "raison": "Pas d’indemnité forfaitaire pour la visite du généraliste",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-18-art-13-a-visite",
        "jo-convention-2024-06-04-p-180-annexe-1-art-1-id",
        "ameli-tarifs-mg-p-23-id"
      ]
    },
    {
      "id": "ne-pas-ajouter-imt",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "actes",
            "contient": "imt"
          },
          {
            "un": [
              {
                "q": "relation",
                "dans": [
                  "mt",
                  "associe",
                  "autre-mt",
                  "sans-mt"
                ]
              },
              {
                "q": "imtAld",
                "egal": false
              }
            ]
          }
        ]
      },
      "code": "IMT",
      "raison": "Réservée au patient en ALD qui te choisit",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-83-art-18-2"
      ]
    },
    {
      "id": "ne-pas-ajouter-imt-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "actes",
            "contient": "imt"
          }
        ]
      },
      "code": "IMT",
      "raison": "Très complexe, et déclaration en consultation physique",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-memo-telemedecine-p-1-consultations-complexes",
        "ameli-ngap-p-83-art-18-2-tres-complexe",
        "jo-convention-2024-06-04-p-18-art-18-2-declaration"
      ]
    },
    {
      "id": "ne-pas-ajouter-mcg-ccp",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "ccp"
          },
          {
            "q": "age",
            "dans": [
              "0-5",
              "6-15",
              "16-25"
            ]
          }
        ]
      },
      "code": "MCG",
      "raison": "Consultation complexe : pas de majoration de coordination",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-8-consultation-complexe",
        "jo-decision-uncam-2024-10-29-art-7-i"
      ]
    },
    {
      "id": "ne-pas-ajouter-mcg-imt",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "imt"
          },
          {
            "q": "relation",
            "egal": "choisit"
          },
          {
            "q": "imtAld",
            "egal": true
          }
        ]
      },
      "code": "MCG",
      "raison": "Consultation IMT : pas de majoration de coordination",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-83-art-18-2-tres-complexe",
        "jo-decision-uncam-2024-10-29-art-7-i"
      ]
    },
    {
      "id": "ne-pas-ajouter-mcg-mph",
      "type": "ne-pas-ajouter",
      "si": {
        "un": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "dossier",
                "egal": "mdph"
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "dossier",
                "egal": "changement-mt"
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "cabinet"
              },
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "dossier",
                "egal": "apa"
              },
              {
                "un": [
                  {
                    "q": "relation",
                    "dans": [
                      "associe",
                      "autre-mt",
                      "sans-mt",
                      "choisit"
                    ]
                  },
                  {
                    "q": "age",
                    "dans": [
                      "0-5",
                      "6-15",
                      "16-25",
                      "26-79"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "MCG",
      "raison": "Consultation très complexe : pas de majoration de coordination",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-67-art-15-9-a-meg-coordination",
        "jo-decision-uncam-2024-10-29-art-7-i"
      ]
    },
    {
      "id": "ne-pas-ajouter-mcg-vl",
      "type": "ne-pas-ajouter",
      "si": {
        "un": [
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "premier",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              },
              {
                "q": "vlContexte",
                "egal": "neurodegeneratif"
              },
              {
                "q": "relation",
                "egal": "mt"
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "premier",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              },
              {
                "q": "vlContexte",
                "egal": "80-ald"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          },
          {
            "tous": [
              {
                "q": "lieu",
                "egal": "domicile"
              },
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "q": "rangDomicile",
                "dans": [
                  "premier",
                  "etablissement",
                  "etablissement-au-dela"
                ]
              },
              {
                "q": "relation",
                "egal": "choisit"
              },
              {
                "un": [
                  {
                    "q": "vlContexte",
                    "egal": "premiere-visite-ald"
                  },
                  {
                    "tous": [
                      {
                        "q": "vlContexte",
                        "egal": "premiere-visite-80"
                      },
                      {
                        "q": "age",
                        "egal": "81-plus"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "code": "MCG",
      "raison": "Visite longue : pas de majoration de coordination",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-coordination",
        "jo-decision-uncam-2024-10-29-art-7-i"
      ]
    },
    {
      "id": "ne-pas-ajouter-md-etablissement-au-dela",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement-au-dela"
          }
        ]
      },
      "code": "MD",
      "raison": "Trois majorations au plus par déplacement en établissement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-md-famille",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "famille"
          }
        ]
      },
      "code": "MD",
      "raison": "Seul le premier patient compte comme une visite",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-28-art-14-2"
      ]
    },
    {
      "id": "ne-pas-ajouter-md-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "pont"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "MD",
      "raison": "Pas avec la garde régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-91-art-22-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mdd-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "MDD",
      "raison": "Pas avec la garde régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-91-art-22-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mdi-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "egal": "0-6"
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "MDI",
      "raison": "Pas avec la garde régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-91-art-22-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mdn-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "MDN",
      "raison": "Pas avec la garde régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-91-art-22-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-choix",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          }
        ]
      },
      "code": "MHP",
      "raison": "Exclue avec l’une comme avec l’autre majoration",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-choix-dimanche",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          }
        ]
      },
      "code": "MHP",
      "raison": "Exclue avec l’une comme avec l’autre majoration",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-choix-milieu",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          }
        ]
      },
      "code": "MHP",
      "raison": "Exclue avec l’une comme avec l’autre majoration",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-choix-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          }
        ]
      },
      "code": "MHP",
      "raison": "Exclue avec l’une comme avec l’autre majoration",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "ouvre"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "20-21",
                      "21-24",
                      "6-8"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "ouvre"
                  },
                  {
                    "q": "heure",
                    "egal": "0-6"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "dimanche-ferie"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "dans": [
                      "samedi-aprem",
                      "pont"
                    ]
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec la garde régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-91-art-22-3-non-cumul",
        "ameli-ngap-p-91-art-22-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-mrt",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "egal": "19-20"
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec MRT et SHE",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-2-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-mrt-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec MRT et SHE",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-2-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-pont",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "pont"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec la majoration de déplacement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "ameli-ngap-p-91-art-22-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-sas",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "egal": "19-20"
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec SNP et SHE",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-sas-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "egal": "19-20"
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec SNP et SHE",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-sas-domicile-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec SNP et SHE",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-sas-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec SNP et SHE",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mhp-sas-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "tcParcours",
            "dans": [
              "oriente",
              "exception"
            ]
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "MHP",
      "raison": "Pas avec SNP et SHE",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-mic-delai",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "hospitDelai",
            "egal": "plus"
          }
        ]
      },
      "code": "MIC",
      "raison": "Au-delà du 2e mois suivant la sortie",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a"
      ]
    },
    {
      "id": "ne-pas-ajouter-mic-relation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "MIC",
      "raison": "Réservée au médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-art-15-5-a"
      ]
    },
    {
      "id": "ne-pas-ajouter-mic-secteur-2",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "hospitMotif",
                "egal": "insuffisance-cardiaque"
              },
              {
                "q": "hospitDelai",
                "dans": [
                  "30j",
                  "45j",
                  "2mois"
                ]
              }
            ]
          },
          {
            "q": "secteur",
            "egal": "s2"
          },
          {
            "q": "c2s",
            "egal": false
          }
        ]
      },
      "code": "MIC",
      "raison": "Secteur 2 sans OPTAM : seulement avec la C2S",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-c2s"
      ]
    },
    {
      "id": "ne-pas-ajouter-mis-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "annonce"
          }
        ]
      },
      "code": "MIS",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-74-art-15-9-b-mis"
      ]
    },
    {
      "id": "ne-pas-ajouter-mis-secteur-2",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "annonce"
          },
          {
            "q": "annonceMotif",
            "egal": "mis"
          },
          {
            "q": "secteur",
            "egal": "s2"
          }
        ]
      },
      "code": "MIS",
      "raison": "Code MTX : secteur 1 ou OPTAM seulement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-secteur",
        "ameli-memo-facturation-mg-p-5-note"
      ]
    },
    {
      "id": "ne-pas-ajouter-mis-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "actes",
            "contient": "annonce"
          }
        ]
      },
      "code": "MIS",
      "raison": "Très complexe : hors du champ de la téléconsultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-memo-telemedecine-p-1-consultations-complexes",
        "ameli-ngap-p-74-art-15-9-b-mis",
        "ameli-ngap-p-72-art-15-9-b-mtx"
      ]
    },
    {
      "id": "ne-pas-ajouter-mm-appel",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "code": "MM",
      "raison": "Demande hors de 19 h à 7 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ne-pas-ajouter-mm-appel-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "code": "MM",
      "raison": "Demande hors de 19 h à 7 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ne-pas-ajouter-mm-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "egal": "0-6"
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "MM",
      "raison": "Pas avec la garde régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-91-art-22-3-non-cumul",
        "ameli-ngap-p-91-art-22-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-mm-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "heure",
            "egal": "0-6"
          }
        ]
      },
      "code": "MM",
      "raison": "Majoration d’urgence : pas en téléconsultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-35-art-14-9-3-a-majorations",
        "jo-decision-uncam-2024-10-29-art-8-iii-d",
        "jo-convention-2024-06-04-p-80-art-50-2-teleconsultation",
        "ameli-memo-telemedecine-p-1-urgence"
      ]
    },
    {
      "id": "ne-pas-ajouter-mn-appel",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "code": "MN",
      "raison": "Demande hors de 19 h à 7 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ne-pas-ajouter-mn-appel-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "code": "MN",
      "raison": "Demande hors de 19 h à 7 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ne-pas-ajouter-mn-appel-domicile-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "code": "MN",
      "raison": "Demande hors de 19 h à 7 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ne-pas-ajouter-mn-appel-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "code": "MN",
      "raison": "Demande hors de 19 h à 7 h",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-24-art-14-nuit"
      ]
    },
    {
      "id": "ne-pas-ajouter-mn-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "MN",
      "raison": "Pas avec la garde régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-91-art-22-3-non-cumul",
        "ameli-ngap-p-91-art-22-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-mn-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "heure",
            "dans": [
              "20-21",
              "21-24",
              "6-8"
            ]
          },
          {
            "non": {
              "tous": [
                {
                  "q": "jour",
                  "dans": [
                    "ouvre",
                    "samedi-matin"
                  ]
                },
                {
                  "q": "heure",
                  "egal": "20-21"
                }
              ]
            }
          }
        ]
      },
      "code": "MN",
      "raison": "Majoration d’urgence : pas en téléconsultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-35-art-14-9-3-a-majorations",
        "jo-decision-uncam-2024-10-29-art-8-iii-d",
        "jo-convention-2024-06-04-p-80-art-50-2-teleconsultation",
        "ameli-memo-telemedecine-p-1-urgence"
      ]
    },
    {
      "id": "ne-pas-ajouter-mn-teleconsultation-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "adresse",
            "egal": "non"
          }
        ]
      },
      "code": "MN",
      "raison": "Majoration d’urgence : pas en téléconsultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-35-art-14-9-3-a-majorations",
        "jo-decision-uncam-2024-10-29-art-8-iii-d",
        "jo-convention-2024-06-04-p-80-art-50-2-teleconsultation",
        "ameli-memo-telemedecine-p-1-urgence"
      ]
    },
    {
      "id": "ne-pas-ajouter-mop-secteur-2",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "q": "relation",
            "egal": "sans-mt"
          },
          {
            "q": "secteur",
            "egal": "s2"
          }
        ]
      },
      "code": "MOP",
      "raison": "Réservée au secteur 1 ou à l’OPTAM",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5",
        "ameli-tarifs-mg-p-24-note-6"
      ]
    },
    {
      "id": "ne-pas-ajouter-mph-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "actes",
            "contient": "dossier"
          }
        ]
      },
      "code": "MPH",
      "raison": "Consultation très complexe : hors du champ de la téléconsultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-memo-telemedecine-p-1-consultations-complexes",
        "ameli-ngap-p-67-68-art-15-9-a-mph"
      ]
    },
    {
      "id": "ne-pas-ajouter-mrt-relation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "MRT",
      "raison": "Réservée au médecin traitant du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "ne-pas-ajouter-mrt-relation-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "MRT",
      "raison": "Réservée au médecin traitant du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "ne-pas-ajouter-mrt-relation-domicile-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "MRT",
      "raison": "Réservée au médecin traitant du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "ne-pas-ajouter-mrt-relation-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "MRT",
      "raison": "Réservée au médecin traitant du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "ne-pas-ajouter-mrt-relation-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "MRT",
      "raison": "Réservée au médecin traitant du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "ne-pas-ajouter-msh-delai",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "45j",
                      "2mois"
                    ]
                  }
                ]
              },
              {
                "q": "hospitDelai",
                "egal": "plus"
              }
            ]
          }
        ]
      },
      "code": "MSH",
      "raison": "Au-delà de 30 jours après l’hospitalisation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-53-art-15-5-b"
      ]
    },
    {
      "id": "ne-pas-ajouter-msh-relation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "MSH",
      "raison": "Réservée au médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-52-53-art-15-5-b"
      ]
    },
    {
      "id": "ne-pas-ajouter-msh-secteur-2",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "hospitMotif",
                "egal": "severe"
              },
              {
                "q": "hospitDelai",
                "egal": "30j"
              }
            ]
          },
          {
            "q": "secteur",
            "egal": "s2"
          },
          {
            "q": "c2s",
            "egal": false
          }
        ]
      },
      "code": "MSH",
      "raison": "Secteur 2 sans OPTAM : seulement avec la C2S",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-c2s"
      ]
    },
    {
      "id": "ne-pas-ajouter-mut-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "adressage-4j"
          }
        ]
      },
      "code": "MUT",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut"
      ]
    },
    {
      "id": "ne-pas-ajouter-mut-garde",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "adressage-4j"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "non": {
              "tous": [
                {
                  "q": "jour",
                  "dans": [
                    "ouvre",
                    "samedi-matin"
                  ]
                },
                {
                  "q": "heure",
                  "dans": [
                    "jour",
                    "19-20"
                  ]
                }
              ]
            }
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "MUT",
      "raison": "Pas avec la permanence des soins régulée",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut"
      ]
    },
    {
      "id": "ne-pas-ajouter-mut-relation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "adressage-4j"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt",
              "choisit"
            ]
          }
        ]
      },
      "code": "MUT",
      "raison": "Réservée au médecin traitant qui adresse",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut"
      ]
    },
    {
      "id": "ne-pas-ajouter-piv-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "annonce"
          }
        ]
      },
      "code": "PIV",
      "raison": "Non ajoutée : voir « À vérifier »",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-75-art-15-9-b-piv"
      ]
    },
    {
      "id": "ne-pas-ajouter-piv-secteur-2",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "annonce"
          },
          {
            "q": "annonceMotif",
            "egal": "piv"
          },
          {
            "q": "secteur",
            "egal": "s2"
          }
        ]
      },
      "code": "PIV",
      "raison": "Code MTX : secteur 1 ou OPTAM seulement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-secteur",
        "ameli-memo-facturation-mg-p-5-note"
      ]
    },
    {
      "id": "ne-pas-ajouter-piv-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "actes",
            "contient": "annonce"
          }
        ]
      },
      "code": "PIV",
      "raison": "Très complexe : hors du champ de la téléconsultation",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-memo-telemedecine-p-1-consultations-complexes",
        "ameli-ngap-p-75-art-15-9-b-piv",
        "ameli-ngap-p-72-art-15-9-b-mtx"
      ]
    },
    {
      "id": "ne-pas-ajouter-rqd-famille-au-dela",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "famille-au-dela"
          },
          {
            "q": "actes",
            "contient": "teleexpertise-demandee"
          }
        ]
      },
      "code": "RQD",
      "raison": "La demande reste facturable seule : choisis « sans le patient ».",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-39-40-art-14-9-6-limite",
        "ameli-ngap-p-40-art-14-9-6-derogation",
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ne-pas-ajouter-rqd-teleconsultation-hors-parcours",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "non": {
              "q": "relation",
              "egal": "mt"
            }
          },
          {
            "q": "tcParcours",
            "egal": "non"
          },
          {
            "q": "actes",
            "contient": "teleexpertise-demandee"
          }
        ]
      },
      "code": "RQD",
      "raison": "La demande reste facturable seule : choisis « sans le patient ».",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-39-40-art-14-9-6-limite",
        "ameli-ngap-p-40-art-14-9-6-derogation",
        "jo-convention-2024-06-04-p-134-art-87-3"
      ]
    },
    {
      "id": "ne-pas-ajouter-snp-mrt",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SNP",
      "raison": "Pas avec MRT",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-2-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-snp-mrt-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SNP",
      "raison": "Pas avec MRT",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-2-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-snp-mt",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SNP",
      "raison": "Patientèle médecin traitant : pas de SNP",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-9-art-10-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-snp-mt-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SNP",
      "raison": "Patientèle médecin traitant : pas de SNP",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-9-art-10-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-snp-mt-domicile-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SNP",
      "raison": "Patientèle médecin traitant : pas de SNP",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-9-art-10-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-snp-mt-soir",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SNP",
      "raison": "Patientèle médecin traitant : pas de SNP",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-9-art-10-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-snp-mt-teleconsultation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "code": "SNP",
      "raison": "Patientèle médecin traitant : pas de SNP",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-9-art-10-4"
      ]
    },
    {
      "id": "ne-pas-ajouter-tcg-hors-parcours",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "non": {
              "q": "relation",
              "egal": "mt"
            }
          },
          {
            "q": "tcParcours",
            "egal": "non"
          }
        ]
      },
      "code": "TCG",
      "raison": "Hors parcours de soins : pas de prise en charge",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-134-art-87-3"
      ]
    },
    {
      "id": "ne-pas-ajouter-te2",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "teleexpertise-donnee"
          }
        ]
      },
      "code": "TE2",
      "raison": "Téléexpertise : en dehors de la présence du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-36-art-14-9-4-hors-presence",
        "ameli-ngap-p-37-art-14-9-4-non-cumul"
      ]
    },
    {
      "id": "ne-pas-ajouter-vg-famille",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "famille"
          }
        ]
      },
      "code": "VG",
      "raison": "Les patients suivants comptent comme des consultations",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-77-art-16"
      ]
    },
    {
      "id": "ne-pas-ajouter-vl-80-ans",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "vlContexte",
            "egal": "80-ald"
          },
          {
            "q": "age",
            "dans": [
              "0-5",
              "6-15",
              "16-25",
              "26-79"
            ]
          }
        ]
      },
      "code": "VL",
      "raison": "Ce contexte vaut à partir de 80 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-c",
        "ameli-memo-visites-longues-vsp-p-2-c"
      ]
    },
    {
      "id": "ne-pas-ajouter-vl-hors-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          }
        ]
      },
      "code": "VL",
      "raison": "Visite réalisée au domicile du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-229-annexe-2-vl",
        "ameli-ngap-p-43-art-15-2-3-a"
      ]
    },
    {
      "id": "ne-pas-ajouter-vl-premiere-visite-moins-de-80-ans",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "vlContexte",
            "egal": "premiere-visite-80"
          },
          {
            "q": "age",
            "dans": [
              "0-5",
              "6-15",
              "16-25",
              "26-79"
            ]
          }
        ]
      },
      "code": "VL",
      "raison": "Sans ALD : il faut plus de 80 ans",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-d",
        "ameli-memo-visites-longues-vsp-p-2-d"
      ]
    },
    {
      "id": "ne-pas-ajouter-vl-relation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "vlContexte",
            "dans": [
              "neurodegeneratif",
              "80-ald"
            ]
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "VL",
      "raison": "Réservée au médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-a",
        "ameli-ngap-p-44-art-15-2-3-c"
      ]
    },
    {
      "id": "ne-pas-ajouter-vrd-patient-suivant",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "VRD",
      "raison": "Une seule majoration de garde par déplacement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3-une-fois",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1"
      ]
    },
    {
      "id": "ne-pas-ajouter-vrm-patient-suivant",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "egal": "0-6"
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "VRM",
      "raison": "Une seule majoration de garde par déplacement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3-une-fois",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1"
      ]
    },
    {
      "id": "ne-pas-ajouter-vrn-patient-suivant",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "ouvre"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "VRN",
      "raison": "Une seule majoration de garde par déplacement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3-une-fois",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1"
      ]
    },
    {
      "id": "ne-pas-ajouter-vrs-patient-suivant",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "famille-au-dela",
              "etablissement",
              "etablissement-au-dela"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "samedi-aprem",
                  "pont"
                ]
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": true
          }
        ]
      },
      "code": "VRS",
      "raison": "Une seule majoration de garde par déplacement",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-90-art-22-3-une-fois",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1"
      ]
    },
    {
      "id": "ne-pas-ajouter-vsp-hors-domicile",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "soins-palliatifs"
          }
        ]
      },
      "code": "VSP",
      "raison": "Visite réalisée au domicile du patient",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-b",
        "ameli-ngap-p-229-annexe-2-vsp"
      ]
    },
    {
      "id": "ne-pas-ajouter-vsp-relation",
      "type": "ne-pas-ajouter",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "soins-palliatifs"
          },
          {
            "q": "relation",
            "dans": [
              "autre-mt",
              "sans-mt"
            ]
          }
        ]
      },
      "code": "VSP",
      "raison": "Réservée au médecin traitant",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-b",
        "ameli-memo-visites-longues-vsp-p-1-b"
      ]
    },
    {
      "id": "verification-ccp-anonymat",
      "type": "verification",
      "si": {
        "ligne": "CCP"
      },
      "raison": "Le patient demande l'anonymat ? Utilise alors un NIR anonyme.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-8-anonymat",
        "ameli-memo-facturation-mg-p-2-ccp"
      ]
    },
    {
      "id": "verification-ccp-une-fois",
      "type": "verification",
      "si": {
        "ligne": "CCP"
      },
      "raison": "Première CCP de ce patient ? Elle ne se facture qu'une fois.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-31-art-14-8-une-fois"
      ]
    },
    {
      "id": "verification-cob-16-25",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "egal": "autre"
          },
          {
            "q": "age",
            "egal": "16-25"
          },
          {
            "ligne": "COB"
          }
        ]
      },
      "raison": "COB après 15 ans : la NGAP dit « à partir de 6 ans », sans limite d'âge ; le mémo d'ameli dit « 6 à 18 ans ».",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-vii-b",
        "ameli-memo-facturation-mg-p-1-cob"
      ]
    },
    {
      "id": "verification-coe-certificat",
      "type": "verification",
      "si": {
        "ligne": "COE"
      },
      "raison": "Certificat de santé adressé à la PMI dans les huit jours ?",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-9-certificat"
      ]
    },
    {
      "id": "verification-coe-maternite",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "egal": "coe-8j"
          },
          {
            "ligne": "COE"
          }
        ]
      },
      "raison": "Examen des huit premiers jours : pris en charge au titre de l'assurance maternité.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-33-art-14-9-maternite"
      ]
    },
    {
      "id": "verification-examen-r2132-1",
      "type": "verification",
      "si": {
        "un": [
          {
            "ligne": "COD"
          },
          {
            "ligne": "COB"
          }
        ]
      },
      "raison": "L'examen est-il l'un des examens obligatoires de l'article R. 2132-1 du code de la santé publique ?",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "verification-f-samedi-nuit",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "samedi-aprem"
              },
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          }
        ]
      },
      "raison": "Samedi soir, urgence : la majoration F « s’applique à partir du samedi midi uniquement pour les consultations réalisées par le médecin généraliste de garde au cabinet » (tableau des tarifs, note 3), et le médecin de garde relève aussi des majorations régulées : la note ne dit pas laquelle prévaut. L’outil garde la majoration de nuit (MN).",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-180-annexe-1-art-1-note-3",
        "ameli-tarifs-mg-p-24-note-4",
        "ameli-ngap-p-90-art-22-3"
      ]
    },
    {
      "id": "verification-garde-regulee",
      "type": "verification",
      "si": {
        "un": [
          {
            "ligne": "CRN"
          },
          {
            "ligne": "CRM"
          },
          {
            "ligne": "CRD"
          },
          {
            "ligne": "CRS"
          },
          {
            "ligne": "VRN"
          },
          {
            "ligne": "VRM"
          },
          {
            "ligne": "VRD"
          },
          {
            "ligne": "VRS"
          }
        ]
      },
      "raison": "Garde régulée : le patient ne fait pas l’avance des frais (dispense d’avance). Pas de forfait de régulation pour la même plage horaire.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-79-art-50-1-dispense",
        "ameli-ngap-p-91-art-22-3-forfaits"
      ]
    },
    {
      "id": "verification-gl-80-ans",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "age",
            "egal": "80"
          },
          {
            "un": [
              {
                "ligne": "GL1"
              },
              {
                "ligne": "GL2"
              },
              {
                "ligne": "GL3"
              }
            ]
          }
        ]
      },
      "raison": "« Plus de 80 ans » : dès 80 ans, comme le lit le mémo d'ameli (« 80 ans ou plus »), ou à partir de 81 ans ? Le texte se lit des deux façons.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii",
        "ameli-memo-facturation-mg-p-6-gl1"
      ]
    },
    {
      "id": "verification-gl-teleconsultation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "un": [
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "dossier"
                  },
                  {
                    "q": "dossier",
                    "egal": "apa"
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "Consultation longue (GL1, GL2, GL3) en téléconsultation : aucun texte ne la prévoit ni ne l'écarte ; seule la TCG est cotée ici.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii",
        "ameli-memo-telemedecine-p-1-consultations-complexes"
      ]
    },
    {
      "id": "verification-gl-une-fois-par-an",
      "type": "verification",
      "si": {
        "un": [
          {
            "ligne": "GL1"
          },
          {
            "ligne": "GL2"
          }
        ]
      },
      "raison": "Pas déjà facturée cette année pour ce patient ? Chaque consultation longue se facture une fois par an.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii"
      ]
    },
    {
      "id": "verification-gl1-un-par-sejour",
      "type": "verification",
      "si": {
        "ligne": "GL1"
      },
      "raison": "Aucune MIC ni MSH déjà facturée pour ce séjour ? Une seule de GL1, MIC ou MSH par hospitalisation.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a"
      ]
    },
    {
      "id": "verification-gl2-associe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "deprescription"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé : la GL2 est celle du médecin traitant, et l’associé n’y est assimilé que « dans le cadre du parcours de soins », quand le médecin traitant est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "jo-decision-uncam-2024-10-29-art-7-viii-b"
      ]
    },
    {
      "id": "verification-gl2-bilan-medication",
      "type": "verification",
      "si": {
        "ligne": "GL2"
      },
      "raison": "Un bilan de médication a-t-il été fait en pharmacie ?",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-b",
        "ameli-memo-facturation-mg-p-6-gl2"
      ]
    },
    {
      "id": "verification-gl2-dix-lignes",
      "type": "verification",
      "si": {
        "ligne": "GL2"
      },
      "raison": "Au moins 10 lignes de traitements médicamenteux ?",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-b"
      ]
    },
    {
      "id": "verification-gl3-ou-mph",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "dossier"
              },
              {
                "q": "dossier",
                "egal": "apa"
              },
              {
                "q": "relation",
                "egal": "mt"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              }
            ]
          }
        ]
      },
      "raison": "Une seule GL3 ou MPH par patient. Le mémo d'ameli réserve la MPH du dossier APA au patient dont tu n'es pas le médecin traitant, ou de moins de 80 ans ; la convention ouvre cette MPH sans condition d'âge.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-c",
        "ameli-memo-facturation-mg-p-4-mph-apa",
        "jo-convention-2024-06-04-p-126-art-78-1-mph-apa",
        "ameli-memo-facturation-mg-p-6-gl3"
      ]
    },
    {
      "id": "verification-ik-distance",
      "type": "verification",
      "si": {
        "tous": [
          {
            "un": [
              {
                "ligne": "IK"
              },
              {
                "ligne": "IKM"
              }
            ]
          },
          {
            "non": {
              "tous": [
                {
                  "ligne": "MDM"
                },
                {
                  "ligne": "IK"
                }
              ]
            }
          }
        ]
      },
      "raison": "Distance aller comptée depuis ton cabinet (si tu remplaces : celui du remplacé, lecture à confirmer), retour supposé égal. Si un généraliste exerce plus près du patient, la caisse ne rembourse pas plus que l’indemnité calculée pour lui, sauf pour le médecin traitant, dans la limite de 10 km en zone urbaine et de 30 km en zone rurale (NGAP, article 13 C).",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ngap-p-20-art-13-c-3",
        "ameli-ngap-p-20-art-13-c-3-derogation",
        "jo-convention-2024-06-04-p-9-art-10-4"
      ]
    },
    {
      "id": "verification-ik-distance-cabinet-montagne",
      "type": "verification",
      "si": {
        "tous": [
          {
            "ligne": "MDM"
          },
          {
            "ligne": "IK"
          }
        ]
      },
      "raison": "Distance aller comptée depuis ton cabinet (si tu remplaces : celui du remplacé, lecture à confirmer), retour supposé égal. Si un généraliste exerce plus près du patient, la caisse ne rembourse pas plus que l’indemnité calculée pour lui, sauf pour le médecin traitant, dans la limite de 10 km en zone urbaine et de 30 km en zone rurale (NGAP, article 13 C). Ton cabinet ou le domicile du patient est en zone de montagne, et le trajet est compté en plaine : le texte ne dit pas quel point du trajet compte.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ngap-p-20-art-13-c-3",
        "ameli-ngap-p-20-art-13-c-3-derogation",
        "jo-convention-2024-06-04-p-9-art-10-4",
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-21-art-13-c-4",
        "ameli-ngap-p-29-art-14-2-5"
      ]
    },
    {
      "id": "verification-ik-urgence-choisie-dimanche",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          }
        ]
      },
      "raison": "Urgence choisie pour une visite justifiée : les IK sont remboursées si la visite « ouvre droit » à la MU ou à la majoration de déplacement (NGAP, article 13 C). Lecture A : la visite justifiée ouvre ce droit, quelle que soit la majoration facturée, et l’article 14 ajoute la majoration « en plus des honoraires normaux et, le cas échéant, de l’indemnité de déplacement » : IK dues, hors de l’agglomération. Lecture B : sans majoration de déplacement facturée, pas d’IK. L’outil ne les ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "verification-ik-urgence-choisie-nuit",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          }
        ]
      },
      "raison": "Urgence choisie pour une visite justifiée : les IK sont remboursées si la visite « ouvre droit » à la MU ou à la majoration de déplacement (NGAP, article 13 C). Lecture A : la visite justifiée ouvre ce droit, quelle que soit la majoration facturée, et l’article 14 ajoute la majoration « en plus des honoraires normaux et, le cas échéant, de l’indemnité de déplacement » : IK dues, hors de l’agglomération. Lecture B : sans majoration de déplacement facturée, pas d’IK. L’outil ne les ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "verification-ik-urgence-choisie-nuit-milieu",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          }
        ]
      },
      "raison": "Urgence choisie pour une visite justifiée : les IK sont remboursées si la visite « ouvre droit » à la MU ou à la majoration de déplacement (NGAP, article 13 C). Lecture A : la visite justifiée ouvre ce droit, quelle que soit la majoration facturée, et l’article 14 ajoute la majoration « en plus des honoraires normaux et, le cas échéant, de l’indemnité de déplacement » : IK dues, hors de l’agglomération. Lecture B : sans majoration de déplacement facturée, pas d’IK. L’outil ne les ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "verification-ik-urgence-choisie-nuit-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "urgence"
          }
        ]
      },
      "raison": "Urgence choisie pour une visite justifiée : les IK sont remboursées si la visite « ouvre droit » à la MU ou à la majoration de déplacement (NGAP, article 13 C). Lecture A : la visite justifiée ouvre ce droit, quelle que soit la majoration facturée, et l’article 14 ajoute la majoration « en plus des honoraires normaux et, le cas échéant, de l’indemnité de déplacement » : IK dues, hors de l’agglomération. Lecture B : sans majoration de déplacement facturée, pas d’IK. L’outil ne les ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c-mu-md",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-29-art-14-2-3"
      ]
    },
    {
      "id": "verification-ik-zone-montagne",
      "type": "verification",
      "si": {
        "ligne": "IKM"
      },
      "raison": "Montagne : le texte ne dit pas quel point du trajet compte (cabinet, domicile du patient, route) ; l’outil suit ta réponse.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-19-art-13-c",
        "ameli-ngap-p-19-art-13-c-1",
        "ameli-ngap-p-21-art-13-c-4",
        "jo-convention-2024-06-04-p-128-art-80-3"
      ]
    },
    {
      "id": "verification-imt-une-fois",
      "type": "verification",
      "si": {
        "ligne": "IMT"
      },
      "raison": "Première IMT pour ce patient ? Elle ne se facture qu'une fois.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-83-art-18-2"
      ]
    },
    {
      "id": "verification-mcu",
      "type": "verification",
      "si": {
        "ligne": "MCU"
      },
      "raison": "MCU : patient reçu dans les 4 jours ouvrés qui suivent la sollicitation, au tarif opposable.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mcu"
      ]
    },
    {
      "id": "verification-md-appel-nuit",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "raison": "Visite justifiée la nuit, demande reçue hors de 19 h à 7 h : la majoration de déplacement de nuit (MDN, MDI) vaut « dans les conditions prévues au deuxième alinéa de l’article 14 », celles de l’appel entre 19 h et 7 h (NGAP, article 14.2) ; le texte ne dit pas si la MD de jour reste due. S’il l’est, elle exclut la MHP (convention, article 50-2). L’outil garde la MHP.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "ameli-ngap-p-91-art-22-4"
      ]
    },
    {
      "id": "verification-md-appel-nuit-milieu",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "raison": "Visite justifiée la nuit, demande reçue hors de 19 h à 7 h : la majoration de déplacement de nuit (MDN, MDI) vaut « dans les conditions prévues au deuxième alinéa de l’article 14 », celles de l’appel entre 19 h et 7 h (NGAP, article 14.2) ; le texte ne dit pas si la MD de jour reste due. S’il l’est, elle exclut la MHP (convention, article 50-2). L’outil garde la MHP.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "ameli-ngap-p-91-art-22-4"
      ]
    },
    {
      "id": "verification-md-appel-nuit-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": false
          }
        ]
      },
      "raison": "Visite justifiée la nuit, demande reçue hors de 19 h à 7 h : la majoration de déplacement de nuit (MDN, MDI) vaut « dans les conditions prévues au deuxième alinéa de l’article 14 », celles de l’appel entre 19 h et 7 h (NGAP, article 14.2) ; le texte ne dit pas si la MD de jour reste due. S’il l’est, elle exclut la MHP (convention, article 50-2). L’outil garde la MHP.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-nuit",
        "jo-convention-2024-06-04-p-80-art-50-2-mhp",
        "ameli-ngap-p-91-art-22-4"
      ]
    },
    {
      "id": "verification-md-etablissement",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "un": [
              {
                "ligne": "MD"
              },
              {
                "ligne": "MDM"
              }
            ]
          }
        ]
      },
      "raison": "Deuxième ou troisième patient de l’établissement ? La majoration de déplacement peut être facturée pour chaque patient dans la limite de trois par déplacement.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-4"
      ]
    },
    {
      "id": "verification-md-motif",
      "type": "verification",
      "si": {
        "un": [
          {
            "ligne": "MD"
          },
          {
            "ligne": "MDM"
          }
        ]
      },
      "raison": "Le motif de la visite se communique au service médical, à sa demande.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2-motif",
        "ameli-memo-visites-longues-vsp-p-2-note"
      ]
    },
    {
      "id": "verification-md-motif-heures",
      "type": "verification",
      "si": {
        "un": [
          {
            "ligne": "MDN"
          },
          {
            "ligne": "MDI"
          },
          {
            "ligne": "MDD"
          }
        ]
      },
      "raison": "Le motif de la visite se communique au service médical, à sa demande.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-28-art-14-2-motif",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "id": "verification-md-sas",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "justifiee",
            "egal": true
          }
        ]
      },
      "raison": "Visite justifiée, adressée par le SAS : la MVR est « cumulable avec les majorations SNP, SHE et le code prestation MCY » (NGAP, article 14.1.5), et aucun texte ne dit si la MD s’y ajoute. L’outil ne l’ajoute pas, ni les IK, qu’elle ouvrirait.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-27-art-14-1-5",
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "verification-md-sas-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "justifiee",
            "egal": true
          }
        ]
      },
      "raison": "Visite justifiée, adressée par le SAS : la MVR est « cumulable avec les majorations SNP, SHE et le code prestation MCY » (NGAP, article 14.1.5), et aucun texte ne dit si la MD s’y ajoute. L’outil ne l’ajoute pas, ni les IK, qu’elle ouvrirait.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-27-art-14-1-5",
        "ameli-ngap-p-28-art-14-2",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "verification-mdn-mdi-mdd-etablissement",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "etablissement"
          },
          {
            "un": [
              {
                "ligne": "MDN"
              },
              {
                "ligne": "MDI"
              },
              {
                "ligne": "MDD"
              }
            ]
          }
        ]
      },
      "raison": "Deuxième ou troisième patient de l’établissement ? La majoration de déplacement peut être facturée pour chaque patient dans la limite de trois par déplacement.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-4",
        "ameli-ngap-p-29-art-14-2-1"
      ]
    },
    {
      "id": "verification-mis",
      "type": "verification",
      "si": {
        "ligne": "MIS"
      },
      "raison": "MIS : après une consultation d’annonce ; une seule fois par patient.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-74-art-15-9-b-mis",
        "ameli-ngap-p-74-art-15-9-b-mis-une-fois",
        "ameli-memo-facturation-mg-p-5-mis"
      ]
    },
    {
      "id": "verification-mis-piv-domicile",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "annonce"
          }
        ]
      },
      "raison": "MIS ou PIV à domicile : elles majorent une « consultation initiale » (NGAP, article 15.9 b), mais la NGAP appelle aussi « consultation » un acte fait chez le patient (« Consultation réalisée au domicile du patient », article 15.2.3). Le texte se lit des deux façons : l’outil ne les ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-74-art-15-9-b-mis",
        "ameli-ngap-p-75-art-15-9-b-piv",
        "ameli-ngap-p-43-art-15-2-3-a"
      ]
    },
    {
      "id": "verification-mop-80-ans",
      "type": "verification",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "dans": [
                  "cabinet",
                  "domicile",
                  "teleconsultation"
                ]
              },
              {
                "un": [
                  {
                    "ligne": "G"
                  },
                  {
                    "ligne": "VG"
                  },
                  {
                    "ligne": "TCG"
                  },
                  {
                    "ligne": "IMT"
                  },
                  {
                    "ligne": "MPH"
                  },
                  {
                    "ligne": "VL"
                  },
                  {
                    "ligne": "VSP"
                  },
                  {
                    "ligne": "GL1"
                  },
                  {
                    "ligne": "GL2"
                  },
                  {
                    "ligne": "GL3"
                  }
                ]
              }
            ]
          },
          {
            "q": "age",
            "egal": "80"
          },
          {
            "q": "relation",
            "egal": "sans-mt"
          },
          {
            "q": "secteur",
            "egal": "s1"
          }
        ]
      },
      "raison": "80 ans, pas encore 81 : la MOP vaut pour les patients « âgés de plus de 80 ans » (NGAP, article 15.2.5), dès 80 ans ou à partir de 81 ans : le texte se lit des deux façons. L’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5"
      ]
    },
    {
      "id": "verification-mop-associe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "dans": [
                  "cabinet",
                  "domicile",
                  "teleconsultation"
                ]
              },
              {
                "un": [
                  {
                    "ligne": "G"
                  },
                  {
                    "ligne": "VG"
                  },
                  {
                    "ligne": "TCG"
                  },
                  {
                    "ligne": "IMT"
                  },
                  {
                    "ligne": "MPH"
                  },
                  {
                    "ligne": "VL"
                  },
                  {
                    "ligne": "VSP"
                  },
                  {
                    "ligne": "GL1"
                  },
                  {
                    "ligne": "GL2"
                  },
                  {
                    "ligne": "GL3"
                  }
                ]
              }
            ]
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé : l’associé n’est assimilé au médecin traitant que « dans le cadre du parcours de soins », quand celui-ci est indisponible (convention, article 18-3). La MOP, réservée aux patients dont tu n’es pas le médecin traitant, t’est-elle ouverte ? Le texte se lit des deux façons : l’outil ne l’ajoute pas. Elle est réservée au secteur 1 et à l’OPTAM.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-mop-autre-medecin-traitant",
      "type": "verification",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "dans": [
                  "cabinet",
                  "domicile",
                  "teleconsultation"
                ]
              },
              {
                "un": [
                  {
                    "ligne": "G"
                  },
                  {
                    "ligne": "VG"
                  },
                  {
                    "ligne": "TCG"
                  },
                  {
                    "ligne": "IMT"
                  },
                  {
                    "ligne": "MPH"
                  },
                  {
                    "ligne": "VL"
                  },
                  {
                    "ligne": "VSP"
                  },
                  {
                    "ligne": "GL1"
                  },
                  {
                    "ligne": "GL2"
                  },
                  {
                    "ligne": "GL3"
                  }
                ]
              }
            ]
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "q": "relation",
            "egal": "autre-mt"
          }
        ]
      },
      "raison": "Patient d’un autre médecin traitant : la MOP « bénéficie aux médecins pour les patients dont ils ne sont pas le médecin traitant et pour les médecins généralistes en l’absence du médecin traitant » (NGAP, article 15.2.5). Le généraliste la facture-t-il pour tout patient dont il n’est pas le médecin traitant, ou seulement en l’absence de celui-ci ? Le texte se lit des deux façons : l’outil ne l’ajoute pas. Elle est réservée au secteur 1 et à l’OPTAM.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5"
      ]
    },
    {
      "id": "verification-mop-choisit",
      "type": "verification",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "dans": [
                  "cabinet",
                  "domicile",
                  "teleconsultation"
                ]
              },
              {
                "un": [
                  {
                    "ligne": "G"
                  },
                  {
                    "ligne": "VG"
                  },
                  {
                    "ligne": "TCG"
                  },
                  {
                    "ligne": "IMT"
                  },
                  {
                    "ligne": "MPH"
                  },
                  {
                    "ligne": "VL"
                  },
                  {
                    "ligne": "VSP"
                  },
                  {
                    "ligne": "GL1"
                  },
                  {
                    "ligne": "GL2"
                  },
                  {
                    "ligne": "GL3"
                  }
                ]
              }
            ]
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "q": "relation",
            "egal": "choisit"
          }
        ]
      },
      "raison": "Le patient te choisit aujourd’hui comme médecin traitant : la MOP vaut pour les patients dont tu n’es pas le médecin traitant, et le choix prend effet à la date de signature du formulaire (convention, article 18-2). Le texte ne dit pas si elle t’est encore ouverte : l’outil ne l’ajoute pas. Elle est réservée au secteur 1 et à l’OPTAM.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5",
        "jo-convention-2024-06-04-p-18-art-18-2"
      ]
    },
    {
      "id": "verification-mop-remplacant",
      "type": "verification",
      "si": {
        "tous": [
          {
            "tous": [
              {
                "q": "lieu",
                "dans": [
                  "cabinet",
                  "domicile",
                  "teleconsultation"
                ]
              },
              {
                "un": [
                  {
                    "ligne": "G"
                  },
                  {
                    "ligne": "VG"
                  },
                  {
                    "ligne": "TCG"
                  },
                  {
                    "ligne": "IMT"
                  },
                  {
                    "ligne": "MPH"
                  },
                  {
                    "ligne": "VL"
                  },
                  {
                    "ligne": "VSP"
                  },
                  {
                    "ligne": "GL1"
                  },
                  {
                    "ligne": "GL2"
                  },
                  {
                    "ligne": "GL3"
                  }
                ]
              }
            ]
          },
          {
            "q": "age",
            "dans": [
              "80",
              "81-plus"
            ]
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "raison": "Si tu remplaces son médecin traitant : la MOP « bénéficie aux médecins pour les patients dont ils ne sont pas le médecin traitant et pour les médecins généralistes en l’absence du médecin traitant » (NGAP, article 15.2.5), mais le remplaçant « adopte la situation du remplacé » (convention, article 10-4). Le texte se lit des deux façons : l’outil ne l’ajoute pas. Ton propre patient : pas de MOP. Elle est réservée au secteur 1 et à l’OPTAM.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-48-art-15-2-5",
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-mph-apa-sans-gl3",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "apa"
          },
          {
            "non": {
              "tous": [
                {
                  "q": "actes",
                  "contient": "dossier"
                },
                {
                  "q": "dossier",
                  "egal": "apa"
                },
                {
                  "q": "relation",
                  "egal": "mt"
                },
                {
                  "q": "age",
                  "dans": [
                    "80",
                    "81-plus"
                  ]
                }
              ]
            }
          },
          {
            "ligne": "MPH"
          }
        ]
      },
      "raison": "Pas de GL3 déjà facturée pour cette demande d'APA ?",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-126-art-78-1-mph-apa",
        "jo-decision-uncam-2024-10-29-art-7-xiv-b"
      ]
    },
    {
      "id": "verification-mph-deux-medecins-traitants",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "changement-mt"
          },
          {
            "ligne": "MPH"
          }
        ]
      },
      "raison": "L'ancien et le nouveau médecin traitant facturent chacun la MPH.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-69-art-15-9-a-mph-2"
      ]
    },
    {
      "id": "verification-mph-handicap-severe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "changement-mt"
          },
          {
            "ligne": "MPH"
          }
        ]
      },
      "raison": "Handicap sévère : le patient a-t-il besoin d'un aidant dans les actes essentiels de la vie quotidienne ?",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-69-art-15-9-a-mph-2"
      ]
    },
    {
      "id": "verification-mph-mdph-certificat",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "mdph"
          },
          {
            "ligne": "MPH"
          }
        ]
      },
      "raison": "Premier dépôt à la MDPH, avec le certificat complet (ni le certificat simplifié, ni les seuls volets ORL ou ophtalmologique) ?",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-69-art-15-9-a-mph-1-facturation"
      ]
    },
    {
      "id": "verification-mph-mdph-une-fois",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "mdph"
          },
          {
            "ligne": "MPH"
          }
        ]
      },
      "raison": "Première MPH pour un certificat MDPH de ce patient ? Elle ne se facture qu'une fois.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-69-art-15-9-a-mph-1-facturation"
      ]
    },
    {
      "id": "verification-mrt",
      "type": "verification",
      "si": {
        "ligne": "MRT"
      },
      "raison": "MRT : patient vu dans les 48 heures qui suivent la demande du 15, pendant tes horaires habituels de consultation ; tu dois pouvoir attester l’appel de la régulation ; au tarif opposable.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt",
        "ameli-ngap-p-90-art-22-2-attester",
        "ameli-ngap-p-90-art-22-2-non-cumul"
      ]
    },
    {
      "id": "verification-mrt-associe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé, à la demande du 15 : la MRT est celle du « médecin traitant du patient » (NGAP, article 22-2), et l’associé n’y est assimilé que « dans le cadre du parcours de soins », quand le médecin traitant est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-mrt-associe-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé, à la demande du 15 : la MRT est celle du « médecin traitant du patient » (NGAP, article 22-2), et l’associé n’y est assimilé que « dans le cadre du parcours de soins », quand le médecin traitant est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-mrt-hors-cabinet",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "dans": [
              "mt",
              "associe"
            ]
          }
        ]
      },
      "raison": "À la demande du 15, à domicile ou en téléconsultation : la MRT est celle de « la consultation réalisée en urgence par le médecin traitant » (NGAP, article 22-2) ; le texte ne dit rien de la visite ni de la téléconsultation. L’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt",
        "jo-convention-2024-06-04-p-77-art-49-4-mrt"
      ]
    },
    {
      "id": "verification-mrt-hors-cabinet-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "dans": [
              "mt",
              "associe"
            ]
          }
        ]
      },
      "raison": "À la demande du 15, à domicile ou en téléconsultation : la MRT est celle de « la consultation réalisée en urgence par le médecin traitant » (NGAP, article 22-2) ; le texte ne dit rien de la visite ni de la téléconsultation. L’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt",
        "jo-convention-2024-06-04-p-77-art-49-4-mrt"
      ]
    },
    {
      "id": "verification-mrt-hors-cabinet-teleconsultation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "dans": [
              "mt",
              "associe"
            ]
          }
        ]
      },
      "raison": "À la demande du 15, à domicile ou en téléconsultation : la MRT est celle de « la consultation réalisée en urgence par le médecin traitant » (NGAP, article 22-2) ; le texte ne dit rien de la visite ni de la téléconsultation. L’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-89-90-art-22-2-mrt",
        "jo-convention-2024-06-04-p-77-art-49-4-mrt"
      ]
    },
    {
      "id": "verification-msh-mic-associe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé : MSH et MIC sont celles du médecin traitant, et l’associé n’y est assimilé que « dans le cadre du parcours de soins », quand le médecin traitant est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne les ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b"
      ]
    },
    {
      "id": "verification-msh-mic-avec-mis-piv",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "un": [
              {
                "ligne": "MIS"
              },
              {
                "ligne": "PIV"
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j",
                      "2mois"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "MSH ou MIC avec MIS ou PIV : les majorations complexes et très complexes « ne se cumulent pas entre elles » (NGAP, article 15.9 b) ; MSH et MIC accompagnent une « consultation longue et complexe » (article 15.5) sans figurer dans les listes des articles 15.8 et 15.9. Le texte se lit des deux façons : l’outil garde MIS ou PIV, sans MSH ni MIC.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-72-art-15-9-b-non-cumul",
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b"
      ]
    },
    {
      "id": "verification-msh-mic-consultation-complexe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "un": [
              {
                "ligne": "VL"
              },
              {
                "ligne": "VSP"
              },
              {
                "ligne": "MPH"
              },
              {
                "ligne": "CCP"
              }
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "severe"
                  },
                  {
                    "q": "hospitDelai",
                    "egal": "30j"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "actes",
                    "contient": "apres-hospit"
                  },
                  {
                    "q": "relation",
                    "egal": "mt"
                  },
                  {
                    "q": "hospitMotif",
                    "egal": "insuffisance-cardiaque"
                  },
                  {
                    "q": "hospitDelai",
                    "dans": [
                      "30j",
                      "45j",
                      "2mois"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "MSH ou MIC avec une consultation complexe ou très complexe (VL, VSP, MPH, CCP) : celles-ci « ne sont pas facturables avec une majoration complexe ou très complexe » (NGAP, articles 15.8 et 15.9) ; MSH et MIC accompagnent une « consultation longue et complexe » (article 15.5) sans figurer dans les listes de ces articles. Le texte se lit des deux façons : l’outil ne les ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-54-art-15-8-a-a-non-cumul",
        "ameli-ngap-p-67-art-15-9-a-non-cumul",
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b"
      ]
    },
    {
      "id": "verification-msh-mic-pdsa",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "un": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "0-6",
                  "6-8"
                ]
              },
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "un": [
              {
                "ligne": "MSH"
              },
              {
                "ligne": "MIC"
              }
            ]
          }
        ]
      },
      "raison": "MSH ou MIC à domicile, visite justifiée, la nuit, le dimanche ou le samedi après-midi : elles « ne sont pas facturables avec les majorations MDN et MDD » (NGAP, article 15.5 ; la MDI est la MDN de minuit à 6 h, article 14.2, 1). Les IK sont remboursées si la visite « ouvre droit » à la majoration de déplacement (article 13 C) : la visite justifiée y ouvre droit, mais la majoration n’est pas facturable ici. Le texte se lit des deux façons : l’outil n’ajoute pas les IK.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-51-art-15-5-un-sejour",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "verification-msh-mic-teleconsultation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "mt"
          }
        ]
      },
      "raison": "Après une hospitalisation, en téléconsultation : la TCG ouvre droit aux majorations d’une consultation de référence (NGAP, article 14.9.3), mais MSH et MIC accompagnent une consultation « longue et complexe » (article 15.5), et les consultations complexes ne rentrent pas dans le champ de la téléconsultation (mémo d’ameli). Le texte se lit des deux façons : l’outil ne les ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-35-art-14-9-3-a-majorations",
        "ameli-memo-telemedecine-p-1-consultations-complexes",
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b"
      ]
    },
    {
      "id": "verification-msh-mic-un-sejour",
      "type": "verification",
      "si": {
        "un": [
          {
            "ligne": "MSH"
          },
          {
            "ligne": "MIC"
          }
        ]
      },
      "raison": "Aucune GL1, ni autre MIC ou MSH, déjà facturée pour ce séjour ? Une seule de GL1, MIC ou MSH par hospitalisation.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a",
        "ameli-ngap-p-51-art-15-5-un-sejour"
      ]
    },
    {
      "id": "verification-mu-visite-longue",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "un": [
              {
                "ligne": "VL"
              },
              {
                "ligne": "VSP"
              }
            ]
          }
        ]
      },
      "raison": "Départ sur-le-champ avec une visite longue ou une VSP : aucun texte ne prévoit ni n’exclut la MU avec la visite longue (ou la VSP) ; elle n’est pas ajoutée.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-25-art-14-1",
        "jo-decision-uncam-2024-10-29-art-7-ix",
        "jo-decision-uncam-2024-01-15-art-5-iii",
        "ameli-memo-visites-longues-vsp-p-2-note",
        "ameli-ngap-p-44-art-15-2-3-a-c-trimestre",
        "ameli-ngap-p-44-art-15-2-3-b-vsp"
      ]
    },
    {
      "id": "verification-mut",
      "type": "verification",
      "si": {
        "ligne": "MUT"
      },
      "raison": "MUT : adressage à un autre spécialiste pour une intervention dans les 4 jours ouvrés, au tarif opposable.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut"
      ]
    },
    {
      "id": "verification-mut-associe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "teleconsultation"
            ]
          },
          {
            "q": "actes",
            "contient": "adressage-4j"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé : la MUT est celle du médecin traitant, et l’associé n’y est assimilé que « dans le cadre du parcours de soins », quand le médecin traitant est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-mut-domicile",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "adressage-4j"
          }
        ]
      },
      "raison": "MUT à domicile : la MUT est celle de « la consultation du médecin traitant adressant le patient » (NGAP, article 14.1.6), mais la NGAP appelle aussi « consultation » un acte fait chez le patient (« Consultation réalisée au domicile du patient », article 15.2.3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-27-28-art-14-1-6",
        "jo-convention-2024-06-04-p-78-art-49-4-mut",
        "ameli-ngap-p-43-art-15-2-3-a"
      ]
    },
    {
      "id": "verification-mvr",
      "type": "verification",
      "si": {
        "ligne": "MVR"
      },
      "raison": "MVR : visite dans les 24 heures qui suivent l’appel de la régulation du SAS, au tarif opposable.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-27-art-14-1-5",
        "jo-convention-2024-06-04-p-77-art-49-2-mvr"
      ]
    },
    {
      "id": "verification-p9-cabinet-pont",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "pont"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          }
        ]
      },
      "raison": "Jour de pont, hors régulation : la MHP vaut « aux horaires de PDSA » (NGAP, article 22-4), que fixe le cahier des charges régional. L’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "jo-convention-2024-06-04-p-78-art-50-1-cahier"
      ]
    },
    {
      "id": "verification-p9-cabinet-samedi",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "samedi-aprem"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          }
        ]
      },
      "raison": "Samedi après-midi, hors régulation : la MHP vaut « aux horaires de PDSA » (NGAP, article 22-4), que fixe le cahier des charges régional ; la majoration F « s’applique à partir du samedi midi uniquement pour les consultations réalisées par le médecin généraliste de garde au cabinet » (note 3 des tarifs), et le médecin de garde relève aussi des majorations régulées. L’outil n’ajoute ni l’une ni l’autre.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "jo-convention-2024-06-04-p-78-art-50-1-cahier",
        "jo-convention-2024-06-04-p-180-annexe-1-art-1-note-3",
        "ameli-tarifs-mg-p-24-note-4"
      ]
    },
    {
      "id": "verification-p9-teleconsultation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "pont"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "ligne": "TCG"
          }
        ]
      },
      "raison": "Samedi après-midi ou jour de pont, hors régulation : la MHP vaut « aux horaires de PDSA » (NGAP, article 22-4), que fixe le cahier des charges régional. L’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "jo-convention-2024-06-04-p-78-art-50-1-cahier",
        "ameli-ngap-p-35-art-14-9-3-a-majorations"
      ]
    },
    {
      "id": "verification-p9-visite",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "premier",
              "etablissement"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "pont"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": false
          }
        ]
      },
      "raison": "Samedi après-midi ou jour de pont, hors régulation : la MHP vaut « aux horaires de PDSA » (NGAP, article 22-4), que fixe le cahier des charges régional. L’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "jo-convention-2024-06-04-p-78-art-50-1-cahier"
      ]
    },
    {
      "id": "verification-p9-visite-suivant",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "dans": [
              "famille",
              "etablissement-au-dela"
            ]
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "samedi-aprem"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "jour",
                    "egal": "pont"
                  },
                  {
                    "q": "heure",
                    "dans": [
                      "jour",
                      "19-20"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          }
        ]
      },
      "raison": "Samedi après-midi ou jour de pont, hors régulation : la MHP vaut « aux horaires de PDSA » (NGAP, article 22-4), que fixe le cahier des charges régional. L’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-91-art-22-4",
        "jo-convention-2024-06-04-p-78-art-50-1-pdsa",
        "jo-convention-2024-06-04-p-78-art-50-1-cahier",
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1"
      ]
    },
    {
      "id": "verification-piv",
      "type": "verification",
      "si": {
        "ligne": "PIV"
      },
      "raison": "PIV : lors de l’initiation de la prise en charge, après une consultation d’annonce ; une seule fois par patient.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-75-art-15-9-b-piv",
        "ameli-ngap-p-75-art-15-9-b-piv-une-fois",
        "ameli-memo-facturation-mg-p-5-piv"
      ]
    },
    {
      "id": "verification-precise-annonce",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "actes",
            "contient": "annonce"
          },
          {
            "q": "annonceMotif",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Précise la pathologie annoncée : cancer, pathologie neurologique grave ou neurodégénérative, trouble du neuro-développement, ou infection par le VIH ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-74-art-15-9-b-mis",
        "ameli-ngap-p-75-art-15-9-b-piv"
      ]
    },
    {
      "id": "verification-precise-choix-dimanche",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "egal": "dimanche-ferie"
              },
              {
                "q": "heure",
                "dans": [
                  "jour",
                  "19-20"
                ]
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Deux majorations possibles, qui ne se cumulent pas : l’urgence (la nuit MN ou MM, le dimanche F) ou le déplacement (la nuit MDN ou MDI, le dimanche MDD), avec les IK si elles sont dues. Avec l’urgence, les IK se lisent de deux façons (voir « À vérifier » une fois le choix fait). Laquelle factures-tu ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-3",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "verification-precise-choix-majoration",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          },
          {
            "tous": [
              {
                "non": {
                  "q": "actes",
                  "contient": "visite-longue"
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          }
        ]
      },
      "raison": "Deux majorations possibles, qui ne se cumulent pas : l’urgence (MU) ou le déplacement (MD, ou MDM en montagne). Laquelle factures-tu ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-25-art-14-1",
        "ameli-ngap-p-28-art-14-2"
      ]
    },
    {
      "id": "verification-precise-choix-majoration-vl-non-due",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "dans": [
              "non",
              "15"
            ]
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "mu",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          },
          {
            "tous": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "non": {
                  "un": [
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "neurodegeneratif"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "vlContexte",
                          "egal": "80-ald"
                        },
                        {
                          "q": "relation",
                          "egal": "mt"
                        },
                        {
                          "q": "age",
                          "dans": [
                            "80",
                            "81-plus"
                          ]
                        }
                      ]
                    },
                    {
                      "tous": [
                        {
                          "q": "lieu",
                          "egal": "domicile"
                        },
                        {
                          "q": "actes",
                          "contient": "visite-longue"
                        },
                        {
                          "q": "rangDomicile",
                          "dans": [
                            "premier",
                            "etablissement",
                            "etablissement-au-dela"
                          ]
                        },
                        {
                          "q": "relation",
                          "egal": "choisit"
                        },
                        {
                          "un": [
                            {
                              "q": "vlContexte",
                              "egal": "premiere-visite-ald"
                            },
                            {
                              "tous": [
                                {
                                  "q": "vlContexte",
                                  "egal": "premiere-visite-80"
                                },
                                {
                                  "q": "age",
                                  "egal": "81-plus"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    },
                    {
                      "q": "rangDomicile",
                      "dans": [
                        "premier",
                        "etablissement",
                        "etablissement-au-dela"
                      ]
                    },
                    {
                      "q": "relation",
                      "egal": "mt"
                    }
                  ]
                }
              }
            ]
          }
        ]
      },
      "raison": "Deux majorations possibles, qui ne se cumulent pas : l’urgence (MU) ou le déplacement (MD, ou MDM en montagne). Laquelle factures-tu ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-3",
        "ameli-ngap-p-25-art-14-1",
        "ameli-ngap-p-28-art-14-2"
      ]
    },
    {
      "id": "verification-precise-choix-nuit",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "dans": [
                  "20-21",
                  "21-24",
                  "6-8"
                ]
              },
              {
                "non": {
                  "tous": [
                    {
                      "q": "jour",
                      "dans": [
                        "ouvre",
                        "samedi-matin"
                      ]
                    },
                    {
                      "q": "heure",
                      "egal": "20-21"
                    }
                  ]
                }
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Deux majorations possibles, qui ne se cumulent pas : l’urgence (la nuit MN ou MM, le dimanche F) ou le déplacement (la nuit MDN ou MDI, le dimanche MDD), avec les IK si elles sont dues. Avec l’urgence, les IK se lisent de deux façons (voir « À vérifier » une fois le choix fait). Laquelle factures-tu ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-3",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "verification-precise-choix-nuit-milieu",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "heure",
                "egal": "0-6"
              },
              {
                "non": {
                  "q": "jour",
                  "egal": "dimanche-ferie"
                }
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Deux majorations possibles, qui ne se cumulent pas : l’urgence (la nuit MN ou MM, le dimanche F) ou le déplacement (la nuit MDN ou MDI, le dimanche MDD), avec les IK si elles sont dues. Avec l’urgence, les IK se lisent de deux façons (voir « À vérifier » une fois le choix fait). Laquelle factures-tu ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-3",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "verification-precise-choix-nuit-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "non"
          },
          {
            "q": "justifiee",
            "egal": true
          },
          {
            "q": "urgence",
            "egal": true
          },
          {
            "q": "appel19h7h",
            "egal": true
          },
          {
            "q": "choixMajoration",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Deux majorations possibles, qui ne se cumulent pas : l’urgence (la nuit MN ou MM, le dimanche F) ou le déplacement (la nuit MDN ou MDI, le dimanche MDD), avec les IK si elles sont dues. Avec l’urgence, les IK se lisent de deux façons (voir « À vérifier » une fois le choix fait). Laquelle factures-tu ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-29-art-14-2-3",
        "jo-convention-2024-06-04-p-80-art-50-2-urgence",
        "ameli-ngap-p-29-art-14-2-1",
        "ameli-ngap-p-24-art-14-urgence",
        "ameli-ngap-p-19-art-13-c-mu-md"
      ]
    },
    {
      "id": "verification-precise-dossier",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "actes",
            "contient": "dossier"
          },
          {
            "q": "dossier",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Précise le dossier : certificat MDPH, APA ou passage de dossier entre médecins traitants ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-67-68-art-15-9-a-mph",
        "jo-decision-uncam-2024-10-29-art-7-viii-c"
      ]
    },
    {
      "id": "verification-precise-examen-enfant",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "actes",
            "contient": "examen-enfant"
          },
          {
            "q": "examenEnfant",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Précise l'examen obligatoire : lequel ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-32-art-14-9-coe",
        "jo-decision-uncam-2024-10-29-art-7-vii-b"
      ]
    },
    {
      "id": "verification-precise-hospitalisation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "actes",
            "contient": "apres-hospit"
          },
          {
            "q": "relation",
            "egal": "mt"
          },
          {
            "un": [
              {
                "q": "hospitMotif",
                "egal": "a-preciser"
              },
              {
                "q": "hospitDelai",
                "egal": "a-preciser"
              }
            ]
          }
        ]
      },
      "raison": "Précise le séjour à l'hôpital et le délai depuis la sortie : la cotation en dépend.",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-decision-uncam-2024-10-29-art-7-viii-a",
        "ameli-ngap-p-52-art-15-5-a",
        "ameli-ngap-p-52-53-art-15-5-b"
      ]
    },
    {
      "id": "verification-precise-rang-domicile",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Précise : premier patient vu lors de ce déplacement, ou patient suivant ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-77-art-16",
        "ameli-ngap-p-23-art-13-1",
        "ameli-ngap-p-29-art-14-2-4",
        "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite"
      ]
    },
    {
      "id": "verification-precise-relation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "q": "relation",
            "egal": "a-preciser"
          },
          {
            "un": [
              {
                "q": "actes",
                "contient": "adressage-4j"
              },
              {
                "q": "actes",
                "contient": "imt"
              },
              {
                "q": "actes",
                "contient": "apres-hospit"
              },
              {
                "q": "actes",
                "contient": "deprescription"
              },
              {
                "q": "age",
                "dans": [
                  "80",
                  "81-plus"
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "visite-longue"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "lieu",
                    "egal": "domicile"
                  },
                  {
                    "q": "actes",
                    "contient": "soins-palliatifs"
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "Précise qui est le médecin traitant du patient : toi, ou le médecin que tu remplaces ; un associé ; un autre médecin ; personne.",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "jo-decision-uncam-2024-10-29-art-7-viii",
        "ameli-ngap-p-83-art-18-2",
        "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6",
        "ameli-ngap-p-48-art-15-2-5",
        "ameli-ngap-p-43-art-15-2-3-a",
        "ameli-ngap-p-43-art-15-2-3-b"
      ]
    },
    {
      "id": "verification-precise-relation-adresse-15",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "a-preciser"
          },
          {
            "non": {
              "un": [
                {
                  "q": "actes",
                  "contient": "adressage-4j"
                },
                {
                  "q": "actes",
                  "contient": "imt"
                },
                {
                  "q": "actes",
                  "contient": "apres-hospit"
                },
                {
                  "q": "actes",
                  "contient": "deprescription"
                },
                {
                  "q": "age",
                  "dans": [
                    "80",
                    "81-plus"
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      "raison": "Précise qui est le médecin traitant du patient : toi, ou le médecin que tu remplaces ; un associé ; un autre médecin ; personne.",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "verification-precise-relation-adresse-15-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "a-preciser"
          },
          {
            "non": {
              "un": [
                {
                  "q": "actes",
                  "contient": "adressage-4j"
                },
                {
                  "q": "actes",
                  "contient": "imt"
                },
                {
                  "q": "actes",
                  "contient": "apres-hospit"
                },
                {
                  "q": "actes",
                  "contient": "deprescription"
                },
                {
                  "q": "age",
                  "dans": [
                    "80",
                    "81-plus"
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      "raison": "Précise qui est le médecin traitant du patient : toi, ou le médecin que tu remplaces ; un associé ; un autre médecin ; personne.",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "verification-precise-relation-adresse-sas",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "a-preciser"
          },
          {
            "non": {
              "un": [
                {
                  "q": "actes",
                  "contient": "adressage-4j"
                },
                {
                  "q": "actes",
                  "contient": "imt"
                },
                {
                  "q": "actes",
                  "contient": "apres-hospit"
                },
                {
                  "q": "actes",
                  "contient": "deprescription"
                },
                {
                  "q": "age",
                  "dans": [
                    "80",
                    "81-plus"
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      "raison": "Précise qui est le médecin traitant du patient : toi, ou le médecin que tu remplaces ; un associé ; un autre médecin ; personne.",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "verification-precise-relation-adresse-sas-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile"
            ]
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "a-preciser"
          },
          {
            "non": {
              "un": [
                {
                  "q": "actes",
                  "contient": "adressage-4j"
                },
                {
                  "q": "actes",
                  "contient": "imt"
                },
                {
                  "q": "actes",
                  "contient": "apres-hospit"
                },
                {
                  "q": "actes",
                  "contient": "deprescription"
                },
                {
                  "q": "age",
                  "dans": [
                    "80",
                    "81-plus"
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      "raison": "Précise qui est le médecin traitant du patient : toi, ou le médecin que tu remplaces ; un associé ; un autre médecin ; personne.",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "verification-precise-relation-adresse-teleconsultation-15",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "15"
          },
          {
            "q": "relation",
            "egal": "a-preciser"
          },
          {
            "non": {
              "un": [
                {
                  "q": "actes",
                  "contient": "adressage-4j"
                },
                {
                  "q": "actes",
                  "contient": "imt"
                },
                {
                  "q": "actes",
                  "contient": "apres-hospit"
                },
                {
                  "q": "actes",
                  "contient": "deprescription"
                },
                {
                  "q": "age",
                  "dans": [
                    "80",
                    "81-plus"
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      "raison": "Précise qui est le médecin traitant du patient : toi, ou le médecin que tu remplaces ; un associé ; un autre médecin ; personne.",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "verification-precise-relation-adresse-teleconsultation-sas",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "a-preciser"
          },
          {
            "non": {
              "un": [
                {
                  "q": "actes",
                  "contient": "adressage-4j"
                },
                {
                  "q": "actes",
                  "contient": "imt"
                },
                {
                  "q": "actes",
                  "contient": "apres-hospit"
                },
                {
                  "q": "actes",
                  "contient": "deprescription"
                },
                {
                  "q": "age",
                  "dans": [
                    "80",
                    "81-plus"
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "visite-longue"
                    }
                  ]
                },
                {
                  "tous": [
                    {
                      "q": "lieu",
                      "egal": "domicile"
                    },
                    {
                      "q": "actes",
                      "contient": "soins-palliatifs"
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      "raison": "Précise qui est le médecin traitant du patient : toi, ou le médecin que tu remplaces ; un associé ; un autre médecin ; personne.",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-9-art-10-4",
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-89-90-art-22-2-mrt"
      ]
    },
    {
      "id": "verification-precise-vl-contexte",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "vlContexte",
            "egal": "a-preciser"
          }
        ]
      },
      "raison": "Précise la raison de la visite longue : maladie neurodégénérative en ALD, 80 ans et plus en ALD, ou première visite ?",
      "priorite": 10,
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-a",
        "ameli-ngap-p-44-art-15-2-3-c",
        "ameli-ngap-p-44-art-15-2-3-d"
      ]
    },
    {
      "id": "verification-rqd-cumul",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "dans": [
              "cabinet",
              "domicile",
              "teleconsultation"
            ]
          },
          {
            "ligne": "RQD"
          }
        ]
      },
      "raison": "RQD avec la consultation, la visite ou la téléconsultation : la NGAP permet de facturer la demande « en complément de l’acte durant lequel le consentement du patient a été recueilli », « par dérogation à l’article 11 B » (article 14.9.6) ; l’article 11 A, celui des consultations, n’est pas nommé. L’outil suit la phrase : à confirmer.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-40-art-14-9-6-derogation",
        "ameli-ngap-p-15-art-11-a"
      ]
    },
    {
      "id": "verification-rqd-limite",
      "type": "verification",
      "si": {
        "ligne": "RQD"
      },
      "raison": "RQD : quatre par an au plus, au tarif opposable, par médecin requérant pour un même patient ; demande rapportée au dossier médical du patient et à son DMP s’il est ouvert.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-39-40-art-14-9-6-limite",
        "ameli-ngap-p-39-art-14-9-6-dossier"
      ]
    },
    {
      "id": "verification-snp",
      "type": "verification",
      "si": {
        "ligne": "SNP"
      },
      "raison": "SNP : vingt par semaine au plus ; patient vu dans les 48 heures qui suivent la demande du régulateur du SAS.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3",
        "ameli-ngap-p-26-art-14-1-3-limite",
        "jo-convention-2024-06-04-p-77-art-49-2-limite"
      ]
    },
    {
      "id": "verification-snp-associe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et l’associé n’est assimilé au médecin traitant que « dans le cadre du parcours de soins », quand celui-ci est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-snp-associe-domicile",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et l’associé n’est assimilé au médecin traitant que « dans le cadre du parcours de soins », quand celui-ci est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-snp-associe-domicile-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et l’associé n’est assimilé au médecin traitant que « dans le cadre du parcours de soins », quand celui-ci est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-snp-associe-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et l’associé n’est assimilé au médecin traitant que « dans le cadre du parcours de soins », quand celui-ci est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-snp-associe-teleconsultation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et l’associé n’est assimilé au médecin traitant que « dans le cadre du parcours de soins », quand celui-ci est indisponible (convention, article 18-3). Le texte se lit des deux façons : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-19-art-18-3"
      ]
    },
    {
      "id": "verification-snp-choisit",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "choisit"
          }
        ]
      },
      "raison": "Le patient te choisit aujourd’hui comme médecin traitant, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et le choix prend effet à la date de signature du formulaire (convention, article 18-2). Le texte ne dit pas si la SNP t’est encore ouverte : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-art-18-2"
      ]
    },
    {
      "id": "verification-snp-choisit-domicile",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "choisit"
          }
        ]
      },
      "raison": "Le patient te choisit aujourd’hui comme médecin traitant, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et le choix prend effet à la date de signature du formulaire (convention, article 18-2). Le texte ne dit pas si la SNP t’est encore ouverte : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-art-18-2"
      ]
    },
    {
      "id": "verification-snp-choisit-domicile-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "rangDomicile",
            "egal": "premier"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "choisit"
          }
        ]
      },
      "raison": "Le patient te choisit aujourd’hui comme médecin traitant, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et le choix prend effet à la date de signature du formulaire (convention, article 18-2). Le texte ne dit pas si la SNP t’est encore ouverte : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-art-18-2"
      ]
    },
    {
      "id": "verification-snp-choisit-soir",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "cabinet"
          },
          {
            "tous": [
              {
                "q": "jour",
                "dans": [
                  "ouvre",
                  "samedi-matin"
                ]
              },
              {
                "q": "heure",
                "egal": "20-21"
              }
            ]
          },
          {
            "q": "garde",
            "egal": false
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "choisit"
          }
        ]
      },
      "raison": "Le patient te choisit aujourd’hui comme médecin traitant, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et le choix prend effet à la date de signature du formulaire (convention, article 18-2). Le texte ne dit pas si la SNP t’est encore ouverte : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-art-18-2"
      ]
    },
    {
      "id": "verification-snp-choisit-teleconsultation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "q": "jour",
            "dans": [
              "ouvre",
              "samedi-matin"
            ]
          },
          {
            "q": "heure",
            "dans": [
              "jour",
              "19-20",
              "20-21"
            ]
          },
          {
            "q": "adresse",
            "egal": "sas"
          },
          {
            "q": "relation",
            "egal": "choisit"
          }
        ]
      },
      "raison": "Le patient te choisit aujourd’hui comme médecin traitant, adressé par le SAS : la SNP exclut « les patients de la patientèle médecin traitant » (NGAP, article 14.1.3), et le choix prend effet à la date de signature du formulaire (convention, article 18-2). Le texte ne dit pas si la SNP t’est encore ouverte : l’outil ne l’ajoute pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-26-art-14-1-3-non-cumul",
        "jo-convention-2024-06-04-p-18-art-18-2"
      ]
    },
    {
      "id": "verification-tcg-seuil-20",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "teleconsultation"
          },
          {
            "non": {
              "q": "relation",
              "egal": "mt"
            }
          },
          {
            "ligne": "TCG"
          }
        ]
      },
      "raison": "Tes téléconsultations restent-elles sous 20 % de ton activité conventionnée de l'année ? Celles de ta patientèle médecin traitant ne comptent pas.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-135-136-art-87-7"
      ]
    },
    {
      "id": "verification-tcg-territorialite",
      "type": "verification",
      "si": {
        "ligne": "TCG"
      },
      "raison": "Es-tu sur le même territoire que le patient ? Sinon, la convention l'exige sauf : patient orienté par le SAS après l'échec d'un rendez-vous en présentiel sur le territoire ; ou, toutes ensemble, patient d'une zone d'intervention prioritaire, sans organisation territoriale de télémédecine, et sans médecin traitant désigné.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-34-art-14-9-3-a-territorialite",
        "jo-convention-2024-06-04-p-135-art-87-6"
      ]
    },
    {
      "id": "verification-te2",
      "type": "verification",
      "si": {
        "ligne": "TE2"
      },
      "raison": "Téléexpertise : quatre par an au plus pour un même patient (par médecin requis) ; réponse dans un délai de 7 jours ; compte-rendu au professionnel qui l’a demandée et au médecin traitant.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-37-art-14-9-4-limite",
        "ameli-ngap-p-37-art-14-9-4-delai",
        "ameli-ngap-p-37-art-14-9-4-compte-rendu"
      ]
    },
    {
      "id": "verification-vl-contexte-relation",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "un": [
              {
                "tous": [
                  {
                    "q": "vlContexte",
                    "dans": [
                      "neurodegeneratif",
                      "80-ald"
                    ]
                  },
                  {
                    "q": "relation",
                    "egal": "choisit"
                  }
                ]
              },
              {
                "tous": [
                  {
                    "q": "vlContexte",
                    "dans": [
                      "premiere-visite-ald",
                      "premiere-visite-80"
                    ]
                  },
                  {
                    "q": "relation",
                    "dans": [
                      "mt",
                      "autre-mt",
                      "sans-mt"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "raison": "Visite longue : la maladie neurodégénérative et les 80 ans et plus en ALD sont des contextes du médecin traitant ; la première visite, celui d’un patient qui n’a pas de médecin traitant ou en change, et te déclare médecin traitant (« il me choisit aujourd’hui »). Vérifie la relation et la raison.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-a",
        "ameli-ngap-p-44-art-15-2-3-c",
        "ameli-ngap-p-44-art-15-2-3-d",
        "ameli-memo-visites-longues-vsp-p-2-d"
      ]
    },
    {
      "id": "verification-vl-incapacite",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "vlContexte",
            "dans": [
              "premiere-visite-ald",
              "premiere-visite-80"
            ]
          },
          {
            "ligne": "VL"
          }
        ]
      },
      "raison": "Le patient est-il dans l’incapacité de se déplacer pour raison médicale ?",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-d",
        "ameli-memo-visites-longues-vsp-p-2-d"
      ]
    },
    {
      "id": "verification-vl-premiere-une-seule",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "vlContexte",
            "dans": [
              "premiere-visite-ald",
              "premiere-visite-80"
            ]
          },
          {
            "ligne": "VL"
          }
        ]
      },
      "raison": "Première VL à ce titre pour ce patient ? Une seule est facturable, et quatre VL par an au plus.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-d-une-seule",
        "ameli-ngap-p-44-art-15-2-3-quatre-vl"
      ]
    },
    {
      "id": "verification-vl-premiere-visite-80-ans",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "vlContexte",
            "egal": "premiere-visite-80"
          },
          {
            "q": "relation",
            "egal": "choisit"
          },
          {
            "q": "age",
            "egal": "80"
          }
        ]
      },
      "raison": "À 80 ans sans ALD, la VL de première visite tient à la condition « âgé de plus de 80 ans » (NGAP, article 15.2.3 d) : dès 80 ans ou à partir de 81 ans, le texte se lit des deux façons. L’outil ne l’ajoute donc pas. En ALD, elle est due à tout âge.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-d",
        "ameli-memo-visites-longues-vsp-p-2-d"
      ]
    },
    {
      "id": "verification-vl-trimestre",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "visite-longue"
          },
          {
            "q": "vlContexte",
            "dans": [
              "neurodegeneratif",
              "80-ald"
            ]
          },
          {
            "ligne": "VL"
          }
        ]
      },
      "raison": "Pas déjà de VL ce trimestre pour ce patient ? Quatre VL par an au plus.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-44-art-15-2-3-a-c-trimestre",
        "ameli-ngap-p-44-art-15-2-3-quatre-vl",
        "ameli-memo-visites-longues-vsp-p-1-a"
      ]
    },
    {
      "id": "verification-vl-vsp-associe",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "un": [
              {
                "q": "actes",
                "contient": "visite-longue"
              },
              {
                "q": "actes",
                "contient": "soins-palliatifs"
              }
            ]
          },
          {
            "q": "relation",
            "egal": "associe"
          }
        ]
      },
      "raison": "Patient d’un associé : la VL et la VSP sont réservées au médecin traitant, et l’associé n’y est assimilé que « dans le cadre du parcours de soins », quand le médecin traitant est indisponible. Cela vaut-il pour ces codes ? Le texte se lit des deux façons.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "jo-convention-2024-06-04-p-18-19-art-18-3",
        "ameli-ngap-p-43-art-15-2-3-a",
        "ameli-ngap-p-43-art-15-2-3-b",
        "ameli-ngap-p-44-art-15-2-3-c"
      ]
    },
    {
      "id": "verification-vsp-choisit",
      "type": "verification",
      "si": {
        "tous": [
          {
            "q": "lieu",
            "egal": "domicile"
          },
          {
            "q": "actes",
            "contient": "soins-palliatifs"
          },
          {
            "q": "relation",
            "egal": "choisit"
          }
        ]
      },
      "raison": "Le patient te choisit aujourd’hui comme médecin traitant : la VSP est celle du médecin traitant, et le choix vaut à la date de signature du formulaire. Le texte ne dit pas si la VSP t’est ouverte dès cette visite.",
      "depuis": "2026-01-01",
      "statut": "en-vigueur",
      "sources": [
        "ameli-ngap-p-43-art-15-2-3-b",
        "jo-convention-2024-06-04-p-18-art-18-2"
      ]
    }
  ],
  "releves": {
    "ameli-ccam-complete-l-18827": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 18827, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "JKGD004 | Ablation d'un dispositif intra-utérin, par voie vaginale | 1 | 0 | |",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-2": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 2 (intitulés), colonnes E | G | H | I | J | K",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27464": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27464, colonne Texte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "En cas de parage et/ou de suture de plaies multiples, additionner les longueurs des plaies traitées, par localisation et par type de plaies.",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27467": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27467, colonnes Code | Texte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "16.03.03.01 | Parage et/ou suture de plaie superficielle de la peau et du tissu cellulaire souscutané",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27469": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27469, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QZJA002 | Parage et/ou suture de plaie superficielle de la peau de moins de 3 cm de grand axe, en dehors de la face | 1 | 0 | 26,60 | 24,21",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27471": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27471, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QZJA017 | Parage et/ou suture de plaie superficielle de la peau de 3 cm à 10 cm de grand axe, en dehors de la face | 1 | 0 | 53,95 | 40,07",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27473": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27473, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QZJA015 | Parage et/ou suture de plaie superficielle de la peau de plus de 10 cm de grand axe, en dehors de la face | 1 | 0 | 64,29 | 46,07",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27475": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27475, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QAJA013 | Parage et/ou suture de plaie superficielle de la peau de la face de moins de 3 cm de grand axe | 1 | 0 | 31,35 | 31,35",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27482": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27482, colonnes Code | Texte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "16.03.03.02 | Parage et/ou suture de plaie profonde de la peau et des tissus mous",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27483": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27483, colonne Texte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "Avec ou sans : suture de muscle et de fascia",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27484": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27484, colonne Texte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "À l'exclusion de : - réparation de plaie de la peau et des tissus mous avec lésion tendineuse, vasculaire, nerveuse ou viscérale ; coder la réparation de la lésion principale. - parage et/ou suture de plaie pulpo-unguéale (cf 16.04.02)",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27486": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27486, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QZJA016 | Parage et/ou suture de plaie profonde de la peau et des tissus mous de moins de 3 cm de grand axe, en dehors de la face et de la main | 1 | 0 | 50,99 | 47,13",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27493": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27493, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QAJA004 | Parage et/ou suture de plaie profonde de la peau et des tissus mous de la face de moins de 3 cm de grand axe | 1 | 0 | 62,70 | 62,70",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27501": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27501, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QAJA009 | Parage initial d'un délabrement des tissus mous de la face | 1 | 0 | 223,18 | 155,78",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-27506": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 27506, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QCJA001 | Parage et/ou suture de plaie profonde de la peau et des tissus mous de la main | 1 | 0 | 62,70 | 62,70",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-28168": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 28168, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QZLA004 | Pose d'implant pharmacologique souscutané | 1 | 0 | 18,77 | 14,92",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-28169": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 28169, colonne Texte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "Pose d'implant contraceptif souscutané",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-28170": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 28170, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "QZGA002 | Ablation ou changement d'implant pharmacologique souscutané | 1 | 0 | 41,80 | 41,80",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-28171": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 28171, colonne E (sans intitulé sur cette ligne : la liste entre crochets sous l'acte de la ligne 28170) | colonne Texte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "[F, P, S, U] | Ablation d'implant contraceptif souscutané",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-30767": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 30767, colonne Texte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "Dans le cadre d’une affection ou la suspicion d'une affection mettant en danger la vie du patient ou l'intégrité de son organisme et entraînant la mobilisation rapide des ressources humaines et matérielles : - Réalisation d'un acte non prévu 8 heures auparavant et réalisé soit, entre 20 heures et 8 heures soit, le dimanche ou un jour férié. - Réalisation d’un acte de 8 heures à 20 heures dans un délai maximum de 6 heures après l’admission du patient dans un établissement mentionné au d de l’article L. 162-22-6 du code de la sécurité sociale.",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-complete-l-30783": {
      "document": "ameli-ccam-complete",
      "titreDocument": "CNAM - CCAM version 85 applicable 15/12/2026 (« CCAM à imprimer », fichier Excel, feuille « CCAM »)",
      "localisation": "feuille CCAM, ligne 30783, colonnes Code | Texte | Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam",
      "extrait": "M | Majoration pour soins d'urgence faits au cabinet du médecin généraliste, du pédiatre ou de la sage-femme, après examen en urgence d'un patient Facturation : par exception, le modificateur s’applique pour la suture de plaie réalisée en urgence par un médecin généraliste ou un pédiatre, au domicile du patient | | | 26,88 | 26,88",
      "version": "version 85 applicable 15/12/2026"
    },
    "ameli-ccam-livres-1-3-p-114-art-iii-4-vi-art-11-a": {
      "document": "ameli-ccam-livres-1-3",
      "titreDocument": "Liste des actes et des prestations (CCAM), livre I (dispositions générales) et livre III (dispositions diverses), version en vigueur du 16/11/2026",
      "localisation": "Livre III, article III-4, VI (l’arrêté du 27 mars 1972 modifié pour les sages-femmes), A (première partie, dispositions générales), article 11, paragraphe A, p. 114 ; dates en marge du passage : 02/10/12, 18/04/14, 17/06/15",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam#page=114",
      "extrait": "Le paragraphe A - Actes effectués dans la même séance qu’une consultation est remplacé par : Les honoraires de la consultation et de la visite ne se cumulent pas avec ceux d'autres actes exécutés au cours de la même séance, sauf exception prévue ci-dessous. Par extension, les majorations prévues à la NGAP ne peuvent pas être appliquées à des actes techniques figurant à la CCAM et les modificateurs prévus au chapitre 19.03 de la CCAM ne peuvent pas être appliqués aux actes relevant de la NGAP. Seul l'acte dont les honoraires sont les plus élevés est noté sur la feuille de maladie.",
      "version": "2026-11-16"
    },
    "ameli-ccam-livres-1-3-p-173-art-iii-4-x-art-11-a": {
      "document": "ameli-ccam-livres-1-3",
      "titreDocument": "Liste des actes et des prestations (CCAM), livre I (dispositions générales) et livre III (dispositions diverses), version en vigueur du 16/11/2026",
      "localisation": "Livre III, article III-4, X (l’arrêté du 27 mars 1972 modifié pour toutes les professions ; en-tête p. 168), article 11, titre et A jusqu’à « … noté sur la feuille de maladie. », p. 173 ; aucune date en marge du passage (la seule date de la page, 06/09/23, est en marge du « Cas particulier des sages-femmes »)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam#page=173",
      "extrait": "Article 11 -Actes multiples au cours de la même séance A. Actes effectués dans la même séance qu'une consultation Les honoraires de la consultation et de la visite ne se cumulent pas avec ceux d'autres actes exécutés au cours de la même séance, sauf exception prévue ci-dessous. Par extension, les majorations prévues à la NGAP ne peuvent pas être appliquées à des actes techniques figurant à la CCAM et les modificateurs prévus au chapitre 19.03 de la CCAM ne peuvent pas être appliqués aux actes relevant de la NGAP. Seul l'acte dont les honoraires sont les plus élevés est noté sur la feuille de maladie.",
      "version": "2026-11-16"
    },
    "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c": {
      "document": "ameli-ccam-livres-1-3",
      "titreDocument": "Liste des actes et des prestations (CCAM), livre I (dispositions générales) et livre III (dispositions diverses), version en vigueur du 16/11/2026",
      "localisation": "Livre III, article III-4, X (l’arrêté du 27 mars 1972 modifié pour toutes les professions), article 13, C, titre et premier alinéa, p. 175 ; dates en marge du titre « C) Indemnité kilométrique (IK) » : 10/09/15, 28/06/24",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam#page=175",
      "extrait": "C) Indemnité kilométrique (IK) Lorsque la résidence du malade et le domicile professionnel du professionnel de santé ne sont pas situés dans la même agglomération, et lorsque la distance qui les sépare est supérieure à 2 km en plaine ou 1 km en montagne, les frais de déplacement sont remboursés sur la base d'une indemnité horokilométrique dont la valeur unitaire est déterminée dans les mêmes conditions que celles des lettres clés prévues à l'article 2. Elle est facturée en plaine avec le code IK et en montagne avec le code IKM. Pour l'indemnité kilométrique « à pied ou à ski » le code à facturer est IKS.",
      "version": "2026-11-16"
    },
    "ameli-ccam-livres-1-3-p-175-art-iii-4-x-art-13-c-mu-md": {
      "document": "ameli-ccam-livres-1-3",
      "titreDocument": "Liste des actes et des prestations (CCAM), livre I (dispositions générales) et livre III (dispositions diverses), version en vigueur du 16/11/2026",
      "localisation": "Livre III, article III-4, X (l’arrêté du 27 mars 1972 modifié pour toutes les professions), article 13, C, deuxième alinéa, p. 175 ; aucune date en marge du passage",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam#page=175",
      "extrait": "Pour les visites réalisées par les médecins généralistes, l'indemnité horokilométrique mentionnée ci-dessus est remboursée à la condition que la visite ouvre droit à la majoration d'urgence (MU) prévue à l'article 14-1 ou à la majoration de déplacement prévue à l'article 14-2.",
      "version": "2026-11-16"
    },
    "ameli-ccam-livres-1-3-p-176-art-iii-4-x-art-13-c-1": {
      "document": "ameli-ccam-livres-1-3",
      "titreDocument": "Liste des actes et des prestations (CCAM), livre I (dispositions générales) et livre III (dispositions diverses), version en vigueur du 16/11/2026",
      "localisation": "Livre III, article III-4, X (l’arrêté du 27 mars 1972 modifié pour toutes les professions), article 13, C, 1°, premier alinéa, p. 176 ; aucune date en marge du passage",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam#page=176",
      "extrait": "1° L'indemnité due au professionnel de santé est calculée pour chaque déplacement à partir de son domicile professionnel et en fonction de la distance parcourue sous déduction d'un nombre de kilomètres fixé à 2 sur le trajet tant aller que retour. Cet abattement est réduit à 1 km en montagne et en haute montagne dont les zones sont définies par la Loi n°85-30 du 9 janvier 1985 relative au développement et à la protection de la montagne.",
      "version": "2026-11-16"
    },
    "ameli-ccam-livres-1-3-p-18-art-iii-2-modificateur-r": {
      "document": "ameli-ccam-livres-1-3",
      "titreDocument": "Liste des actes et des prestations (CCAM), livre I (dispositions générales) et livre III (dispositions diverses), version en vigueur du 16/11/2026",
      "localisation": "Livre III, article III-2 (modificateurs), modificateur R, p. 18",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam#page=18",
      "extrait": "Réalisation d'un acte de chirurgie plastique des téguments de la face, du cou, de la main et des doigts, ou d'un acte sur des plaies ou brûlures de la face ou des mains ; ce modificateur s'applique également à l'acte d'anesthésie réanimation correspondant : le code est R.",
      "version": "2026-11-16"
    },
    "ameli-ccam-livres-1-3-p-20-art-iii-3-a-5": {
      "document": "ameli-ccam-livres-1-3",
      "titreDocument": "Liste des actes et des prestations (CCAM), livre I (dispositions générales) et livre III (dispositions diverses), version en vigueur du 16/11/2026",
      "localisation": "Livre III, article III-3, A, point 5, p. 20",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/codage-actes-medicaux-ccam#page=20",
      "extrait": "5. le cumul à 100% des honoraires de l’acte de prélèvement cervicovaginal (JKHD001) avec ceux de la consultation dans le cadre du dépistage du cancer du col utérin selon les recommandations de la HAS en vigueur.",
      "version": "2026-11-16"
    },
    "ameli-memo-facturation-mg-p-1-cob": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 1, tableau « Médecin généraliste ou spécialiste en médecine générale », ligne « Examen de suivi médical de l'enfant et de l'adolescent », 6 à 18 ans, colonnes (sans intitulé) | (sans intitulé) | Médecin S1 ou S2 OPTAM ou S2 sans OPTAM si respect des tarifs opposables | Médecin S2 sans OPTAM (si non application des tarifs opposables)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "Examen de suivi médical de l'enfant et de l'adolescent | 6 à 18 ans | COB (30€) | COA (23€)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-1-cod": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 1, tableau « Médecin généraliste ou spécialiste en médecine générale », ligne « Examen de suivi médical de l'enfant et de l'adolescent », de 0 à 6 ans, colonnes (sans intitulé) | (sans intitulé) | Médecin S1 ou S2 OPTAM ou S2 sans OPTAM si respect des tarifs opposables | Médecin S2 sans OPTAM (si non application des tarifs opposables)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "Examen de suivi médical de l'enfant et de l'adolescent | De 0 à 6 ans | COD (35€) | COV (28€)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-1-g": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 1, tableau « Médecin généraliste ou spécialiste en médecine générale », ligne « Consultation du médecin traitant », 6 ans et plus, colonnes (sans intitulé) | (sans intitulé) | Médecin S1 ou S2 OPTAM ou S2 sans OPTAM si respect des tarifs opposables | Médecin S2 sans OPTAM (si non application des tarifs opposables)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "Consultation du médecin traitant | 6 ans et plus | G (30 €) | C (23€)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-1-meg": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 1, tableau « Médecin généraliste ou spécialiste en médecine générale », ligne « Consultation du médecin traitant », de 0 à 6 ans, colonnes (sans intitulé) | (sans intitulé) | Médecin S1 ou S2 OPTAM ou S2 sans OPTAM si respect des tarifs opposables | Médecin S2 sans OPTAM (si non application des tarifs opposables)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "Consultation du médecin traitant | De 0 à 6 ans | G (30 €) + MEG (5 €) = 35 € | C (23€) + MEG (5€) = 28€",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-2-ccp": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 2, tableau, ligne CCP, colonnes Code facturation | (sans intitulé) | Tarif",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=2",
      "extrait": "CCP Première Consultation de santé sexuelle, de Contraception et de Prévention des maladies sexuellement transmissibles | Quel patient ? Jeunes de moins de 26 ans Comment ? Permet d’aborder des sujets relatifs à la santé sexuelle et reproductive dans une approche globale. Lors de cette consultation le médecin ou la sage-femme donne en particulier des informations sur les méthodes contraceptives et sur les infections sexuellement transmissibles. Il conseille, prescrit et explique l’emploi de la méthode choisie et ses éventuelles interactions médicamenteuses. Quand ? Une consultation au plus par patient, droit à l’anonymat (utilisant le cas échéant le NIR anonyme 2 55 55 55 CCC 042/XX pour la mineure et 1 55 55 55 CCC 042/XX pour le mineur). | 47,50 € Facturée à tarif opposable (code CCX pour FSP)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-2-coe": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 2, tableau, ligne COE, colonnes Code facturation | (sans intitulé) | Tarif",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=2",
      "extrait": "COE Consultation Obligatoire Enfant | Quel patient ? Elle valorise les 3 consultations obligatoires du nourrisson donnant lieu à certificat* Quand ? Possibilité de facturer dans les 8 jours qui suivent la naissance, au cours du 9e mois ou du 10e mois et au cours du 24e mois ou du 25e mois de l’enfant * Pour les autres examens obligatoires de l’enfant les codes à utiliser : COD pour les moins de 6 ans et COB pour les 6 ans et plus | 60€ Facturée à tarif opposable (code CCX pour FSP)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-3-imt": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 3, tableau, ligne IMT, colonnes Code facturation | (sans intitulé) | Tarif",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=3",
      "extrait": "IMT Consultation initiale d'inscription d'un médecin traitant pour un patient relevant d'une ALD exonérante | Quel patient ? Patient relevant d'une affection longue durée ouvrant droit à une exonération du ticket modérateur. Quand ? Une seule fois par patient | 60 € facturé à titre opposable",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-4-mph-apa": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 4, tableau, ligne MPH « Remplissage du dossier pour l’obtention de l’allocation personnalisée d’autonomie (APA) », colonnes Code facturation | (sans intitulé) | Tarif",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=4",
      "extrait": "MPH Consultation très complexe dans le cadre de l’amélioration de la prise en charge des personnes avec handicap ou en perte d'autonomie Remplissage du dossier pour l’obtention de l’allocation personnalisée d’autonomie (APA) | Quel patient ? Patient dont vous n’êtes pas le médecin traitant ou qui a moins de 80 ans Comment ? remplissage du dossier pour l’obtention de l’allocation personnalisée d’autonomie (APA). Quand ? La MPH est facturable une seule fois par patient au titre du remplissage du dossier pour l’obtention de l’APA. Pour un même patient une seule cotation MPH ou GL3 (article 15-2) peut être facturée. | 60 € Facturée à tarif opposable (code CCE pour FSP)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-4-mph-mdph": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 4, tableau, ligne MPH « Remplissage complet du premier certificat médical de la MDPH », colonnes Code facturation | (sans intitulé) | Tarif",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=4",
      "extrait": "MPH Consultation très complexe dans le cadre de l’amélioration de la prise en charge des personnes avec handicap ou en perte d'autonomie Remplissage complet du premier certificat médical de la MDPH | Quel patient ? Patient demandant le remplissage du certificat médical pour son premier dépôt de dossier MDPH Comment ? Un certificat est considéré comme complet lorsqu’il contient les informations sur le retentissement de la pathologie concernée dans la vie quotidienne, familiale, sociale et professionnelle ou scolaire. +/- Les différents comptes rendus médicaux, paramédicaux ainsi que des informations complémentaires au certificat avec l’accord du patient + En cas de déficiences sensorielles les volets CERFA ORL ou ophtalmologique doivent être joints Quand ? Facturable une seule fois par patient au titre du remplissage du certificat médical complet au premier dépôt de dossier MDPH du patient. Non facturable pour le remplissage du certificat médical simplifié ou pour les volets CERFA ORL ou ophtalmologique. | 60 € Facturée à tarif opposable (code CCE pour FSP)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-5-mis": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 5, tableau, ligne MIS, colonnes Code facturation | Tarif (sans intitulé : description) | Tarif (montant) | (sans intitulé : âges) | Exemple (l’intitulé « Tarif » couvre les trois colonnes du milieu ; la note « *non facturable pour les S2 non OPTAM » est sous le tableau)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=5",
      "extrait": "MIS* Majoration pour information Initiale et mise en place Stratégie thérapeutique | Quel patient ? Après consultation d’annonce pour une pathologie grave : cancer, pathologie neurologique avec potentiel évolutif et/ou à caractère chronique, pathologie neurodégénérative, ou d’un trouble du neuro-développement Comment ? Information et organisation de la prise en charge / orientations thérapeutiques inscrites dans le dossier médical Quand ? Possibilité de facturer une seule fois par patient | 30 € | 0 à moins de 6 ans 6 ans et plus | G + MEG + MIS = 65 € G + MIS = 60 € (code MTX pour FSP)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-5-note": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 5, note sous le tableau",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=5",
      "extrait": "*non facturable pour les S2 non OPTAM",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-5-piv": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 5, tableau, ligne PIV, colonnes Code facturation | Tarif (sans intitulé : description) | Tarif (montant) | (sans intitulé : âges) | Exemple (l’intitulé « Tarif » couvre les trois colonnes du milieu ; la note « *non facturable pour les S2 non OPTAM » est sous le tableau)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=5",
      "extrait": "PIV* Prise en charge Infection VIH | Quel patient ? Après consultation d’annonce d’un patient ayant une infection VIH Comment ? Information et organisation de la prise en charge / orientations thérapeutiques inscrites dans le dossier médical Quand ? Possibilité de facturer une seule fois par patient lors de l’initiation de la prise en charge | 30€ | 0 à moins de 6 ans 6 ans et plus | G + MEG + PIV = 65 € G + PIV = 60 € (code MTX pour FSP)",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-6-gl1": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 6, tableau, ligne GL1, colonnes Code facturation | (sans intitulé) | Tarif (note du tableau : « *Uniquement facturable par le médecin traitant »)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=6",
      "extrait": "GL1* Consultation longue de sortie d’hospitalisation | Quel patient ? Patient de 80 ans ou plus sortant d’hospitalisation Comment ? Toute action permettant d’éviter une réhospitalisation : Evaluation de l’état médical du patient et son autonomie dans son contexte familial et social, …)/ Réévaluation de l’efficacité et la tolérance du traitement./Veille à l’adéquation entre les besoins du patient et les moyens mis en place. Quand ? Dans les 45 jours après la sortie d’une hospitalisation une fois par an et par patient. Pour une même hospitalisation une seule des cotations suivantes peut être facturée au patient selon le contexte : GL1, majoration MIC (article 15. 5 a) ou majoration MSH (article 15. 5 b). | 60 € Facturée à tarif opposable",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-6-gl2": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 6, tableau, ligne GL2, colonnes Code facturation | (sans intitulé) | Tarif (note du tableau : « *Uniquement facturable par le médecin traitant »)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=6",
      "extrait": "GL2* Consultation longue de déprescription de patients hyperpolymédiqués | Quel patient ? Patient de 80 ans ou plus ayant au moins 10 lignes de traitements médicamenteux. Comment ? Cette consultation s’appuie sur un bilan de médication réalisé en pharmacie sur prescription du médecin traitant. Quand ? Une fois par an et par patient. Un bilan médication réalisé par le pharmacien en amont ( en accès direct ou quel que soit le prescripteur) est requis pour facturer la GL2. | 60 € Facturée à tarif opposable",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-6-gl3": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 6, tableau, ligne GL3, colonnes Code facturation | (sans intitulé) | Tarif (note du tableau : « *Uniquement facturable par le médecin traitant »)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=6",
      "extrait": "GL3* Consultation longue d’orientation vers un parcours médico-social | Quel patient ? Patient de 80 ans ou plus Comment ? Remplissage du dossier pour l’obtention de l’allocation personnalisée d’autonomie (APA) Quand ? La GL3 est facturable une seule fois par patient au titre du remplissage du dossier pour l’obtention de l’APA. Pour un même patient une seule cotation : MPH ou GL3 (article 15.2) peut être facturée au titre du remplissage de l’APA. | 60 € Facturée à tarif opposable",
      "version": "2026-01-01"
    },
    "ameli-memo-facturation-mg-p-7-vl-vsp": {
      "document": "ameli-memo-facturation-mg",
      "titreDocument": "Convention médicale 2024, mémo facturation du médecin généraliste ou spécialiste en médecine générale, métropole (« Facturation au 01 janvier 2026 »)",
      "localisation": "Page 7, tableau, ligne « VL VSP », colonnes (sans intitulé) | MÉTROPOLE | GUADELOUPE MARTINIQUE GUYANE RÉUNION (une seule cellule) | MAYOTTE",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=7",
      "extrait": "VL VSP | 60 € | 72 € | 72€",
      "version": "2026-01-01"
    },
    "ameli-memo-secteur-2-p-1-lettre-cle-c": {
      "document": "ameli-memo-secteur-2",
      "titreDocument": "Convention médicale 2024, facturation activité libérale secteur 2 non OPTAM, exemples de facturation les plus courants aux tarifs en métropole (« Facturation : au 01 janvier 2026 »)",
      "localisation": "Page 1, texte sous le titre",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "Pour les médecins en secteur 2 non OPTAM facturant des dépassements, la lettre-clé C est utilisée depuis le 22 décembre 2024 par toutes les spécialités pour la facturation des consultations hormis les psychiatres et les neurologues qui doivent utiliser la lettre-clé CP.",
      "version": "2026-01-01"
    },
    "ameli-memo-telemedecine-p-1-consultations-complexes": {
      "document": "ameli-memo-telemedecine",
      "titreDocument": "Télémédecine, facturation en métropole (« Facturation : actualisation au 01 janvier 2026 »)",
      "localisation": "Page 1, texte sous le titre, deuxième phrase",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "Les consultations complexes, très complexes et l’avis ponctuel de consultant, par leur nature, ne rentrent pas dans le champ de la téléconsultation.",
      "version": "2026-01-01"
    },
    "ameli-memo-telemedecine-p-1-meg": {
      "document": "ameli-memo-telemedecine",
      "titreDocument": "Télémédecine, facturation en métropole (« Facturation : actualisation au 01 janvier 2026 »)",
      "localisation": "Page 1, tableau « Médecin généraliste ou spécialiste en médecine générale », ligne « Téléconsultation du médecin traitant », de 0 à 6 ans, colonnes (sans intitulé) | (sans intitulé) | Médecin S1 ou S2 OPTAM ou S2 sans OPTAM si respect des tarifs opposables | Médecin S2 sans OPTAM (si non application des tarifs opposables)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "Téléconsultation du médecin traitant | De 0 à 6 ans | TCG (25 €) + MEG (5 €) = 30 € | TC (23 €) + MEG (5 €) = 28 €",
      "version": "2026-01-01"
    },
    "ameli-memo-telemedecine-p-1-tcg": {
      "document": "ameli-memo-telemedecine",
      "titreDocument": "Télémédecine, facturation en métropole (« Facturation : actualisation au 01 janvier 2026 »)",
      "localisation": "Page 1, tableau « Médecin généraliste ou spécialiste en médecine générale », ligne « Téléconsultation du médecin traitant », 6 ans et plus, colonnes (sans intitulé) | (sans intitulé) | Médecin S1 ou S2 OPTAM ou S2 sans OPTAM si respect des tarifs opposables | Médecin S2 sans OPTAM (si non application des tarifs opposables)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "Téléconsultation du médecin traitant | 6 ans et plus | TCG = 25 € | TC = 23 €",
      "version": "2026-01-01"
    },
    "ameli-memo-telemedecine-p-1-urgence": {
      "document": "ameli-memo-telemedecine",
      "titreDocument": "Télémédecine, facturation en métropole (« Facturation : actualisation au 01 janvier 2026 »)",
      "localisation": "Page 1, texte sous le titre, quatrième phrase",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "La convention prévoit également l’interdiction de cumul des majorations d’urgence de l’article 14 (F, MM, MN) avec les codes de téléconsultations.",
      "version": "2026-01-01"
    },
    "ameli-memo-visites-longues-vsp-p-1-a": {
      "document": "ameli-memo-visites-longues-vsp",
      "titreDocument": "Convention médicale 2024, mémo facturation des consultations très complexes au domicile du patient (VL) et des visites de soins palliatifs (VSP) (« Facturation : 22 décembre 2024 »)",
      "localisation": "Page 1, tableau « MÉDECIN TRAITANT TOUS SECTEURS D’EXERCICE », colonnes CONSULTATION TRÈS COMPLEXE RÉALISÉE AU DOMICILE DU PATIENT | DESCRIPTIF | FACTURATION (la note * est en bas de la page 2), ligne a)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "a) Consultation réalisée au domicile du patient atteint de maladie neurodégénérative par le médecin traitant | Quel patient ? Patients en ALD pour une pathologie neurodégénérative identifiée Comment ? Si possible en présence des aidants habituels : réalisation d’une évaluation de l’état du patient : autonomie, capacités restantes, évolution des déficiences / évaluation de la situation familiale et sociale / formalisation de la coordination nécessaire avec les autres professionnels de santé et les structures accompagnantes / information du patient et des aidants sur les structures d’accueil / inscription des conclusions de cette visite dans le dossier médical du patient Quand ? Une fois par trimestre de chaque année civile par patient (dans la limite de 4 VL max par an quel que soit le contexte de facturation) | VL* = 60 €",
      "version": "2024-12-22"
    },
    "ameli-memo-visites-longues-vsp-p-1-b": {
      "document": "ameli-memo-visites-longues-vsp",
      "titreDocument": "Convention médicale 2024, mémo facturation des consultations très complexes au domicile du patient (VL) et des visites de soins palliatifs (VSP) (« Facturation : 22 décembre 2024 »)",
      "localisation": "Page 1, tableau « MÉDECIN TRAITANT TOUS SECTEURS D’EXERCICE », colonnes CONSULTATION TRÈS COMPLEXE RÉALISÉE AU DOMICILE DU PATIENT | DESCRIPTIF | FACTURATION (la note * est en bas de la page 2), ligne b)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=1",
      "extrait": "b) Consultation réalisée au domicile du patient pour soins palliatifs par le médecin traitant | Quel patient ? Patient en soins palliatifs au sens de l’article L.1110.10 du code de la santé publique Comment ? Réalisation de l’évaluation médicale du patient dans le but d’atteindre les objectifs des soins palliatifs au sens de l’article L.1110.10 du code de la santé publique / organisation et coordination de la prise en charge des soins en lien avec l’équipe pluridisciplinaire de soins palliatifs / inscription des conclusions de cette visite dans le dossier médical du patient | VSP* = 60 €",
      "version": "2024-12-22"
    },
    "ameli-memo-visites-longues-vsp-p-2-c": {
      "document": "ameli-memo-visites-longues-vsp",
      "titreDocument": "Convention médicale 2024, mémo facturation des consultations très complexes au domicile du patient (VL) et des visites de soins palliatifs (VSP) (« Facturation : 22 décembre 2024 »)",
      "localisation": "Page 2, tableau « MÉDECIN TRAITANT TOUS SECTEURS D’EXERCICE », colonnes CONSULTATION TRÈS COMPLEXE RÉALISÉE AU DOMICILE DU PATIENT | DESCRIPTIF | FACTURATION (la note * est en bas de la page 2), ligne c)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=2",
      "extrait": "c) Consultation réalisée au domicile du patient de 80 ans et plus en ALD par le médecin traitant | Quel patient ? Patient de 80 ans et plus bénéficiaire d’une exonération du ticket modérateur au titre de l’ALD Comment ? Interrogatoire du malade, examen clinique et s’il y a lieu, une prescription thérapeutique Quand ? Une fois par trimestre de chaque année civile par patient (dans la limite de 4 VL max par an quel que soit le contexte de facturation) | VL* = 60 €",
      "version": "2024-12-22"
    },
    "ameli-memo-visites-longues-vsp-p-2-d": {
      "document": "ameli-memo-visites-longues-vsp",
      "titreDocument": "Convention médicale 2024, mémo facturation des consultations très complexes au domicile du patient (VL) et des visites de soins palliatifs (VSP) (« Facturation : 22 décembre 2024 »)",
      "localisation": "Page 2, tableau « MÉDECIN TRAITANT TOUS SECTEURS D’EXERCICE », colonnes CONSULTATION TRÈS COMPLEXE RÉALISÉE AU DOMICILE DU PATIENT | DESCRIPTIF | FACTURATION (la note * est en bas de la page 2), ligne d)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=2",
      "extrait": "d) Première consultation du médecin réalisée au domicile d’un patient n’ayant pas ou devant changer de médecin traitant et souhaitant déclarer celui-ci comme médecin traitant | Quel patient ? En incapacité de se déplacer pour raison médicale et : - soit bénéficiaire d’une exonération du ticket modérateur au titre de l’ALD - soit âgé de plus de 80 ans Comment ? Recueil de toutes les informations permettant de retracer l’histoire médicale et les antécédents du patient / réalisation de l’évaluation médicale du patient / organisation de la prise en charge coordonnée des soins / Inscription des conclusions de cette visite dans le dossier médical du patient / recueil du choix de déclaration de médecin traitant du patient Quand ? Lorsque le médecin se déplace pour la première fois au domicile d’un patient qui va entrer dans sa patientèle médecin traitant (patient n’ayant pas ou devant changer de médecin traitant) | VL* = 60 €",
      "version": "2024-12-22"
    },
    "ameli-memo-visites-longues-vsp-p-2-note": {
      "document": "ameli-memo-visites-longues-vsp",
      "titreDocument": "Convention médicale 2024, mémo facturation des consultations très complexes au domicile du patient (VL) et des visites de soins palliatifs (VSP) (« Facturation : 22 décembre 2024 »)",
      "localisation": "Page 2, note * du tableau",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=2",
      "extrait": "* Pour le médecin généraliste traitant, la MD à 10 € est facturable dès lors que la situation de la personne ne permet pas d’envisager une consultation au cabinet. Dans tous les cas le médecin communique le motif de la visite mentionnée ci-dessus au service médical, à sa demande.",
      "version": "2024-12-22"
    },
    "ameli-ngap-p-15-art-11-a": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 11, A (actes effectués dans la même séance qu’une consultation), premier et deuxième alinéas, p. 15",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=15",
      "extrait": "Les honoraires de la consultation et de la visite ne se cumulent pas avec ceux d'autres actes exécutés au cours de la même séance, sauf exception prévue ci-dessous. Par extension, les majorations prévues à la NGAP ne peuvent pas être appliquées à des actes techniques figurant à la CCAM et les modificateurs prévus au chapitre 19.03 de la CCAM ne peuvent pas être appliqués aux actes relevant de la NGAP. Seul l'acte dont les honoraires sont les plus élevés est noté sur la feuille de maladie.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-18-art-13-a-visite": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 13, A (indemnité forfaitaire de déplacement), alinéa « Toutefois… » et sa liste, p. 18",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=18",
      "extrait": "A) Indemnité forfaitaire de déplacement (IFD) Lorsque la résidence du malade et le domicile professionnel du médecin généraliste ou spécialiste qualifié, du chirurgien-dentiste omnipraticien ou spécialiste qualifié, de la sage-femme ou de l'auxiliaire médical sont situés dans la même agglomération, ou lorsque la distance qui les sépare est inférieure à deux kilomètres en plaine ou à un kilomètre en montagne, l'indemnité de déplacement est forfaitaire. La valeur de cette indemnité forfaitaire de déplacement est fixée dans les mêmes conditions que celles des lettres clés prévues à l'article 2. Toutefois, cette indemnité forfaitaire de déplacement ne s'applique pas : - à la visite au domicile du malade effectuée par le médecin généraliste et désignée par la lettre clé V ; si au sein du même domicile, l’infirmier intervient au cours du même passage sur un ou plusieurs patients ayant des soins relevant d’une prise en charge définie dans l’article 23.3 des dispositions générales.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-19-art-13-c": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 13, C (indemnité kilométrique), premier alinéa, p. 19",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=19",
      "extrait": "Lorsque la résidence du malade et le domicile professionnel du professionnel de santé ne sont pas situés dans la même agglomération, et lorsque la distance qui les sépare est supérieure à 2 km en plaine ou 1 km en montagne, les frais de déplacement sont remboursés sur la base d'une indemnité horokilométrique dont la valeur unitaire est déterminée dans les mêmes conditions que celles des lettres clés prévues à l'article 2. Elle est facturée en plaine avec le code IK et en montagne avec le code IKM. Pour l'indemnité kilométrique « à pied ou à ski » le code à facturer est IKS.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-19-art-13-c-1": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 13, C, 1°, premier alinéa, p. 19",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=19",
      "extrait": "1° L'indemnité due au professionnel de santé est calculée pour chaque déplacement à partir de son domicile professionnel et en fonction de la distance parcourue sous déduction d'un nombre de kilomètres fixé à 2 sur le trajet tant aller que retour. Cet abattement est réduit à 1 km en montagne et en haute montagne dont les zones sont définies par la Loi n°85-30 du 9 janvier 1985 relative au développement et à la protection de la montagne.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-19-art-13-c-mu-md": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 13, C, deuxième alinéa, p. 19",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=19",
      "extrait": "Pour les visites réalisées par les médecins généralistes, l'indemnité horokilométrique mentionnée ci-dessus est remboursée à la condition que la visite ouvre droit à la majoration d'urgence (MU) prévue à l'article 14-1 ou à la majoration de déplacement prévue à l'article 14-2.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-20-art-13-c-3": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 13, C, 3°, premier alinéa, p. 20",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=20",
      "extrait": "3° Le remboursement accordé par la caisse pour le déplacement d’un professionnel de santé ne peut excéder le montant de l’indemnité calculé par rapport au professionnel de santé de la même discipline, se trouvant dans la même situation à l’égard de la convention, dont le domicile professionnel est le plus proche de la résidence du malade.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-20-art-13-c-3-derogation": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 13, C, 3°, deuxième alinéa et sa liste, p. 20",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=20",
      "extrait": "Par dérogation, peuvent facturer des indemnités kilométriques à condition que le domicile du professionnel du praticien soit situé à une distance raisonnable du malade, soit dans la limite de 10 km en zone urbaine, et de 30 km en zone rurale, les professionnels suivants : - le médecin traitant ; - la sage-femme ayant pris en charge la parturiente en ante-partum et qui intervient pour le suivi en post-partum. - l'infirmier qui intervient à la demande de la régulation de la permanence des soins ambulatoires (PDSA) ou de la filière ambulatoire du Service d'Accès aux Soins (SAS) dans les conditions fixées par la convention infirmière et les textes en vigueur.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-21-art-13-c-4": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 13, C, 4°, p. 21",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=21",
      "extrait": "4° L'indemnité horokilométrique prend une valeur unitaire spécifique pour le professionnel de santé dans les territoires définis par la Loi Montagne sous réserve de dispositions conventionnelles dérogatoires.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-226-annexe-2-cod": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne COD, p. 226",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=226",
      "extrait": "COD – Examens obligatoires de l’enfant de 0 à moins de 6 ans pour le médecin généraliste exerçant en secteur à tarif opposable ou ayant adhéré à l’option pratique tarifaire maîtrisée ou pour les médecins en secteur à honoraires différents en cas de respect du tarif opposable",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-226-annexe-2-g": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne G, p. 226",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=226",
      "extrait": "G – consultation au cabinet du médecin généraliste",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-226-annexe-2-vg": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne VG, p. 226",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=226",
      "extrait": "VG – visite au domicile du patient du médecin généraliste",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-227-annexe-2-cob": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne COB, p. 227",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=227",
      "extrait": "COB – Examens obligatoires de l’enfant de 6 ans et plus pour le médecin généraliste exerçant en secteur à tarif opposable ou ayant adhéré à l’option pratique tarifaire maîtrisée ou pour les médecins en secteur à honoraires différents en cas de respect du tarif opposable",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-227-annexe-2-gl1": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne GL1, p. 227",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=227",
      "extrait": "GL1 – Consultation de sortie d’hospitalisation",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-227-annexe-2-gl2": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne GL2, p. 227",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=227",
      "extrait": "GL2 – Consultation de déprescription de patients hyperpolymédiqués",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-227-annexe-2-gl3": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne GL3, p. 227",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=227",
      "extrait": "GL3 – Consultation d’orientation vers un parcours médico-social",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-228-annexe-2-ccp": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne CCP, p. 228",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=228",
      "extrait": "CCP – Consultation de contraception et de prévention",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-229-annexe-2-coe": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne COE, p. 229",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=229",
      "extrait": "COE – Consultation obligatoire de l’enfant",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-229-annexe-2-imt": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne IMT, p. 229",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=229",
      "extrait": "IMT – Consultation initiale d’inscription d’un médecin en tant que médecin traitant pour un patient relevant d’une ALD exonérante",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-229-annexe-2-mop": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne MOP, p. 229",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=229",
      "extrait": "MOP – Majoration personnes âgées du médecin non traitant",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-229-annexe-2-snp": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne SNP, p. 229",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=229",
      "extrait": "SNP – Majoration pour soins non programmés",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-229-annexe-2-tcg": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne TCG, p. 229",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=229",
      "extrait": "TCG – Consultation à distance réalisée entre un patient et un médecin généraliste ou une sage-femme dit « téléconsultant »",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-229-annexe-2-te2": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne TE2, p. 229",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=229",
      "extrait": "TE2 – Acte de téléexpertise d’un médecin ou d’une sage-femme sollicitée par un autre professionnel de santé",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-229-annexe-2-vl": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne VL, p. 229",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=229",
      "extrait": "VL – Visite très complexe réalisée au domicile du patient",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-229-annexe-2-vsp": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Annexe 2 (lettres clés), ligne VSP, p. 229",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=229",
      "extrait": "VSP – Visite Soins Palliatifs",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-23-art-13-1": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 13.1, p. 23",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=23",
      "extrait": "Lorsque, au cours d'un même déplacement, le médecin, le chirurgien-dentiste ou l'auxiliaire médical intervient dans un établissement assurant l'hébergement des personnes âgées, pour effectuer des actes sur plus d'un patient, les frais de déplacement ne peuvent être facturés, selon les modalités prévues par l'article 13 ci-dessus, qu'une seule fois.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-24-art-14-a-1": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14, A, 1 (« Visites du dimanche, de jours fériés légaux, visites de nuit… »), premier alinéa, p. 24",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=24",
      "extrait": "À la valeur des lettres-clés V, VS et VNPSY et exceptionnellement C, CS et CNPSY, de même qu'à celles des actes K, KMB, Z, SP, SF d'un coefficient inférieur à 15 et au forfait d'accouchement, s'ajoute une majoration du dimanche ou une majoration de nuit, dont la valeur est déterminée dans les mêmes conditions que celles des lettres clés prévues à l'article 2.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-24-art-14-a-1-bis": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14, A, 1 bis, p. 24",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=24",
      "extrait": "1 bis. La majoration de nuit pour les actes de nuit effectués par les médecins généralistes, les pédiatres et les sages-femmes, dans les conditions mentionnées ci-dessus, peut faire l'objet d'une différenciation. Les valeurs des majorations sont déterminées dans les mêmes conditions que celles des lettres clés prévues à l'article 2.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-24-art-14-nuit": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14, deuxième alinéa, p. 24",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=24",
      "extrait": "Sont considérés comme actes de nuit les actes effectués entre 20 heures et 8 heures, mais ces actes ne donnent lieu à majoration que si l'appel au praticien a été fait entre 19 heures et 7 heures.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-24-art-14-urgence": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14, premier alinéa, p. 24",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=24",
      "extrait": "Lorsque, le médecin intervient pour un patient en situation d’urgence, correspondant à une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme et nécessitant la mobilisation rapide de ressources humaines et matérielles, et pour les autres professions en cas d'urgence justifiée par l'état du malade, les actes effectués la nuit ou le dimanche et jours fériés, donnent lieu, en plus des honoraires normaux et, le cas échéant, de l'indemnité de déplacement, à une majoration.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-25-art-14-1": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.1, premier alinéa, p. 25",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=25",
      "extrait": "Lorsque le médecin exerçant la médecine générale est amené à interrompre ses consultations et à quitter immédiatement son cabinet soit à la demande du centre de réception et de régulation des appels du service d'aide médicale urgente (Centre 15), soit à la demande expresse et motivée du patient, la visite ou les actes de premier recours qu'il effectue donnent lieu en sus des honoraires normaux et, le cas échéant, des indemnités horokilométriques, à une majoration forfaitaire d'urgence.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-25-art-14-1-cumul": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.1, phrase « La majoration forfaitaire d’urgence ne se cumule pas… », p. 25",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=25",
      "extrait": "La majoration forfaitaire d'urgence ne se cumule pas avec les majorations prévues à l'article 14 ci-dessus pour les actes effectués la nuit ou le dimanche.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-26-art-14-1-3": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.1.3, premier et deuxième alinéas, p. 26",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=26",
      "extrait": "La consultation réalisée sous 48 heures par la sage-femme ou le médecin correspondant non médecin traitant sollicité par le médecin régulateur du Service d'accès aux soins, ouvre droit, en sus des honoraires, à une majoration, dénommée \"soins non programmés (SNP)\". Lorsque cette consultation a lieu entre 19h et 21h le médecin correspondant facture en sus de la cotation SNP la majoration SHE.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-26-art-14-1-3-limite": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.1.3, quatrième alinéa, p. 26",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=26",
      "extrait": "Le nombre de majorations SNP pouvant être cotées par un médecin ou une sage-femme par semaine est limité à 20.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-26-art-14-1-3-non-cumul": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.1.3, troisième alinéa et sa liste, p. 26",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=26",
      "extrait": "Les majorations SNP et SHE ne se cumulent pas avec : - la majoration de coordination du médecin généraliste dans le cadre des soins non urgents ; - les autres majorations dédiées aux soins urgents (y compris la MU de l'article 14.1 de la NGAP) ou PDSA ; - les consultations complexes et très complexes du champ des soins non programmés ; - les consultations de soins non programmés réalisées pour les patients de la patientèle médecin traitant ; - la majoration MHP (article 22-4).",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-27-28-art-14-1-6": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.1.6, p. 27 et 28",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=27",
      "extrait": "La consultation du médecin traitant adressant le patient à un autre spécialiste pour une intervention dans les 4 jours ouvrés est valorisée par la majoration MUT. La consultation réalisée dans les 4 jours ouvrés par le médecin correspondant sollicité par le médecin traitant, le médecin urgentiste exerçant au sein d’un service d’urgence autorisé ou le médecin régulateur du Centre 15 est valorisée par la majoration MCU. Les majorations ne sont pas cumulables avec les autres majorations applicables dans le cadre de la permanence des soins (article 22-3). Ces majorations ne peuvent être facturées qu’en cas de respect des tarifs opposables.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-27-art-14-1-5": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.1.5, p. 27",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=27",
      "extrait": "Lorsque le médecin intervient au domicile du patient dans les 24 heures suivant l’appel de la régulation du SAS, il facture la majoration “MVR”. Cette majoration est applicable lorsque la visite est facturée à tarif opposable, et cumulable avec les majorations SNP, SHE et le code prestation MCY.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-28-art-14-2": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.2, premier alinéa, p. 28",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=28",
      "extrait": "Lorsque le médecin généraliste ou le gériatre se déplace au domicile d’une personne la visite qu'il effectue donne lieu, en sus des honoraires et, le cas échéant, des indemnités horokilométriques, à la majoration de déplacement MD dès lors que la situation de la personne ne permet pas d’envisager une consultation au cabinet.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-28-art-14-2-motif": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.2, alinéa « Dans tous les cas… », p. 28",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=28",
      "extrait": "Dans tous les cas le médecin communique le motif de la visite mentionnée ci-dessus au service médical, à sa demande.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-29-art-14-2-1": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.2, 1, p. 29",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=29",
      "extrait": "1- La nuit, le dimanche et les jours fériés, l'acte donne lieu, en sus de l'honoraire et, le cas échéant, des indemnités horokilométriques, à la majoration de déplacement. Dans ce cas, cette majoration est dénommée MDN pour les actes de nuit effectués dans les conditions prévues au deuxième alinéa de l'article 14 et peut faire l'objet d'une différenciation en fonction de l'heure de réalisation de l'acte. Elle est dénommée MDD pour les actes réalisés le dimanche et les jours fériés.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-29-art-14-2-3": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.2, 3, p. 29",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=29",
      "extrait": "3-La majoration de déplacement ne se cumule pas avec les majorations mentionnées aux articles 14 et 14.1 ci-dessus.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-29-art-14-2-4": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.2, 4, p. 29",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=29",
      "extrait": "4-Lorsque, au cours d'un même déplacement, le médecin généraliste ou le gériatre intervient dans un établissement assurant l'hébergement des personnes âgées tel que mentionné à l'article 13-1 pour effectuer des actes sur plus d'un patient, cette majoration peut être facturée pour chaque patient dans la limite de trois par déplacement.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-29-art-14-2-5": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.2, 5, p. 29",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=29",
      "extrait": "5- Si l’un ou l’autre des domiciles du patient ou du cabinet du médecin se situe en zone montagne (au sens de la loi Montagne et de ses évolutions en vigueur), le médecin généraliste ou le gériatre facture le code MDM.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-31-art-14-7": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.7, p. 31",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=31",
      "extrait": "Les consultations et les visites, effectuées par le médecin généraliste conventionné à destination d'un enfant jusqu’à la veille incluse de ses six ans, ouvrent droit, en sus des honoraires, à une majoration dénommée « majoration enfant pour les médecins généralistes (MEG) ». Ces consultations donnent lieu à une mise à jour du carnet de santé de l'enfant.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-31-art-14-8": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.8, premier alinéa, p. 31",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=31",
      "extrait": "La consultation de santé sexuelle, de contraception et de prévention est dénommée CCP. Cette consultation à fort enjeu de santé publique est réservée aux jeunes de moins de 26 ans et prise en charge dans les conditions définies à l’alinéa 21° de l’article L. 160-14 du code de la sécurité sociale.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-31-art-14-8-une-fois": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.8, quatrième alinéa, p. 31",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=31",
      "extrait": "Elle peut être réalisée par un médecin généraliste, un gynécologue, un gynécologue-obstétricien, un pédiatre ou une sage-femme. Elle ne peut être facturée qu’une seule fois par patient.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-32-art-14-8-anonymat": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.8, dernier alinéa, p. 32",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=32",
      "extrait": "Le médecin ou la sage-femme doit informer du droit à l’anonymat pour cette prestation et doit respecter la décision du patient en utilisant le cas échéant un NIR anonyme.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-32-art-14-8-consultation-complexe": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.8, sixième alinéa (« Cette consultation complexe… »), p. 32",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=32",
      "extrait": "Cette consultation complexe ne se cumule ni avec la majoration prévue à l'article 2 bis (MPC), ni avec la facturation d'une majoration de coordination au sens de l'article 16.2 et de l’annexe 11 de la convention nationale organisant les rapports entre les médecins libéraux et l'Assurance Maladie approuvée par arrêté du 20 octobre 2016.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-32-art-14-9-certificat": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9, quatrième alinéa (« Lors de ces consultations, le médecin »), p. 32",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=32",
      "extrait": "Lors de ces consultations, le médecin : - pratique un examen complet de l’enfant tel que défini par l’article R.2132-1 du code de la santé publique et mentionne les résultats dans le carnet de santé de l’enfant ; - le cas échéant établit le certificat de santé correspondant à l'âge de l'enfant sur l’imprimé inséré dans le carnet de santé et l'adresse, dans un délai de huit jours, au médecin responsable du service de la protection maternelle et infantile du département de résidence des parents ou de la personne chargée de la garde de l'enfant, conformément à l’article R.2132-3 du code de santé publique.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-32-art-14-9-coe": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9, premier alinéa, p. 32",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=32",
      "extrait": "Les consultations du nourrisson pour les examens médicaux obligatoires mentionnés à l’article R.2132-2 du Code de santé publique, dans les huit jours suivant sa naissance, du jour des 8 mois jusqu’à la veille du jour des 10 mois inclus, du jour des 23 mois jusqu’à la veille du jour des 25 mois incluse, réalisées par le pédiatre ou le médecin généraliste sont dénommées COE.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-33-art-14-9-maternite": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9, sixième alinéa, p. 33",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=33",
      "extrait": "Conformément aux articles L.160-9 du Code de la sécurité sociale et L.2132-2 du code de la santé publique, la première consultation dans les huit jours suivant la naissance est prise en charge au titre de l’assurance maternité et les suivantes sont prises en charge au titre de l’assurance maladie.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-33-art-14-9-meg": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9, cinquième alinéa, p. 33",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=33",
      "extrait": "Les trois consultations COE sont facturées à tarif opposable. Les consultations obligatoires de l’enfant ne sont pas cumulables avec la majoration NFE des pédiatres, ni avec la majoration MEG du médecin généraliste, décrites aux articles 14.6 et 14.7 de la NGAP.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-34-art-14-9-3-a-territorialite": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.3, A, deuxième alinéa, p. 34",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=34",
      "extrait": "La téléconsultation s’inscrit également dans le principe d’une réponse territorialisée, c’est-à-dire que seul un médecin du même territoire que le patient peut réaliser la téléconsultation. Il existe des exceptions à ce principe de territorialité lorsque le patient est orienté par le régulateur du service d’accès aux soins en cas d’échec d’une prise de rendez-vous sur le territoire ou lorsque le patient réside dans une zone caractérisée par une insuffisance de l’offre de soins. Ces exceptions sont mentionnées à la convention médicale en vigueur.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-35-art-14-9-3-a-majorations": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.3, A, alinéa « Les actes respectivement nommés… », p. 35",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=35",
      "extrait": "Les actes respectivement nommés TCG, TCS, TCH, TCK et TC ne sont pas facturables avec la majoration MCS et les majorations d’urgence de l’article 14 (F, MM, MN). Ces actes ouvrent droit aux autres majorations applicables à une consultation de référence ou coordonnée définie à la convention médicale en vigueur.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-35-art-14-9-3-a-tc": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.3, A, p. 35",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=35",
      "extrait": "La téléconsultation est facturable, avec le code TC, par les médecins téléconsultants généralistes ou spécialistes non adhérents aux dispositifs de pratique tarifaire maîtrisée lorsqu'ils ne respectent pas les tarifs opposables.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-36-art-14-9-4-hors-presence": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.4, troisième alinéa, p. 36",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=36",
      "extrait": "La téléexpertise est réalisée en dehors de la présence du patient concerné. Elle est réalisée avec un équipement adapté dans des conditions garantissant le respect du secret médical et la sécurité des informations transmises, en émission et en réception.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-37-art-14-9-4-compte-rendu": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.4, alinéa « L'acte de téléexpertise doit faire l'objet d'un compte-rendu… », p. 37",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=37",
      "extrait": "L'acte de téléexpertise doit faire l'objet d'un compte-rendu, établi par la sage-femme, le médecin ou le chirurgien-dentiste requis, conformément aux obligations légales et réglementaires, qu'il archive dans son propre dossier patient et qui doit être transmis au professionnel de santé requérant ayant sollicité l'acte et au médecin traitant.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-37-art-14-9-4-delai": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.4, alinéa « Le médecin requis doit répondre… », p. 37",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=37",
      "extrait": "Le médecin requis doit répondre à la demande de téléexpertise dans un délai de 7 jours.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-37-art-14-9-4-limite": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.4, alinéa « Les téléexpertises sont effectuées… » et sa liste, p. 37",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=37",
      "extrait": "Les téléexpertises sont effectuées de manière ponctuelle et sont facturables avec le code TE2 dans la limite de : - 4 actes par an, par médecin ou par chirurgien-dentiste requis, pour un même patient ; - 2 actes par an, par sage-femme requise, pour un même patient.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-37-art-14-9-4-non-cumul": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.4, alinéa « L'acte TE2 est facturable… », p. 37",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=37",
      "extrait": "L'acte TE2 est facturable à tarif opposable, sans cumul possible avec aucun acte ou majoration de la NGAP, majoration conventionnelle ou acte de la CCAM.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-39-40-art-14-9-6-limite": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.6, alinéa « Cette demande est facturable… » et sa liste, p. 39 et 40",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=39",
      "extrait": "Cette demande est facturable par le professionnel de santé requérant par la lettre clé RQD dans la limite : - 4 actes par an et à tarif opposable, par médecin requérant pour un même patient. - 4 actes par an, par un chirurgien-dentiste requérant pour un même patient. - 2 actes par an par orthophoniste, masseur-kinésithérapeute, sage-femme ou pédicure- podologue requérant, pour un même patient. - 4 actes par an par infirmier requérant, pour un même patient.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-39-art-14-9-6-dossier": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.6, alinéa « La téléexpertise est réalisée dans les conditions… », p. 39",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=39",
      "extrait": "La téléexpertise est réalisée dans les conditions définies à l'article 14.9.4 de la NGAP. La demande de téléexpertise doit être rapportée dans le dossier médical du patient tenu par le professionnel de santé requérant ainsi que dans le dossier médical partagé (DMP) du patient si celui est ouvert. Les patients doivent être informés sur les conditions de réalisation de la téléexpertise et avoir donné leur consentement après avoir reçu ces informations.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-40-art-14-9-6-derogation": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 14.9.6, dernier alinéa, p. 40",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=40",
      "extrait": "Par dérogation à l'article 11 B des dispositions Générales de la NGAP, cette demande peut être facturée au patient en complément de l'acte durant lequel le consentement du patient a été recueilli.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-43-art-15-2-3-a": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, a, p. 43",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=43",
      "extrait": "a) Consultation réalisée au domicile du patient atteint de maladie neurodégénérative par le médecin traitant La visite très complexe, réalisée par le médecin traitant au domicile du patient, si possible en présence des aidants habituels, concerne les patients en ALD pour une pathologie neurodégénérative identifiée dont notamment la maladie d’Alzheimer, la maladie de Parkinson, la sclérose en plaque, les pathologies neurodégénératives de l’enfant.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-43-art-15-2-3-b": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, b, p. 43",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=43",
      "extrait": "b) Consultation réalisée au domicile du patient pour soins palliatifs par le médecin traitant Un patient en soins palliatifs au sens de l’article L.1110.10 du code de la santé publique peut nécessiter une consultation longue et complexe réalisée au domicile du patient par le médecin traitant.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-44-art-15-2-3-a-c-trimestre": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, alinéa « Dans le cas (a) et (c)… », p. 44",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=44",
      "extrait": "Dans le cas (a) et (c) la visite peut être facturée par patient 1 fois par trimestre de chaque année civile via la facturation du code prestation VL.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-44-art-15-2-3-b-vsp": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, alinéa « Dans le cas (b)… », p. 44",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=44",
      "extrait": "Dans le cas (b) la visite est facturée via la facturation du code prestation VSP.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-44-art-15-2-3-c": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, c, p. 44",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=44",
      "extrait": "c) Consultation réalisée au domicile du patient de 80 ans et plus en ALD par le médecin traitant",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-44-art-15-2-3-coordination": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, alinéa « La visite très complexe est facturable par le code prestation VL… », p. 44",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=44",
      "extrait": "La visite très complexe est facturable par le code prestation VL ne se cumule pas avec la facturation d'une majoration de coordination au sens de l'article 2bis.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-44-art-15-2-3-d": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, d, p. 44",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=44",
      "extrait": "d) Première consultation du médecin réalisée au domicile d’un patient n’ayant pas ou devant changer de médecin traitant et souhaitant déclarer celui-ci comme médecin traitant Lorsque le médecin se déplace pour la première fois au domicile d’un patient qui va entrer dans sa patientèle Médecin traitant (patient n’ayant pas ou devant changer de médecin traitant) et étant en incapacité de se déplacer pour raison médicale, la visite très complexe peut être facturée si ce patient est soit bénéficiaire d’une exonération du ticket modérateur au titre de l’ALD soit âgé de plus de 80 ans.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-44-art-15-2-3-d-une-seule": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, alinéa « Dans le cas (d)… », p. 44",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=44",
      "extrait": "Dans le cas (d) une seule VL est facturable par patient au titre de cette première consultation du médecin réalisée au domicile d’un patient n’ayant pas ou changeant de médecin traitant et souhaitant déclarer celui-ci comme médecin traitant via la facturation du code prestation VL.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-44-art-15-2-3-quatre-vl": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, alinéa « Au maximum 4 VL… », p. 44",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=44",
      "extrait": "Au maximum 4 VL sont facturables par an et par patient quel que soit le contexte de facturation a), c) et d).",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-45-art-15-2-3-meg": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.3, dernier alinéa, p. 45",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=45",
      "extrait": "La visite très complexe n'ouvre pas droit aux majorations pédiatriques (article 14.6 de la NGAP) et à la majoration pour la prise en charge des enfants jusqu'à 6 ans par le médecin généraliste (article 14.7 de la NGAP).",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-48-art-15-2-5": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.2.5, p. 48",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=48",
      "extrait": "La majoration MOP est facturable en sus des consultations, téléconsultations ou visites réalisées auprès des patients âgés de plus de 80 ans. Cette majoration est réservée aux médecins exerçant en secteur à honoraires opposables et à ceux ayant adhéré aux dispositifs de pratique tarifaire maîtrisée. Elle bénéficie aux médecins pour les patients dont ils ne sont pas le médecin traitant et pour les médecins généralistes en l'absence du médecin traitant.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-51-art-15-5-c2s": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.5, premier alinéa, p. 51",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=51",
      "extrait": "Ces majorations peuvent être cotée dès lors que le médecin est en secteur à honoraires opposables ou en secteur à honoraires différents adhérant aux dispositifs de pratique tarifaire maîtrisée tels que définis aux articles 40 et suivants de la convention nationale organisant les rapports entre les médecins libéraux et l’Assurance Maladie approuvée par arrêté du 20 octobre 2016. Par dérogation, le médecin traitant en secteur à honoraires différents n’ayant pas adhéré aux dispositifs de pratique tarifaire maîtrisée précités, peut coter la MIC ou la MSH pour les bénéficiaires du droit à complémentaire santé solidaire dans le respect des articles L. 861-1 du code de la sécurité sociale et suivants.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-51-art-15-5-tarif-opposable": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.5, deuxième alinéa, p. 51",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=51",
      "extrait": "Pour appliquer la MIC ou la MSH la consultation doit être réalisée à tarif opposable.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-51-art-15-5-un-sejour": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.5, troisième alinéa, p. 51",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=51",
      "extrait": "De plus, pour un même séjour hospitalier du patient une seule des deux majorations est facturable. Les consultations à domicile avec MSH ou MIC ne sont pas facturables avec les majorations MDN et MDD décrites à l’article 14.2 point IV.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-52-53-art-15-5-b": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.5, b (MSH), p. 52 et 53",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=52",
      "extrait": "Lorsque le médecin traitant effectue une consultation ou une visite, après une hospitalisation avec notion de sévérité (complication, comorbidités), dans un service de court séjour ou de psychiatrie, pour une intervention chirurgicale ou pour une pathologie chronique grave, il peut coter une majoration dénommée « majoration de sortie d’hospitalisation » (MSH) pour la consultation effectuée dans les 30 jours suivant l’hospitalisation et réalisée dans les conditions suivantes : Cette consultation, longue et complexe, concerne les patients polypathologiques, présentant une altération de l’autonomie nécessitant un suivi médical rapproché spécifique et la coordination avec au moins un intervenant paramédical, dans les suites d’un séjour hospitalier qui a présenté : - soit la nécessité d’un recours à une intervention chirurgicale, - soit pendant lequel a été diagnostiquée une pathologie chronique grave ou la décompensation d’une pathologie chronique grave préexistante.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-52-art-15-5-a": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.5, a (MIC), p. 52",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=52",
      "extrait": "Dans le cadre du parcours de soins d’un patient insuffisant cardiaque, la consultation longue et complexe à domicile ou au cabinet, réalisée par le médecin traitant, en présence des aidants habituels, concerne les patients insuffisants cardiaques polypathologiques et polymédicamentés, ayant été hospitalisés en unité de court séjour, pour un épisode de décompensation de leur pathologie. Au cours de cette consultation à réaliser avant la fin du 2ème mois suivant la sortie d’hospitalisation, le médecin traitant : - évalue le niveau d’information du patient et sa compréhension de la pathologie, des signes d’alarme et de son traitement, - réévalue et apprécie l’efficacité ainsi que la tolérance du traitement, - met en œuvre un plan de soins en concertation avec le cardiologue correspondant, sur la nécessité de consultations spécialisées complémentaires, sur toute action permettant d’éviter une réhospitalisation en urgence, - veille à l’adéquation entre les besoins du patient et les moyens mis en place.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-54-art-15-8-a-a-meg-coordination": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.8, A, a (consultations complexes), alinéas « Ces consultations complexes doivent être facturées à tarif opposable… », « Elles n’ouvrent pas droit… » et « Elles ne sont pas cumulables… », p. 54",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=54",
      "extrait": "Ces consultations complexes doivent être facturées à tarif opposable. Elles n’ouvrent pas droit aux majorations pédiatriques (article 14.6 de la NGAP) et à la majoration pour la prise en charge des enfants jusqu’à 6 ans par le médecin généraliste (article 14.7 de la NGAP). Elles ne sont pas cumulables avec les majorations de coordination mentionnées à l’article 2bis.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-54-art-15-8-a-a-non-cumul": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.8, A, a (consultations complexes), alinéa « Les consultations complexes et/ou très complexes ne se cumulent pas entre elles… », p. 54",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=54",
      "extrait": "Les consultations complexes et/ou très complexes ne se cumulent pas entre elles et ne sont pas facturables avec une majoration complexe ou très complexe.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-67-68-art-15-9-a-mph": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, a, consultation MPH, p. 67 et 68",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=67",
      "extrait": "- Consultation très complexe dans le cadre de l’amélioration de la prise en charge des personnes avec handicap ou en perte d’autonomie : MPH Cette consultation très complexe réalisée par un médecin doit donner lieu à l’inscription dans le dossier médical du patient du code consultation MPH. Afin de facturer la consultation très complexe le code prestation à transmettre à l’Assurance Maladie sur la feuille de soins (électronique ou papier) est CCE. Elle est facturable dans les trois contextes suivants (1), (2) et (3).",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-67-art-15-9-a-meg-coordination": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, a (consultations très complexes), alinéas « Ces consultations très complexes doivent être facturées à tarif opposable… » et « Elles ne sont pas cumulables… », p. 67",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=67",
      "extrait": "Ces consultations très complexes doivent être facturées à tarif opposable. Elles n’ouvrent pas droit aux majorations pédiatriques (article 14.6 de la NGAP) et à la majoration MEG (article 14.7 de la NGAP). Elles ne sont pas cumulables avec les majorations de coordination mentionnées à l’article 2bis.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-67-art-15-9-a-non-cumul": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, a (consultations très complexes), alinéa « Les consultations complexes et/ou très complexes ne se cumulent pas entre elles… », p. 67",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=67",
      "extrait": "Les consultations complexes et/ou très complexes ne se cumulent pas entre elles et ne sont pas facturables avec une majoration complexe ou très complexe.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-68-art-15-9-a-mph-1": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, a, consultation MPH, contexte 1, p. 68",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=68",
      "extrait": "1) Remplissage complet du premier certificat médical de la MDPH La consultation très complexe MPH permet de valoriser le travail de remplissage complet du certificat médical obligatoire, permettant à la MDPH d’attribuer les droits et prestations à la personne en situation de handicap de façon pertinente.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-69-art-15-9-a-mph-1-facturation": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, a, consultation MPH, contexte 1, deux derniers alinéas, p. 69",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=69",
      "extrait": "La facturation de la MPH n’est pas autorisée pour le remplissage du certificat médical simplifié ou pour les volets CERFA ORL ou ophtalmologique. La MPH est facturable une seule fois par patient au titre du remplissage du certificat médical complet tel décrit ci-dessus joint au premier dépôt de dossier MDPH du patient.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-69-art-15-9-a-mph-2": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, a, consultation MPH, contexte 2, p. 69",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=69",
      "extrait": "2) Passage de dossier entre l’ancien et le nouveau médecin traitant pour des patients avec handicap sévère La consultation très complexe MPH permet de valoriser le travail d’échanges d’informations entre l’ancien et le nouveau médecin traitant ou entre un pédiatre et le nouveau médecin traitant (hors ou en présence du patient) permettant de favoriser une continuité de prise en charge dans les meilleurs conditions du patient en situation de handicap sévère. La situation de handicap sévère est comprise ici comme l’altération des capacités de décision ou d’action dans les actes essentiels de la vie quotidienne, nécessitant la présence d’un aidant. L’ancien et le nouveau médecin traitant facturent chacun la MPH.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-69-art-15-9-a-mph-3": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, a, consultation MPH, contexte 3, p. 69",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=69",
      "extrait": "3) Remplissage du dossier pour l’obtention de l’allocation personnalisée d’autonomie (APA) La MPH est facturable une seule fois par patient au titre du remplissage du dossier pour l’obtention de l’APA. Pour un même patient une seule cotation MPH ou GL3 (article 15-2) peut être facturée.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-72-art-15-9-b-mtx": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, b (majorations pour consultations très complexes), premier alinéa, p. 72",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=72",
      "extrait": "Les codes majorations IGR, CPM, MMM, MIS, PIV, MPB, MAV et MIA listés dans la convention nationale organisant les rapports entre les médecins libéraux et l’Assurance Maladie approuvée par arrêté du 20 octobre 2016 doivent être inscrits dans le dossier médical du patient. Afin de facturer la majoration pour consultation très complexe correspondante, le code prestation à transmettre sur la feuille des soins (électronique ou papier) à l’Assurance Maladie est MTX.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-72-art-15-9-b-non-cumul": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, b, troisième alinéa, p. 72",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=72",
      "extrait": "Les majorations complexes et/ou très complexes ne se cumulent pas entre elles et ne sont pas facturables avec une consultation complexe ou très complexe. Elles ne peuvent pas être facturées pour un patient hospitalisé.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-72-art-15-9-b-secteur": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, b, deuxième alinéa, p. 72",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=72",
      "extrait": "Ce code prestation MTX peut être facturé dès lors que le médecin est en secteur à honoraires opposables ou en secteur à honoraires différents adhérant aux dispositifs de pratique tarifaire maîtrisée tels que définis aux articles 40 et suivants de la convention nationale organisant les rapports entre les médecins libéraux et l’Assurance Maladie approuvée par arrêté du 20 octobre 2016.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-74-art-15-9-b-mis": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, b, majoration MIS, p. 74",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=74",
      "extrait": "- Majoration MIS pour une consultation initiale, très complexe, d’information et d’organisation de la prise en charge d’un patient atteint d’un cancer, d’une pathologie neurologique grave, d’une pathologie neurodégénérative ou d’un trouble du neuro-développement Dans le cadre du parcours coordonné de soins, la consultation initiale d’information et d’organisation de la prise en charge d’un patient intervient après une consultation d’annonce pour : - une pathologie grave. Par pathologie grave, on entend : cancer, pathologie neurologique avec potentiel évolutif et/ou à caractère chronique, pathologie neuro dégénérative. - un trouble du neuro-développement selon la définition dans les recommandations de la HAS.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-74-art-15-9-b-mis-une-fois": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, b, majoration MIS, trois dernières phrases, p. 74",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=74",
      "extrait": "Cette consultation doit donner lieu à l’inscription dans le dossier médical du patient du code majoration MIS. Afin de facturer la majoration pour consultation très complexe correspondante, le code prestation à transmettre sur la feuille des soins (électronique ou papier) à l’Assurance Maladie est MTX. La majoration correspondante peut être facturée une seule fois par patient, via le code prestation agrégé MTX.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-75-art-15-9-b-piv": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, b, majoration PIV, p. 75",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=75",
      "extrait": "- Majoration PIV pour la consultation initiale, très complexe, d’information et d’organisation de la prise en charge d’un patient ayant une infection par le virus de l’immunodéficience humaine Dans le cadre du parcours coordonné de soins, la consultation initiale d’information et d’organisation de la prise en charge d’un patient intervient après une consultation d’annonce pour une infection par le virus de l’immunodéficience humaine.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-75-art-15-9-b-piv-une-fois": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 15.9, b, majoration PIV, alinéas « Cette consultation facturable par un médecin généraliste… » et « Afin de facturer… », p. 75",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=75",
      "extrait": "Cette consultation facturable par un médecin généraliste, un médecin spécialiste des maladies infectieuses et tropicales ou un autre spécialiste doit donner lieu à l’inscription dans le dossier médical du patient du code majoration PIV. Afin de facturer la majoration pour consultation très complexe correspondante, le code prestation à transmettre sur la feuille des soins (électronique ou papier) à l’Assurance Maladie est MTX. La majoration correspondante peut être facturée une seule fois par patient, lors de l’initiation de la prise en charge via le code prestation agrégé MTX.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-77-art-16": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 16, premier alinéa, p. 77",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=77",
      "extrait": "Lorsque le praticien visite à domicile plusieurs malades de la même famille habitant ensemble, seul le premier acte est compté pour une visite ; les suivants sont considérés comme des consultations, il ne peut être compté plus de deux consultations en sus de la première visite.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-83-art-18-2": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 18.2, premier et deuxième alinéas, p. 83",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=83",
      "extrait": "Cette consultation dénommée [IMT] est facturable lorsque le médecin est déclaré médecin traitant d'un patient relevant d'une affection longue durée ouvrant droit à une exonération du ticket modérateur. L'IMT doit être facturée à tarif opposable et n'est facturable qu'une seule fois par patient.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-83-art-18-2-tres-complexe": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 18.2, phrases « Cette consultation très complexe… » et « Elle n’ouvre pas droit… », p. 83",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=83",
      "extrait": "Cette consultation très complexe ne se cumule pas avec la facturation d'une majoration de coordination au sens de l’article 2bis. Elle n'ouvre pas droit aux majorations pédiatriques (article 14.6 de la NGAP) et à la majoration pour la prise en charge des enfants jusqu'à 6 ans par le médecin généraliste (article 14.7 de la NGAP).",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-89-90-art-22-2-mrt": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-2, premier alinéa, p. 89 et 90",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=89",
      "extrait": "La consultation réalisée en urgence par le médecin traitant du patient dans les 48 heures suivant la demande du centre de régulation médicale des urgences pendant les horaires habituels de ses consultations est cumulable avec la majoration MRT (majoration médecin traitant régulation).",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-90-91-art-22-3-non-cumul": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-3, alinéa « Ces majorations spécifiques ne sont pas cumulables… », p. 90 et 91",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=90",
      "extrait": "Ces majorations spécifiques ne sont pas cumulables avec les majorations d’urgence de nuit, de dimanche et jours fériés (prévue à l’article 14 de la NGAP), avec les majorations SNP, SHE, MVR ni avec les majorations de déplacements (prévues à l’article 14.2 de la NGAP) ; à l’exception des indemnités kilométriques (IK) de l’article 13 (C) des conditions générales de la NGAP.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-90-art-22-2-attester": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-2, deuxième alinéa, p. 90",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=90",
      "extrait": "Le médecin doit pouvoir attester d’avoir été appelé par la régulation médicale.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-90-art-22-2-non-cumul": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-2, troisième et quatrième alinéas (« Cette majoration peut être facturée… », « Elle n’est pas cumulable… »), p. 90",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=90",
      "extrait": "Cette majoration peut être facturée quel que soit le secteur d’exercice uniquement en cas de respect des tarifs opposables. Elle n’est pas cumulable avec les majorations facturées dans le cadre du SAS : SNP ; les majorations de PDSA (article 22.3) ; les majorations d’urgence (article 14) et la majoration MHP (article 22.4).",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-90-art-22-2-she": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-2, dernier alinéa, p. 90",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=90",
      "extrait": "Lorsque le médecin accepte de prendre en charge le patient entre 19h et 21h sur demande de la régulation médicale, il peut facturer en sus de la cotation MRT la majoration SHE.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-90-art-22-3": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-3, premier alinéa et sa liste, p. 90",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=90",
      "extrait": "Lorsque le médecin - inscrit sur le tableau tenu par le conseil départemental de l’Ordre des médecins en son nom ou au titre de l’association de permanence des soins à laquelle il appartient - intervient à la demande du médecin chargé de la régulation ou du centre d’appel de l’association de permanence des soins, il facture la consultation (visite) de référence à tarif opposable et bénéficie des majorations spécifiques : - Majoration spécifique de nuit 20h-0h/6h-8h en cas de consultation au cabinet (CRN) ou en visite (VRN) - Majoration spécifique de milieu de nuit 0h-6h en cas de consultation au cabinet (CRM) ou en visite (VRM) - Majoration spécifique de dimanche et jours fériés en cas de consultation au cabinet (CRD) ou en visite (VRD) - Majoration spécifique de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de consultation au cabinet (CRS) ou en visite(VRS)",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-90-art-22-3-remplacant": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-3, alinéa « Ces majorations sont également applicables… », p. 90",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=90",
      "extrait": "Ces majorations sont également applicables, à titre exceptionnel, par le médecin non inscrit au tableau de garde, qui intervient sur appel du médecin régulateur en remplacement du médecin de permanence indisponible.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-90-art-22-3-une-fois": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-3, alinéa « Lorsque, au cours d’un même déplacement… », p. 90",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=90",
      "extrait": "Lorsque, au cours d'un même déplacement, le médecin de garde intervient sur appel du régulateur dans un établissement assurant l'hébergement des personnes âgées ou au domicile d’un patient pour effectuer des actes sur plus d'un patient, la majoration ne peut être facturée qu'une seule fois.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-91-art-22-3-forfaits": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-3, dernier alinéa, p. 91",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=91",
      "extrait": "Elles ne sont pas cumulables avec les rémunérations forfaitaires de régulation dans la même plage horaire.",
      "version": "2026-11-16"
    },
    "ameli-ngap-p-91-art-22-4": {
      "document": "ameli-ngap",
      "titreDocument": "Nomenclature générale des actes professionnels (NGAP), version en vigueur du 16/11/2026",
      "localisation": "Première partie, article 22-4, p. 91",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/nomenclatures-codage/ngap#page=91",
      "extrait": "Les consultations et visites non régulées, réalisées aux horaires de PDSA, bénéficient d’une majoration MHP sous réserve que ces actes soient facturés aux tarifs opposables. Cette majoration n’est pas cumulable avec les majorations de PDSA pour les actes régulés mentionnées à l’article 22-3 et pour les actes aux horaires PDSA non régulés visées à l’article 14 (F, MN, MM) et les majorations MDD et MDN de l’article 14.2 de la NGAP.",
      "version": "2026-11-16"
    },
    "ameli-tarifs-mg-p-14-15-mop": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Pages 14 et 15 (la ligne passe d’une page à l’autre : « (prévue à l’article 15.2.5 de la NGAP) (6) » en haut de la page 15 ; la note (6) est à la page 24), tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=14",
      "extrait": "MOP : majoration personnes âgées du médecin non traitant (prévue à l’article 15.2.5 de la NGAP) (6) | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-14-meg": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 14, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=14",
      "extrait": "MEG : majoration enfant du médecin généraliste pour la prise en charge des enfants jusqu’à 6 ans (prévue à l’article 14.7 de la NGAP) | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-14-mhp": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 14, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=14",
      "extrait": "MHP : majoration hors urgence durant les horaires de PDSA (non cumulable avec les majorations de PDSA pour les actes régulés ou avec les majorations F, MN, MM pour les actes non régulés) | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-14-mvr": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 14, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=14",
      "extrait": "MVR : majoration visite rapide - médecin intervenant au domicile du patient dans les 24 heures suivant l'appel de la régulation du SAS | 10,00 | 10,00 | 10,00 | 10,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-14-she": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 14, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=14",
      "extrait": "SHE : majoration pour prise en charge du patient entre 19 h et 21 h sur demande de la régulation SAS en sus de la cotation SNP ou sur demande de la régulation médicale en sus de la MRT | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-15-16-mic": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Pages 15 et 16 (la ligne passe d’une page à l’autre : « 15.5 de la NGAP) » en haut de la page 16), tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=15",
      "extrait": "MIC : majoration pour une consultation longue et complexe par le médecin traitant d’un patient insuffisant cardiaque après hospitalisation pour décompensation cardiaque (prévue à l’article 15.5 de la NGAP) | 23,00 | 27,60 | 27,60 | 27,60",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-15-mcg": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 15, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (la note (1) est à la page 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=15",
      "extrait": "MCG : majoration de coordination généraliste (1) | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-15-mcu": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 15, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=15",
      "extrait": "MCU : majoration du médecin correspondant hors psychiatre sollicité par le médecin traitant dans les 4 jours ouvrés | 15,00 | 15,00 | 15,00 | 15,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-15-mrt": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 15, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=15",
      "extrait": "MRT : majoration du médecin traitant pour la consultation réalisée en urgence sur demande du centre de régulation médicale des urgences (prévue dans la convention médicale) | 15,00 | 15,00 | 15,00 | 15,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-15-mut": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 15, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=15",
      "extrait": "MUT : majoration d’urgence du médecin traitant pour adressage vers le médecin correspondant dans les 4 jours ouvrés | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-16-msh": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 16, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=16",
      "extrait": "MSH : majoration pour la consultation de suivi de sortie d’hospitalisation de court séjour des patients à forte comorbidité par le médecin traitant (prévue à l’article 15.5-B de la NGAP) | 23,00 | 27,60 | 27,60 | 27,60",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-18-19-mis": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Pages 18 et 19 (la ligne passe d’une page à l’autre : « atteints de cancer… » et les montants en haut de la page 19), tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=18",
      "extrait": "MIS : majoration pour consultation initiale d’information du patient et de mise en place d’une stratégie thérapeutique pour les patients atteints de cancer ou de pathologie neurologique grave ou neurodégénérative ou d’un trouble du neurodéveloppement | 30,00 | 30,00 | 30,00 | 30,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-19-piv": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 19, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=19",
      "extrait": "PIV : majoration pour consultation initiale d’information et organisation de la prise en charge en cas d’infection par le VIH | 30,00 | 30,00 | 30,00 | 30,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-2-g": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 2, tableau « Actes/consultations », colonnes Actes/consultations | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (les notes (1) et (2) sont à la page 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=2",
      "extrait": "G : consultation pour le médecin généraliste ou spécialiste de médecine générale (1) | 30,00 | 36,00 | 36,00 | 36,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-2-vg": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 2, tableau « Actes/consultations », colonnes Actes/consultations | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (la note (1) est à la page 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=2",
      "extrait": "VG : visite pour les médecins généralistes ou spécialiste de médecine générale (1) | 30,00 | 36,00 | 36,00 | 36,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-20-21-vrn": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Pages 20 et 21 (la ligne passe d’une page à l’autre : « soins spécifique de nuit… » et les montants en haut de la page 21), tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le renvoi « (3) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. », p. 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=20",
      "extrait": "VRN : majoration de permanence des soins spécifique de nuit 20 h-0 h/6 h-8 h en cas de visite dans le cadre de la régulation | 52,50 | 52,50 | 52,50 | (3)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-20-crn": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 20, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le renvoi « (3) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. », p. 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=20",
      "extrait": "CRN : majoration de permanence des soins spécifique de nuit 20 h-0 h/6 h-8 h en cas de consultation au cabinet dans le cadre de la régulation | 42,50 | 42,50 | 42,50 | (3)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-21-22-md": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Pages 21 et 22 (la ligne passe d’une page à l’autre : « l’article 14.2 de la NGAP) » en haut de la page 22), tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=21",
      "extrait": "MD : majoration de déplacement pour visite à domicile justifiée (prévue à l’article 14.2 de la NGAP) | 10,00 | 10,00 | 10,00 | 10,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-21-crd": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 21, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le renvoi « (3) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. », p. 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=21",
      "extrait": "CRD : majoration spécifique de permanence des soins de dimanche et jours fériés en cas de consultation au cabinet dans le cadre de la régulation | 26,50 | 26,50 | 26,50 | (3)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-21-crm": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 21, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le renvoi « (3) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. », p. 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=21",
      "extrait": "CRM : majoration spécifique de permanence des soins de milieu de nuit 0 h - 6 h en cas de consultation au cabinet dans le cadre de la régulation | 51,50 | 51,50 | 51,50 | (3)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-21-crs": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 21, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le renvoi « (3) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. », p. 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=21",
      "extrait": "CRS : majoration spécifique de permanence des soins de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de consultation dans le cadre de la régulation | 26,50 | 26,50 | 26,50 | (3)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-21-vrd": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 21, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le renvoi « (3) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. », p. 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=21",
      "extrait": "VRD : majoration spécifique de permanence des soins de dimanche et jours fériés en cas de visite dans le cadre de la régulation | 36,50 | 36,50 | 36,50 | (3)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-21-vrm": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 21, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le renvoi « (3) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. », p. 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=21",
      "extrait": "VRM : majoration spécifique de permanence des soins de milieu de nuit 0 h-6 h en cas de visite dans le cadre de la régulation | 66,00 | 66,00 | 66,00 | (3)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-21-vrs": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 21, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le renvoi « (3) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. », p. 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=21",
      "extrait": "VRS : majoration spécifique de permanence des soins de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de visite dans le cadre de la régulation | 36,50 | 36,50 | 36,50 | (3)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-22-23-f": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Pages 22 et 23 (la ligne passe d’une page à l’autre : « (prévue à l’article 14 de la NGAP) » et les montants en haut de la page 23 ; la note (4) est à la page 24), tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=22",
      "extrait": "F : majoration urgence de dimanche et jour férié (4) (prévue à l’article 14 de la NGAP) | 19,06 | 19,06 | 19,06 | 19,06",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-22-mdd": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 22, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=22",
      "extrait": "MDD : majoration de déplacement pour visite à domicile justifiée de dimanche et jour férié prévue à l’article 14.2 de la NGAP) | 29,10 | 29,10 | 29,10 | 29,10",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-22-mdi": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 22, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=22",
      "extrait": "MDI : majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP) de 00 h 00 à 06 H 00 | 50,00 | 50,00 | 50,00 | 50,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-22-mdm": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 22, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=22",
      "extrait": "MDM : majoration de déplacement pour visite à domicile justifiée en montagne | 15,00 | 15,00 | 15,00 | 15,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-22-mdn": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 22, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=22",
      "extrait": "MDN : majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP) de 20 H 00 à 00 H 00 et de 06 H 00 à 08 H 00 | 45,00 | 45,00 | 45,00 | 45,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-22-mm": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 22, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=22",
      "extrait": "MM : majoration de urgence de nuit de 00 h 00 à 06 H 00 : pour les médecins généralistes et les pédiatres (prévue à l’article 14 de la NGAP) | 40,00 | 40,00 | 40,00 | 40,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-22-mn": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 22, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=22",
      "extrait": "MN : majoration urgence de nuit de 20 H 00 à 00 H 00 et de 06 H 00 à 08 H 00 : pour les médecins généralistes et les pédiatres (prévue à l’article 14 de la NGAP) | 35,00 | 35,00 | 35,00 | 35,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-23-id": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 23, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=23",
      "extrait": "ID : indemnité forfaitaire de déplacement pour des actes effectués à domicile autre que la visite pour le médecin généraliste (prévue à l’article 13 de la NGAP) | 3,50 | 3,85 | 4,20 | 4,20",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-23-ik": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 23, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=23",
      "extrait": "IK : indemnité kilométrique en plaine (prévue à l’article 13 de la NGAP) | 0,61 | 0,75 | 0,80 | 0,80",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-23-ikm": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 23, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=23",
      "extrait": "IKM : indemnité kilométrique en montagne (prévue à l’article 13 de la NGAP) | 1,00 | 1,20 | 1,30 | 1,30",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-23-mu": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 23, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=23",
      "extrait": "MU : majoration d’urgence du médecin généraliste (prévue à l’article 14.1 de la NGAP) | 22,60 | 22,91 | 23,26 | 23,26",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-23-snp": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 23, tableau « Majorations/indemnités », titre « Tarifs en euros au 1er janvier 2026 » (p. 13), colonnes (sans intitulé) | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (la note (1) est à la page 24)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=23",
      "extrait": "SNP : majoration pour la prise en charge par un médecin correspondant non médecin traitant pour un patient adressé par le médecin régulateur du service d'accès aux soins (SAS) pour une prise en charge dans les 48 heures (1) (prévue à l’article 14.1.3 de la NGAP) | 15,00 | 15,00 | 15,00 | 15,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-24-note-4": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 24, note (4) des tableaux",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=24",
      "extrait": "(4) La majoration F s’applique à partir du samedi midi uniquement pour les consultations réalisées par le médecin généraliste de garde au cabinet. La majoration s’applique à partir du samedi midi pour la visite à domicile justifiée des spécialistes.",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-24-note-6": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 24, note (6) des tableaux",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=24",
      "extrait": "(6) Médecin en secteur à tarif opposable ou ayant adhéré à l’option pratique tarifaire.",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-24-notes-1-2": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 24, notes (1) et (2) des tableaux",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=24",
      "extrait": "(1) Médecin en secteur à tarif opposable ou ayant adhéré à l’option pratique tarifaire maîtrisée ou pour les médecins en secteur à honoraires différents en cas de respect du tarif opposable. (2) Médecin secteur 2 non optam en cas de non respect du tarif opposable (avec dépassement)",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-6-te2": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 6, tableau « Actes/consultations », colonnes Actes/consultations | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=6",
      "extrait": "TE2 : acte de téléexpertise d’un médecin ou d’une sage-femme sollicité par un autre professionnel de santé (prévu à l’article 14.9.4 de la NGAP) | 23,00 | 27,60 | 27,60 | 27,60",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-7-rqd": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 7, tableau « Actes/consultations », colonnes Actes/consultations | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (tableau sans titre d’unité)",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=7",
      "extrait": "RQD : acte de demande d’une téléexpertise par un professionnel de santé auprès d’un médecin ou d’une sage-femme (prévue à l’article 14.9.6 de la NGAP) | 10 | 12 | 12 | 12",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-8-vl": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 8, tableau « Actes/consultations », colonnes Actes/consultations | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=8",
      "extrait": "VL : consultation très complexe réalisée au domicile du patient (prévue à l’article 15.2.3 de la NGAP) | 60,00 | 72,00 | 72,00 | 72,00",
      "version": "2026-12-03"
    },
    "ameli-tarifs-mg-p-8-vsp": {
      "document": "ameli-tarifs-mg",
      "titreDocument": "Tarifs conventionnels des médecins généralistes et spécialistes (page d'ameli datée du 03 décembre 2026, enregistrée en PDF le 7 décembre 2026)",
      "localisation": "Page 8, tableau « Actes/consultations », colonnes Actes/consultations | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte",
      "adresse": "https://www.ameli.fr/medecin/exercice-liberal/facturation-remuneration/consultations-actes/tarifs/tarifs-conventionnels-medecins-generalistes-specialistes#page=8",
      "extrait": "VSP : consultation très complexe réalisée au domicile du patient pour soins palliatifs par le médecin traitant (prévue à l’article 15.2.3 de la NGAP) | 60,00 | 72,00 | 72,00 | 72,00",
      "version": "2026-12-03"
    },
    "jo-convention-2024-06-04-p-122-art-74-30": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 74 (la consultation de référence), cinquième alinéa et premier point de sa liste, page 122 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=122",
      "extrait": "Reconnaissant la spécificité des prises en charge de certaines spécialités en secteur à honoraires opposables et en secteur à honoraires différents adhérant aux dispositifs de pratique tarifaire maitrisée ou en secteur à honoraires différents lorsque la consultation ou la visite est facturée à tarif opposable, les partenaires conventionnels proposent de revaloriser, immédiatement sauf disposition contraire à l’issue du délai défini à l’article L. 162-14-1-1 du code de la sécurité sociale, leur tarif de la consultation de référence : La consultation de référence des médecins généralistes est revalorisée à 30€ ;",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-122-art-74-depassement": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 74 (la consultation de référence), quatrième alinéa, page 122 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=122",
      "extrait": "Pour les médecins de secteur 2 n’ayant pas adhérés au dispositif de pratique tarifaire maîtrisé, la cotation de la consultation de référence avec dépassement s’effectue sous la cotation C (ou V pour les visites) et CP pour les psychiatres et les neurologues. Pour les psychiatres, la prise en charge intensive continue d'un épisode de décompensation psychique définit à l’article 15.2.4 de la NGAP sera facturée avec la lettre-clé CP affectée du coefficient 0,8.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-122-art-74-reference": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 74 (la consultation de référence), troisième alinéa et sa liste, page 122 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=122",
      "extrait": "La facturation de la consultation de référence s’effectue sous les cotations suivantes pour les médecins exerçant en secteur à honoraires opposables et en secteur à honoraires différents adhérant aux dispositifs de pratique tarifaire maitrisée ou en secteur à honoraires différents lorsque la consultation ou la visite est facturée à tarif opposable : G (VG pour la visite) pour les médecins généralistes ; CNP (ou VNP pour la visite) pour les psychiatres et les neurologues ; CS (VS pour la visite) pour les médecins spécialistes des autres spécialités.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-126-art-78-1-mph-apa": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 78-1 (la consultation longue du médecin traitant), neuvième alinéa, page 126 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=126",
      "extrait": "Une consultation avec remplissage du dossier pour l’obtention de l’allocation personnalisée d’autonomie (APA) sans condition d’âge sera facturable par les médecins, quelle que soit leur spécialité, via la cotation de la majoration MPH définie à l’Article 15.9 – Consultations et majorations très complexes de la NGAP. Pour une même demande APA, la majoration MPH ne peut être facturée si une GL3 a été facturée.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-128-art-80-1-ikm": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 80-1 (les visites réalisées dans les zones de Montagne), deuxième alinéa, page 128 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=128",
      "extrait": "Par ailleurs, les tarifs des indemnités kilométriques prévue à l'article 13 de la NGAP en zone montagne sont revalorisés à 1€ en métropole le 1er janvier 2026.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-128-art-80-1-mdm": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 80-1 (les visites réalisées dans les zones de Montagne), premier alinéa, page 128 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=128",
      "extrait": "Afin de prendre en compte les spécificités territoriales, les partenaires conventionnels proposent la création d'une nouvelle majoration de déplacement MDM valorisée à 15€ le 1er janvier 2026, si l'un ou l'autre des domiciles du patient ou du cabinet du médecin se situe en zone montagne (au sens de la loi Montagne et de ses évolutions en vigueur).",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-128-art-80-3": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 80-3 (les visites réalisées dans la Collectivité territoriale de Corse), page 128 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=128",
      "extrait": "À titre dérogatoire, au regard des spécificités territoriales du territoire montagneux et insulaire présentant le caractère d'« île-montagne », les partenaires conviennent que l'ensemble du territoire de la Collectivité de Corse bénéficie des dispositions applicables aux communes relevant de la loi Montagne le 01 janvier 2026.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-134-135-art-87-4": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 87-4 (les exceptions au parcours de soins), page 134 et 135 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=134",
      "extrait": "Les patients relevant des situations suivantes sont exonérés du respect du parcours de soins coordonné : patients âgés de moins de 16 ans ; patients recourant à une spécialité en accès direct spécifique ; patients ne disposant pas de médecin traitant désigné ou dont le médecin traitant n’est pas disponible dans le délai compatible avec leur état de santé ; patients en situation d’urgence, telle que définie au 2° de l’article R. 160-6 du code de la sécurité sociale ; patients résidant en établissement pour personnes âgées dépendantes ou établissements accueillant ou accompagnant des personnes adultes handicapées, souvent éloignées de leur domicile initial ; patients écroués. Dans ces situations, le recours aux téléconsultations doit être organisé dans un cadre territorial par les communautés professionnelles territoriales de santé (CPTS), équipes de soins primaires (ESP), équipes de soins spécialisés (ESS), maisons de santé pluriprofessionnelles (MSP) du territoire ou une organisation territoriale de téléconsultation validée et référencée par la CPL.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-134-art-87-3": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 87-3 (principes conditionnant la prise en charge de la téléconsultation), premier alinéa et 1, page 134 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=134",
      "extrait": "Le respect cumulatif des principes prévus au présent article conditionne la prise en charge de la téléconsultation par l’Assurance maladie. 1. Le respect du parcours de soins coordonné Les téléconsultations s’organisent dans le respect du parcours de soins coordonné, tel que défini dans la présente convention. Ainsi, pour que la téléconsultation ouvre droit à la facturation à l’Assurance maladie, les patients en bénéficiant doivent être orientés initialement par leur médecin traitant dans les cas où ce n’est pas ce dernier qui la réalise.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-135-136-art-87-7": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 87-7 (l’encadrement de la pratique médicale en téléconsultation), deuxième et troisième alinéas, page 135 et 136 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=135",
      "extrait": "Les partenaires conventionnels s’accordent pour considérer un seuil maximal d’actes réalisés en téléconsultation à hauteur de 20% du volume d’activité globale conventionnée du médecin, sur une année civile. Pour les psychiatres, ce seuil est porté à 40%. N’entrent pas dans le champ de l’encadrement de l’activité réalisée à distance, les téléconsultations du médecin traitant auprès de sa patientèle médecin traitant, ni les téléexpertises.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-135-art-87-5": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 87-5 (exception au principe d’alternance), page 135 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=135",
      "extrait": "L’alternance nécessaire de consultation présentielle et téléconsultation ne s’applique pas dans le cas du recours à une téléconsultation via le service d’accès aux soins (SAS), ce dernier visant à répondre à une demande ponctuelle de soins non programmés.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-135-art-87-6": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 87-6 (exception au principe de territorialité), page 135 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=135",
      "extrait": "L’exigence du respect du principe de territorialité pour recourir à la téléconsultation ne s’applique pas : Pour les patients résidant dans les zones d’intervention prioritaire (ZIP) ; En l’absence d’organisation territoriale de télémédecine telle que prévue au X ; Pour les téléconsultations de médecine générale, pour les patients n’ayant pas de médecin traitant désigné. Ces conditions sont cumulatives. Par ailleurs, ce principe de territorialité ne s’applique pas pour les patients orientés par le régulateur du service d’accès aux soins (SAS) en cas d’échec d’une prise de rendez-vous en présentiel sur le territoire.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-172-annexe-1-art-1-meg": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne sous « Majorations liées à l’âge du patient », page 172 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=172",
      "extrait": "Majoration Enfant du médecin généraliste pour la prise en charge des enfants jusqu’à 6 ans : MEG (prévue à l’article 14.7 de la NGAP) | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-172-annexe-1-art-1-mop": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, dernière ligne de la page 172 (la suite du libellé, « (prévue à l’article 15.2.5 de la NGAP) », est en tête de la page 173, dans une cellule sans montant), page 172 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=172",
      "extrait": "Majoration personnes âgées du médecin non traitant : MOP | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-172-annexe-1-art-1-rqd": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (le titre « Article 1 Tarifs en vigueur en euros » est à la page 170), page 172 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=172",
      "extrait": "RQD : acte de demande d’une téléexpertise par un professionnel de santé auprès d’un médecin ou d’une sage-femme (prévue à l’article 14.9.6 de la NGAP) | 10 | 12 | 12 | 12",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-173-annexe-1-art-1-mcg": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne sous « Majorations de coordination dans le cadre du parcours de soins coordonnés (prévue dans la convention médicale) » (p. 173), page 173 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=173",
      "extrait": "Majoration de coordination généraliste : MCG | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-173-annexe-1-art-1-mrt": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 173 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=173",
      "extrait": "Majoration du médecin traitant pour la consultation réalisée en urgence sur demande du centre de régulation médicale des urgences : MRT (prévue dans la convention médicale) | 15,00 | 15,00 | 15,00 | 15,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-174-annexe-1-art-1-mic": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 174 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=174",
      "extrait": "Majoration pour une consultation longue et complexe par le médecin traitant d’un patient insuffisant cardiaque après hospitalisation pour décompensation cardiaque : MIC (prévue à l’article 15.5 de la NGAP) | 23,00 | 27,60 | 27,60 | 27,60",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-174-annexe-1-art-1-msh": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 174 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=174",
      "extrait": "Majoration pour la consultation de suivi de sortie d’hospitalisation de court séjour des patients à forte comorbidité par le médecin traitant : MSH (prévue à l’article 15.6 de la NGAP) | 23,00 | 27,60 | 27,60 | 27,60",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-176-annexe-1-art-1-vl": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 176 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=176",
      "extrait": "Consultation très complexe réalisée au domicile du patient : VL (prévue à l’article 15.2.3 de la NGAP) | 60,00 | 72,00 | 72,00 | 72,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-176-annexe-1-art-1-vsp": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 176 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=176",
      "extrait": "Consultation très complexe réalisée au domicile du patient pour soins palliatifs par le médecin traitant : VSP (prévue à l’article 15.2.3 de la NGAP) | 60,00 | 72,00 | 72,00 | 72,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-177-annexe-1-art-1-mis": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne sous l’en-tête « Majorations très complexes MIS, PIV, MAV, MPB, MMM, CPM, IGR, MIA (prévue à l’article 15.9 de la NGAP)… », page 177 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=177",
      "extrait": "Majoration pour consultation initiale d’information du patient et de mise en place d’une stratégie thérapeutique pour les patients atteints de cancer ou de pathologie neurologique grave ou neurodégénérative ou d’un trouble du neuro-développement : MIS | 30,00 | 30,00 | 30,00 | 30,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-177-annexe-1-art-1-mtx": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne d’en-tête d’un groupe (sans montant), page 177 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=177",
      "extrait": "Majorations très complexes MIS, PIV, MAV, MPB, MMM, CPM, IGR, MIA (prévue à l’article 15.9 de la NGAP) Pour des raisons de confidentialité, l’acte est facturé aux organismes d’Assurance maladie sous le code prestation agrégé MTX",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-177-annexe-1-art-1-piv": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne sous l’en-tête « Majorations très complexes MIS, PIV, MAV, MPB, MMM, CPM, IGR, MIA (prévue à l’article 15.9 de la NGAP)… », page 177 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=177",
      "extrait": "Majoration pour consultation initiale d’information et organisation de la prise en charge en cas d’infection par le VIH : PIV | 30,00 | 30,00 | 30,00 | 30,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-178-annexe-1-art-1-pdsa": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne d’en-tête d’un groupe, sans montant (la suite du groupe est à la page 179) (le renvoi « (1) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. »), page 178 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=178",
      "extrait": "Tarif des majorations de permanence des soins dans le cadre de la régulation (1) (prévue dans la convention médicale) | (1)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-179-annexe-1-art-1-crd": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne du groupe « Tarif des majorations de permanence des soins dans le cadre de la régulation (1) (prévue dans la convention médicale) » (p. 178) (le renvoi « (1) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. »), page 179 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=179",
      "extrait": "Majoration spécifique de dimanche et jours fériés en cas de consultation au cabinet : CRD | 26,50 | 26,50 | 26,50 | (1)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-179-annexe-1-art-1-crm": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne du groupe « Tarif des majorations de permanence des soins dans le cadre de la régulation (1) (prévue dans la convention médicale) » (p. 178) (le renvoi « (1) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. »), page 179 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=179",
      "extrait": "Majoration spécifique de milieu de nuit 0h-6h en cas de consultation au cabinet : CRM | 51,50 | 51,50 | 51,50 | (1)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-179-annexe-1-art-1-crn": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne du groupe « Tarif des majorations de permanence des soins dans le cadre de la régulation (1) (prévue dans la convention médicale) » (p. 178) (le renvoi « (1) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. »), page 179 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=179",
      "extrait": "Majoration spécifique de nuit 20h-0h/6h-8h en cas de consultation au cabinet : CRN | 42,50 | 42,50 | 42,50 | (1)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-179-annexe-1-art-1-f": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (la note (3) est à la page 180), page 179 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=179",
      "extrait": "Majoration de dimanche et jour férié : F (3) (prévue à l’article 14 de la NGAP) | 19,06 | 19,06 | 19,06 | 19,06",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-179-annexe-1-art-1-md": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 179 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=179",
      "extrait": "Majoration de déplacement pour visite à domicile justifiée : MD (prévue à l’article 14.2 de la NGAP) | 10,00 | 10,00 | 10,00 | 10,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-179-annexe-1-art-1-mm": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne sous « Majoration pour actes la nuit et le dimanche (prévue à l’article 14 de la NGAP) » (après la reprise des intitulés de colonnes), page 179 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=179",
      "extrait": "- Majoration de nuit de 00h00 à 06H00 : MM pour les médecins généralistes et les pédiatres | 40,00 | 40,00 | 40,00 | 40,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-179-annexe-1-art-1-mn": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne sous « Majoration pour actes la nuit et le dimanche (prévue à l’article 14 de la NGAP) », page 179 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=179",
      "extrait": "- Majoration de nuit de 20H00 à 00H00 et de 06H00 à 08H00 : MN pour les médecins généralistes et les pédiatres | 35,00 | 35,00 | 35,00 | 35,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-179-annexe-1-art-1-nuit-dimanche": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne d’en-tête d’un groupe, sans montant, page 179 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=179",
      "extrait": "Majoration pour actes la nuit et le dimanche (prévue à l’article 14 de la NGAP)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-18-19-art-18-3": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 18-3 (les médecins assimilés au médecin traitant), page 18 et 19 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=18",
      "extrait": "Lorsque le médecin traitant désigné est indisponible, les partenaires conventionnels estiment que peuvent être considérés, dans le cadre du parcours de soins, comme médecin traitant : le médecin remplaçant qui assure, pour la continuité des soins, la prise en charge du patient ; tout médecin de même spécialité exerçant au sein d'un même cabinet médical ou d’une maison de santé pluriprofessionnelle, dès lors qu’ils se sont enregistrés auprès de l’organisme d’Assurance maladie comme exerçant dans ce cadre.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-18-art-18-2": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 18-2 (les modalités de choix du médecin traitant), quatrième alinéa, page 18 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=18",
      "extrait": "L'assuré peut changer à tout moment de médecin traitant. La date de modification correspond à la date de signature du formulaire.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-18-art-18-2-declaration": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 18-2 (les modalités de choix du médecin traitant), troisième alinéa, deux premières phrases, page 18 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=18",
      "extrait": "L’Assurance maladie a mis en œuvre une procédure simple pour permettre aux assurés de choisir leur médecin traitant : elle se formalise par une déclaration en ligne remplie par le médecin avec l’accord du patient ou l’établissement d’un document \"Déclaration de choix du médecin traitant\", cosigné par l’assuré ou son représentant et le médecin. Cette déclaration s’effectue obligatoirement lors d’une consultation physique, elle ne peut pas être réalisée en téléconsultation.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-180-annexe-1-art-1-id": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 180 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=180",
      "extrait": "Valeur de l’indemnité forfaitaire de déplacement pour des actes effectués à domicile autre que la visite pour le médecin généraliste : ID (prévue à l’article 13 de la NGAP) | 3,50 | 3,85 | 4,20 | 4,20",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-180-annexe-1-art-1-ik-plaine": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne « - plaine » sous « Valeur de l’indemnité kilométrique : IK (prévue à l’article 13 de la NGAP) : », page 180 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=180",
      "extrait": "- plaine | 0,61 | 0,67 | 0,73 | 0,73",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-180-annexe-1-art-1-mu": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 180 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=180",
      "extrait": "Majoration d’urgence du médecin généraliste : MU (prévue à l’article 14.1 de la NGAP) | 22,60 | 22,91 | 23,26 | 23,26",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-180-annexe-1-art-1-note-3": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), note (3) sous le tableau, page 180 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=180",
      "extrait": "(3) La majoration F s’applique à partir du samedi midi uniquement pour les consultations réalisées par le médecin généraliste de garde au cabinet. La majoration s’applique à partir du samedi midi pour la visite à domicile justifiée des spécialistes.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-180-annexe-1-art-1-snp": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 1 « Tarifs en vigueur en euros » (p. 170), tableau, colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (l’astérisque après « 48 heures » ne renvoie à aucune note de la page), page 180 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=180",
      "extrait": "Majoration SNP pour la prise en charge par un médecin correspondant non médecin traitant pour un patient adressé par le médecin régulateur du Service d'accès aux soins (SAS) pour une prise en charge dans les 48 heures* (prévue à l’article Article 14.1.3 de la NGAP) | 15,00 | 15,00 | 15,00 | 15,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-181-annexe-1-art-2-g-vg": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), premier tableau (« Les mesures tarifaires ci-après entre en vigueur sous réserve de la modification de la liste des actes et prestations… »), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne « pour les médecins généralistes : G ou VG » sous « Consultation au cabinet ou visite au domicile pour les secteur 1 et secteur 2 ayant adhéré à l’OPTAM/OPTAM- ACO, ou n’ayant pas adhéré à l’ OPTAM/OPTAM-ACO dans le cas du respect des tarifs opposables (prévue à l’article 2.1 et 15 de la NGAP) », page 181 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=181",
      "extrait": "pour les médecins généralistes : G ou VG | 30,00 | 36,00 | 36,00 | 36,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-183-184-annexe-1-art-2-she": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), premier tableau (« Les mesures tarifaires ci-après entre en vigueur sous réserve de la modification de la liste des actes et prestations… »), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne qui commence en bas de la page 183 et finit en haut de la page 184 (« SNP ou MRT: SHE » et les montants), page 183 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=183",
      "extrait": "Majoration pour prise en charge du patient entre 19h et 21h sur demande de la régulation SAS en sus de la cotation SNP ou MRT: SHE | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-184-annexe-1-art-2-mhp": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), premier tableau (« Les mesures tarifaires ci-après entre en vigueur sous réserve de la modification de la liste des actes et prestations… »), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 184 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=184",
      "extrait": "Majoration dimanche et nuit hors urgence : MHP | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-187-annexe-1-art-2-1er-janvier-2026": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), phrase qui ouvre le tableau des mesures du 1er janvier 2026, page 187 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=187",
      "extrait": "Les mesures tarifaires ci-après entre en vigueur le 1 janvier 2026 sous réserve de la modification de la liste des actes et prestations définies à l’article L. 162-1-7 du code de la sécurité sociale :",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-187-annexe-1-art-2-mcu": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 187 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=187",
      "extrait": "Majoration du médecin correspondant hors psychiatre sollicité par le médecin traitant dans les 4 jours ouvrés : MCU (prévue dans la convention médicale) | 15,00 | 15,00 | 15,00 | 15,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-187-annexe-1-art-2-mut": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 187 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=187",
      "extrait": "Majoration d’urgence du médecin traitant pour adressage vers le médecin correspondant dans les 4 jours ouvrés : MUT (prévue dans la convention médicale) | 5,00 | 5,00 | 5,00 | 5,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-187-annexe-1-art-2-pdsa": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne d’en-tête d’un groupe, sans montant (le renvoi « (1) » est dans l’intitulé ; la suite du groupe est à la page 188), page 187 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=187",
      "extrait": "Tarif des majorations de permanence des soins dans le cadre de la régulation (1) (prévues à l’article 10 et à l’annexe 9 de la convention médicale)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-187-annexe-1-art-2-te2": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 187 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=187",
      "extrait": "Acte de téléexpertise d’un médecin ou d’une sage-femme sollicité par un autre professionnel de santé : TE2 (prévu à l’article 14.9.4 de la NGAP et à l’article 28.6.2.3 de la convention) | 23,00 | 27,60 | 27,60 | 27,60",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-ik-plaine": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne « - plaine » sous « Valeur de l’indemnité kilométrique : IK (prévue à l’article 13 de la NGAP) : », page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "- plaine | 0,61 | 0,75 | 0,80 | 0,80",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-ikm": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne « - montagne IKM » sous « Valeur de l’indemnité kilométrique : IK (prévue à l’article 13 de la NGAP) : », page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "- montagne IKM | 1,00 | 1,20 | 1,30 | 1,30",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdd": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte (la note (2) est sous le tableau), page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "Majoration de déplacement pour visite à domicile justifiée de dimanche et jour férié MDD (2) prévue à l’article 14.2 de la NGAP) | 29,10 | 29,10 | 29,10 | 29,10",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdi": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne sous « Majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP) », page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "- de 00h00 à 06H00 : MDI | 50,00 | 50,00 | 50,00 | 50,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdm": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "Majoration de déplacement pour visite à domicile justifiée en montagne : MDM | 15,00 | 15,00 | 15,00 | 15,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdn": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne sous « Majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP) », page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "- de 20H00 à 00H00 et de 06H00 à 08H00 : MDN | 45,00 | 45,00 | 45,00 | 45,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-mdn-mdi-entete": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne d’en-tête d’un groupe, sans montant, page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "Majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-mvr": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "Majoration Visite rapide - médecin intervient au domicile du patient dans les 24 heures suivant l’appel de la régulation du SAS : MVR | 10,00 | 10,00 | 10,00 | 10,00",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), note (2) sous le tableau des mesures du 1er janvier 2026, page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "(2) La majoration MDD s’applique à partir du samedi midi pour la visite à domicile justifiée",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrd": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne du groupe « Tarif des majorations de permanence des soins dans le cadre de la régulation (1) » (p. 187) (le renvoi « (1) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. »), page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "VRD Majoration spécifique de dimanche et jours fériés en cas de visite | 36,50 | 36,50 | 36,50 | (1)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrm": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne du groupe « Tarif des majorations de permanence des soins dans le cadre de la régulation (1) » (p. 187) (le renvoi « (1) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. »), page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "VRM Majoration spécifique de milieu de nuit 0h-6h en cas de visite | 66,00 | 66,00 | 66,00 | (1)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrn": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne du groupe « Tarif des majorations de permanence des soins dans le cadre de la régulation (1) » (p. 187) (le renvoi « (1) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. »), page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "VRN Majoration spécifique de nuit 20h-0h/6h-8h en cas de visite | 52,50 | 52,50 | 52,50 | (1)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-188-annexe-1-art-2-vrs": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Annexe 1 - Tarif, article 2 « Nouveaux tarifs en euros » (p. 181), tableau des « mesures tarifaires ci-après » qui entrent « en vigueur le 1 janvier 2026 » (p. 187), colonnes Actes | Métropole | Guadeloupe Martinique | Guyane Réunion | Mayotte, ligne du groupe « Tarif des majorations de permanence des soins dans le cadre de la régulation (1) » (p. 187) (le renvoi « (1) » de la colonne Mayotte : « Le dispositif de permanence des soins ambulatoire conventionnel n’est pas appliqué à Mayotte. »), page 188 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=188",
      "extrait": "VRS Majoration spécifique de samedi, lundi veille de jour férié et vendredi lendemain de jour férié | 36,50 | 36,50 | 36,50 | (1)",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-77-art-49-2-limite": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 49-2 (la prise en charge des soins non programmés dans le cadre du SAS), alinéa « Le nombre de majorations SNP facturées… », page 77 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=77",
      "extrait": "Le nombre de majorations SNP facturées suite à régulation du SAS est limité à 20 par semaine et par médecin.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-77-art-49-2-mvr": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 49-2 (la prise en charge des soins non programmés dans le cadre du SAS), « Valorisation des visites réalisées dans un délai court après la demande du SAS », page 77 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=77",
      "extrait": "Lorsque le médecin intervient au domicile du patient dans les 24 heures suivant l’appel de la régulation du SAS, il peut facturer une nouvelle majoration « MVR » de 10 euros à compter du 1er janvier 2026. Cette majoration est applicable lorsque la visite est facturée à tarif opposable, et cumulable avec les majorations spécifiques mentionnées ci-dessus.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-77-art-49-2-she": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 49-2 (la prise en charge des soins non programmés dans le cadre du SAS), alinéa « Lorsque le médecin accepte de prendre en charge le patient entre 19h et 21h sur demande de la régulation SAS… », page 77 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=77",
      "extrait": "Lorsque le médecin accepte de prendre en charge le patient entre 19h et 21h sur demande de la régulation SAS, il peut facturer en sus de la cotation SNP, une nouvelle majoration « SHE » de 5 euros.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-77-art-49-4-mrt": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 49-4 (l’accès aux soins non programmés en dehors de la régulation du SAS), « Les consultations réalisées en urgence par le médecin traitant en réponse à une demande du centre de régulation des appels dans le cadre de l’aide médicale urgente », premier alinéa, page 77 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=77",
      "extrait": "La majoration d’un montant de 15 euros dénommée MRT (majoration médecin traitant régulation) valorise la consultation réalisée en urgence par le médecin traitant, quel que soit son secteur d’exercice, pour l’un de ses patients, dans les 48 heures suivant la demande du centre de régulation médicale des urgences pendant les horaires habituels de ses consultations. Le médecin doit pouvoir attester d’avoir été appelé par la régulation médicale.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-77-art-49-4-mrt-non-cumul": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 49-4 (l’accès aux soins non programmés en dehors de la régulation du SAS), « Les consultations réalisées en urgence par le médecin traitant en réponse à une demande du centre de régulation des appels dans le cadre de l’aide médicale urgente », deuxième et troisième alinéas, page 77 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=77",
      "extrait": "Cette majoration peut être facturée uniquement en cas de respect des tarifs opposables et n’est pas cumulable avec les autres majorations qui peuvent exister dans le cadre de la permanence des soins. Lorsque le médecin accepte de prendre en charge le patient entre 19h et 21h sur demande de la régulation médicale, il peut facturer en sus de la cotation MRT, une nouvelle majoration « SHE » de 5 euros.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-78-art-49-4-mcu": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 49-4 (l’accès aux soins non programmés en dehors de la régulation du SAS), alinéa « À compter du 1er janvier 2026, la consultation réalisée dans les 4 jours ouvrés… », page 78 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=78",
      "extrait": "À compter du 1er janvier 2026, la consultation réalisée dans les 4 jours ouvrés par le médecin correspondant sollicité par le médecin traitant, le médecin urgentiste exerçant au sein d’un service d’urgence autorisé ou le médecin régulateur du Centre 15 est valorisée par la majoration spécifique dénommée MCU (Majoration Correspondant Urgence). Ce même délai s’applique à la consultation du psychiatre MCY prévue à l’article 15.2.4 de la NGAP.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-78-art-49-4-mut": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 49-4 (l’accès aux soins non programmés en dehors de la régulation du SAS), alinéa « À compter du 1er janvier 2026, la consultation du médecin traitant… », page 78 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=78",
      "extrait": "À compter du 1er janvier 2026, la consultation du médecin traitant adressant le patient à un autre spécialiste pour une intervention dans les 4 jours ouvrés est valorisée par la majoration spécifique, dénommée MUT (Majoration d’Urgence du médecin Traitant).",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-78-art-50-1-cahier": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 50-1 (les soins non programmés et régulés en période de PDSA), deuxième alinéa, page 78 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=78",
      "extrait": "Les principes d’organisation du dispositif de permanence des soins ambulatoire sont déterminées dans les cahiers des charges de la permanence des soins ambulatoire arrêtés par les directeurs généraux des ARS.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-78-art-50-1-pdsa": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 50-1 (les soins non programmés et régulés en période de PDSA), premier alinéa, page 78 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=78",
      "extrait": "L’accès aux soins doit être garanti aux patients en dehors des heures ouvrables ou lors des jours non travaillés, pour les besoins de soins définis par les pouvoirs publics dans le cadre de la permanence des soins ambulatoire définie aux articles R. 6315-1 et suivants du code de la santé publique.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-79-art-50-1-dispense": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 50-1 (les soins non programmés et régulés en période de PDSA), dernier alinéa, page 79 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=79",
      "extrait": "Les assurés bénéficient, pour les actes réalisés dans le cadre de la permanence des soins régulée, d’une dispense d’avance des frais.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-80-art-50-2-mhp": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 50-2 (les soins non programmés aux horaires de PDSA, hors régulation), premier alinéa, page 80 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=80",
      "extrait": "Les consultations et visites non régulées, réalisées aux horaires de PDSA, bénéficient d’une majoration de 5 euros (MHP) sous réserve que ces actes soient facturés aux tarifs opposables. Cette majoration n’est pas cumulable avec les majorations de PDSA pour les actes régulés mentionnées au précédent article et pour les actes aux horaires PDSA non régulés visées aux articles 14 et 14.2 de la NGAP.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-80-art-50-2-teleconsultation": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 50-2 (les soins non programmés aux horaires de PDSA, hors régulation), « En cas d’urgence justifiée par l’état du malade », troisième alinéa, page 80 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=80",
      "extrait": "Au regard de la définition de l’urgence ci-dessus, de facto, ces majorations ne sont pas facturables dans le cadre d’une téléconsultation.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-80-art-50-2-urgence": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 50-2 (les soins non programmés aux horaires de PDSA, hors régulation), « En cas d’urgence justifiée par l’état du malade », premier alinéa, page 80 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=80",
      "extrait": "Lorsque le médecin intervient pour un patient en situation d’urgence, correspondant à une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme et nécessitant la mobilisation rapide des ressources humaines et matérielles, il peut bénéficier de majorations visées à l’article 14 et 14.2 de la NGAP.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-81-art-50-3": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 50-3 (les consultations à domicile en période de permanence des soins ambulatoire (PDSA)), premier alinéa, page 81 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=81",
      "extrait": "Afin de soutenir la réalisation de consultations à domicile (après régulation ou non) le tarif des visites aux horaires de PDSA est revalorisé de 6,50 euros le 1er janvier 2026 lorsqu’elles sont facturées à tarif opposable.",
      "version": "2024-06-04"
    },
    "jo-convention-2024-06-04-p-9-art-10-4": {
      "document": "jo-convention-2024-06-04",
      "titreDocument": "Convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie, conclue le 4 juin 2024, avec ses annexes (annexe de l'arrêté du 20 juin 2024, publiée en image : extrait authentifié du JORF n° 0145 du 21 juin 2024, en PDF)",
      "localisation": "Convention, article 10-4 (les remplaçants), « Le médecin remplaçant », deuxième et troisième alinéas, page 9 du fichier (le Journal officiel imprime « Texte 22 sur 110 », sans numéro de page)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049757919#page=9",
      "extrait": "Il adopte la situation du remplacé au regard des droits et obligations qui découlent de la présente convention, à l'exception du droit permanent à dépassement (DP) et de l’aide conventionnelle maternité, paternité, adoption. En conséquence, le médecin remplaçant ne peut remplacer, dans le cadre conventionnel, un médecin déconventionné. Son activité est assimilée à celle du médecin remplacé au regard de la facturation à l’Assurance maladie.",
      "version": "2024-06-04"
    },
    "jo-decision-uncam-2024-01-15-art-5-iii": {
      "document": "jo-decision-uncam-2024-01-15",
      "titreDocument": "Décision du 15 janvier 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 5, III (article 15.2.3 des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000048998861",
      "extrait": "III. - A l'article 15.2.3 des dispositions générales de la NGAP, l'alinéa suivant est ajouté : « La visite très complexe n'ouvre pas droit aux majorations pédiatriques (article 14.6 de la NGAP) et à la majoration pour la prise en charge des enfants jusqu'à 6 ans par le médecin généraliste (article 14.7 de la NGAP). »",
      "version": "2024-01-15"
    },
    "jo-decision-uncam-2024-10-29-art-5-iv-10": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 5, IV (article III-3, paragraphe A, point 10, du livre III)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685631",
      "extrait": "« 10. Pour les médecins gynécologues médicaux et obstétricaux et les médecins généralistes, le cumul à 100 % des honoraires des actes suivants avec ceux de la consultation de référence ou coordonnée à tarif opposable : « JKLD001 : Pose d'un dispositif intra-utérin ; « JKKD001 : Changement d'un dispositif intra-utérin ; « JKGD001 : Ablation d'un dispositif intra-utérin par un matériel intra-utérin de préhension, par voie vaginale ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-5-iv-11": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 5, IV (article III-3, paragraphe A, point 11, du livre III)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685631",
      "extrait": "« 11. Le cumul à 100 % des honoraires de l'acte de mesure de la capacité vitale lente et de l'expiration forcée, avec enregistrement [Spirométrie standard] (GLQP012) avec ceux de la consultation de référence ou coordonnée à tarif opposable pour les pneumologues et les médecins généralistes, dans le cadre du dépistage de la BPCO pour des patients à risque. « Le patient doit avoir plus de 40 ans, consommer plus de 20 paquets de cigarettes par an et avoir été détecté à risque dans le questionnaire dépistage BPCO de la HAS. Le médecin doit avoir suivi une formation spécifique à la spirométrie. Un seul cumul avec une consultation est facturable par an par patient ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-5-iv-9": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 5, IV (article III-3, paragraphe A, point 9, du livre III)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685631",
      "extrait": "« 9. Pour les médecins rhumatologues, les médecins généralistes et les médecins spécialistes en médecine physique et de réadaptation, le cumul à 100 % des honoraires des actes suivants avec ceux de la consultation de référence ou coordonnée à tarif opposable : « LHLB001 : Infiltration thérapeutique d'articulation vertébrale postérieure, par voie transcutanée sans guidage ; « MZJB001 : Evacuation de collection articulaire du membre supérieur, par voie transcutanée sans guidage ; « MZHB002 : Ponction ou cytoponction d'une articulation du membre supérieur, par voie transcutanée sans guidage ; « MZLB001 : Injection thérapeutique d'agent pharmacologique dans une articulation ou une bourse séreuse du membre supérieur, par voie transcutanée sans guidage ; « NZJB001 : Evacuation de collection articulaire du membre inférieur, par voie transcutanée sans guidage ; « NZHB002 : Ponction ou cytoponction d'une articulation du membre inférieur, par voie transcutanée sans guidage ; « NZLB001 : Injection thérapeutique d'agent pharmacologique dans une articulation ou une bourse séreuse du membre inférieur, par voie transcutanée sans guidage ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-6-ii-cod-cob": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 6, II, b (annexe 2 de la NGAP, lettres-clés)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685632",
      "extrait": "« COD : Examens obligatoires de l'enfant de 0 à moins de 6 ans pour le médecin généraliste exerçant en secteur à tarif opposable ou ayant adhéré à l'option pratique tarifaire maîtrisée ou pour les médecins en secteur à honoraires différents en cas de respect du tarif opposable. « COB : Examens obligatoires de l'enfant de 6 ans et plus pour le médecin généraliste exerçant en secteur à tarif opposable ou ayant adhéré à l'option pratique tarifaire maîtrisée ou pour les médecins en secteur à honoraires différents en cas de respect du tarif opposable.",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-6-ii-d": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 6, II, d",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685632",
      "extrait": "d) Les lettres-clés susmentionnées au II dont les codes sont : « GL1 », « GL2 » et « GL3 » seront effectives au 1er janvier 2026 ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-6-ii-g-vg": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 6, II, b (annexe 2 de la NGAP, lettres-clés)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685632",
      "extrait": "« G : consultation au cabinet du médecin généraliste. « VG : visite au domicile du patient du médecin généraliste.",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-6-ii-gl": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 6, II, b (annexe 2 de la NGAP, lettres-clés)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685632",
      "extrait": "« GL1 : Consultation de sortie d'hospitalisation. « GL2 : Consultation de déprescription de patients hyperpolymédiqués. « GL3 : Consultation d'orientation vers un parcours médico-social » ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-i": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, I (article 2 bis des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "« Art. 2 bis. - Majorations de coordination Dans le cadre du parcours de soins coordonnés (consultations à la demande du médecin traitant pour des soins itératifs, consultations de médecin en accès spécifique, consultations à la demande du médecin correspondant) le médecin qui procède à un retour d'information vers le médecin traitant facture en sus de la consultation une majoration de coordination : - MCS pour le médecin spécialiste correspondant ; - MCC pour le cardiologue en cumul avec la CSC ; - MCG pour le médecin généraliste. Ces majorations sont ouvertes uniquement aux médecins exerçant en secteur à honoraires opposables, par les praticiens ayant adhéré aux dispositifs de pratique tarifaire maîtrisée tels que définis dans la convention médicale en vigueur et par les médecins exerçant dans le secteur à honoraires différents ou titulaires du droit permanent à dépassement lorsqu'ils pratiquent les tarifs opposables. Par dérogation pour un enfant de moins de 16 ans et en l'absence de médecin traitant la MCS et la MCC sont facturables. La majoration de coordination ne peut pas se cumuler avec la facturation d'un dépassement autorisé (DA) prévu par la convention médicale en vigueur. »",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-ii": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, II (article 14 des dispositions générales de la NGAP, premier paragraphe)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "II. - Le premier paragraphe de l'article 14 est modifié et rédigé de la manière suivante : « Lorsque le médecin intervient pour un patient en situation d'urgence, correspondant à une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme et nécessitant la mobilisation rapide de ressources humaines et matérielles, et pour les autres professions en cas d'urgence justifiée par l'état du malade, les actes effectués la nuit ou le dimanche et jours fériés, donnent lieu, en plus des honoraires normaux et, le cas échéant, de l'indemnité de déplacement, à une majoration. »",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-iii-14-1-5": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, III (article 14.1.5 des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "III. - A compter du 1er janvier 2026, après l'article 14.1.4, les articles suivants sont insérés : « Art. 14.1.5. - Majoration pour la visite réalisée au domicile du patient dans les 24 heures suivant l'appel de la régulation du SAS. Lorsque le médecin intervient au domicile du patient dans les 24 heures suivant l'appel de la régulation du SAS, il facture la majoration “MVR”. Cette majoration est applicable lorsque la visite est facturée à tarif opposable, et cumulable avec les majorations SNP, SHE et le code prestation MCY.",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-iii-14-1-6": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, III (article 14.1.6 des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "« Art. 14.1.6. - Majoration des consultations en cas d'intervention sur demande du médecin correspondant dans les 4 jours ouvrés. La consultation du médecin traitant adressant le patient à un autre spécialiste pour une intervention dans les 4 jours ouvrés est valorisée par la majoration MUT. La consultation réalisée dans les 4 jours ouvrés par le médecin correspondant sollicité par le médecin traitant, le médecin urgentiste exerçant au sein d'un service d'urgence autorisé ou le médecin régulateur du Centre 15 est valorisée par la majoration MCU. Les majorations ne sont pas cumulables avec les autres majorations applicables dans le cadre de la permanence des soins (article 22-3). Ces majorations ne peuvent être facturées qu'en cas de respect des tarifs opposables. »",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-ix": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, IX (article 15.2.3 des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "IX. - A l'article 15.2.3, l'avant dernier paragraphe est modifié comme suit : « La visite très complexe est facturable par le code prestation VL ne se cumule pas avec la facturation d'une majoration de coordination au sens de l'article 2 bis. »",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-vii-b": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, VII, b (article 14.9 des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "b) Après les mots : « sont dénommées COE. », il est inséré les deux alinéas suivants : « Pour les autres examens obligatoires de l'enfant mentionnés à l'article R. 2132-1 et les médecins exerçant en secteur à tarif opposable ou ayant adhéré à l'option pratique tarifaire maîtrisée ou pour les médecins en secteur à honoraires différents en cas de respect du tarif opposable, le médecin généraliste facture le code COD pour les enfants de moins de 6 ans, COB pour les enfants à partir de 6 ans ; le pédiatre facture le code COH pour les enfants de moins de 2 ans, COK pour les enfants de 2 à moins de 6 ans et COG pour les enfants à partir de 6 ans. Pour les médecins en secteur 2 non OPTAM avec dépassements, le médecin généraliste facture COV pour les moins de 6 ans et COA pour les enfants plus âgés ; le pédiatre facture COJ pour les moins de 2 ans et COA pour les enfants plus âgés. » ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-viii": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, VIII (article 15.2 des dispositions générales de la NGAP, premier alinéa)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "VIII. - Après l'article 15.1 est inséré l'article suivant qui sera applicable au 1er janvier 2026 : « Art. 15.2. - La consultation longue du médecin traitant de la personne âgée de plus de 80 ans. Les consultations longues du médecin traitant GL1, GL2 et GL3 sont facturables au tarif opposable, chacune une fois par patient de plus de 80 ans et par an.",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-viii-a": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, VIII (article 15.2, a : GL1)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "a) La consultation longue de sortie d'hospitalisation : Le médecin traitant facture une consultation dénommée GL1 lorsqu'il réalise une consultation dans les 45 jours après la sortie d'une hospitalisation de son patient de plus de 80 ans. Au cours de cette consultation, le médecin traitant met en œuvre toute action permettant d'éviter une réhospitalisation : - il évalue l'état médical du patient et son autonomie dans son contexte familial et social ; - il évalue le niveau d'information du patient et sa compréhension de la pathologie, de l'observance des traitements et des bilans nécessaires, de la reconnaissance des signes d'alarme ; - il réévalue l'efficacité et la tolérance du traitement ; - il veille à l'adéquation entre les besoins du patient et les moyens mis en place ; - il renseigne le dossier médical du patient. Pour une même hospitalisation une seule cotation GL1 ou MIC ou MSH (articles 15.2 et 15.5) peut être facturée.",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-viii-b": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, VIII (article 15.2, b : GL2)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "b) La consultation longue de déprescription de patients hyperpolymédiqués : Le médecin traitant facture une consultation dénommée GL2 lorsqu'il réalise une consultation longue de déprescription pour son patient de plus de 80 ans ayant au moins 10 lignes de traitements médicamenteux. Cette consultation s'appuie sur un bilan de médication réalisé en pharmacie sur prescription du médecin traitant ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-viii-c": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, VIII (article 15.2, c : GL3)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "c) La consultation longue d'orientation vers un parcours médico-social : Le médecin traitant facture une consultation dénommée GL3 lorsqu'il réalise une consultation avec remplissage du dossier pour l'obtention de l'allocation personnalisée d'autonomie (APA) pour un patient de plus de 80 ans. Pour un même patient une seule cotation GL3 ou MPH (articles 15.2 et 15.9) peut être facturée. »",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-xiv-b": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, XIV, b (article 15.9 a des dispositions générales de la NGAP, MPH)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "b) A compter du 1er janvier 2026, l'alinéa relatif à « la consultation très complexe dans le cadre de l'amélioration de la prise en charge des personnes avec handicap : MPH » est ainsi modifiée : - la dernière phrase du premier alinéa est remplacée comme suit : « Elle est facturable dans les trois contextes suivants (1), (2) et (3). » ; - il est ajouté un point 3 ainsi rédigé : « 3) Remplissage du dossier pour l'obtention de l'allocation personnalisée d'autonomie (APA) La MPH est facturable une seule fois par patient au titre du remplissage du dossier pour l'obtention de l'APA. Pour un même patient une seule cotation MPH ou GL3 (article 15-2) peut être facturée. » ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-xix-22-2": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, XIX, a (article 22-2 des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "« Art. 22-2. - Majoration pour les consultations réalisées en urgence par le médecin traitant en réponse à une demande du centre de régulation des appels dans le cadre de l'aide médicale urgente. La consultation réalisée en urgence par le médecin traitant du patient dans les 48 heures suivant la demande du centre de régulation médicale des urgences pendant les horaires habituels de ses consultations est cumulable avec la majoration MRT (majoration médecin traitant régulation). Le médecin doit pouvoir attester d'avoir été appelé par la régulation médicale. Cette majoration peut être facturée quel que soit le secteur d'exercice uniquement en cas de respect des tarifs opposables. Elle n'est pas cumulable avec les majorations facturées dans le cadre du SAS : SNP ; les majorations de PDSA (article 22.3) ; les majorations d'urgence (article 14) et la majoration MHP (article 22.4). Lorsque le médecin accepte de prendre en charge le patient entre 19h et 21h sur demande de la régulation médicale, il peut facturer en sus de la cotation MRT la majoration SHE.",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-xix-22-3": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, XIX, a (article 22-3 des dispositions générales de la NGAP, premier alinéa et liste)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "« Art. 22-3. - Les soins non programmés régulés en période de permanence des soins ambulatoires. Lorsque le médecin - inscrit sur le tableau tenu par le conseil départemental de l'Ordre des médecins en son nom ou au titre de l'association de permanence des soins à laquelle il appartient - intervient à la demande du médecin chargé de la régulation ou du centre d'appel de l'association de permanence des soins, il facture la consultation (visite) de référence à tarif opposable et bénéficie des majorations spécifiques : - majoration spécifique de nuit 20 h-0 h/6 h-8 h en cas de consultation au cabinet (CRN) ou en visite (VRN) ; - majoration spécifique de milieu de nuit 0 h-6 h en cas de consultation au cabinet (CRM) ou en visite (VRM) ; - majoration spécifique de dimanche et jours fériés en cas de consultation au cabinet (CRD) ou en visite (VRD) ; - majoration spécifique de samedi, lundi veille de jour férié et vendredi lendemain de jour férié (VRS).",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-7-xix-22-3-suite": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 7, XIX, a (article 22-3 des dispositions générales de la NGAP, alinéas suivant la liste)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685633",
      "extrait": "Ces majorations sont également applicables, à titre exceptionnel, par le médecin non inscrit au tableau de garde, qui intervient sur appel du médecin régulateur en remplacement du médecin de permanence indisponible. Lorsque, au cours d'un même déplacement, le médecin de garde intervient sur appel du régulateur dans un établissement assurant l'hébergement des personnes âgées ou au domicile d'un patient pour effectuer des actes sur plus d'un patient, la majoration ne peut être facturée qu'une seule fois. Ces majorations spécifiques ne sont pas cumulables avec les majorations d'urgence de nuit, de dimanche et jours fériés (prévue à l'article 14 de la NGAP), avec les majorations SNP, SHE, ni avec les majorations de déplacements (prévues à l'article 14.2 de la NGAP) ; à l'exception des indemnités kilométriques (IK) de l'article 13 (C) des conditions générales de la NGAP. Elles ne sont pas cumulables avec les rémunérations forfaitaires de régulation dans la même plage horaire.",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-8-ii": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 8, II (article 14.2 des dispositions générales de la NGAP, point 5)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685635",
      "extrait": "II. - A compter du 1er janvier 2026, avant le dernier alinéa de l'article 14.2 il est inséré le paragraphe suivant : « 5 - Si l'un ou l'autre des domiciles du patient ou du cabinet du médecin se situe en zone montagne (au sens de la loi Montagne et de ses évolutions en vigueur), le médecin généraliste ou le gériatre facture le code MDM. »",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-8-iii-c": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 8, III, c (article 14.9.3 des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685635",
      "extrait": "c) Le sixième et le septième paragraphe sont remplacés par le paragraphe suivant : « Pour le médecin exerçant en secteur à tarif opposable ou ayant adhéré à l'option pratique tarifaire maîtrisée ou en secteur à honoraires différents lorsque le tarif opposable est respecté : - le généraliste ou spécialiste de médecine générale facture le code TCG ; - le pédiatre facture : pour l'enfant de moins de deux ans le code TCH ; pour l'enfant de deux ans à moins de six ans le code TCK et pour l'enfant de 6 ans et plus le code TCS ; - les autres spécialités facturent le code TCS. » ;",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2024-10-29-art-8-iii-d": {
      "document": "jo-decision-uncam-2024-10-29",
      "titreDocument": "Décision du 29 octobre 2024 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 8, III, d (article 14.9.3 des dispositions générales de la NGAP)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050685635",
      "extrait": "d) La première phrase du neuvième paragraphe est modifiée comme suit : « Les actes respectivement nommés TCG, TCS, TCH, TCK et TC ne sont pas facturables avec la majoration MCS et les majorations d'urgence de l'article 14 (F, MM, MN). »",
      "version": "2024-10-29"
    },
    "jo-decision-uncam-2025-03-19-art-2": {
      "document": "jo-decision-uncam-2025-03-19",
      "titreDocument": "Décision du 19 mars 2025 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 2 (article 22-3 des dispositions générales de la NGAP, quatrième tiret)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000051435984",
      "extrait": "L'article III-4-I du Livre III de la décision UNCAM susvisée est modifié comme suit : I. - Le quatrième tiret de l'article 22-3 est remplacé comme suit : « - majoration spécifique de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de consultation au cabinet (CRS) ou en visite (VRS) »",
      "version": "2025-03-19"
    },
    "jo-decision-uncam-2025-03-19-art-3": {
      "document": "jo-decision-uncam-2025-03-19",
      "titreDocument": "Décision du 19 mars 2025 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'assurance maladie",
      "localisation": "Article 3 (entrée en vigueur)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000051435985",
      "extrait": "La présente décision prend effet, à compter du 1er juillet 2025, à l'exception de l'article 2 dont l'entrée en vigueur est prévue au lendemain de sa parution au Journal officiel de la République française.",
      "version": "2025-03-19"
    },
    "jo-decision-uncam-2025-11-07-art-2-ii": {
      "document": "jo-decision-uncam-2025-11-07",
      "titreDocument": "Décision du 7 novembre 2025 de l'Union nationale des caisses d'assurance maladie relative à la liste des actes et prestations pris en charge par l'Assurance maladie",
      "localisation": "Article 2, II (article 15.9 a des dispositions générales de la NGAP, libellé de la MPH)",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000052987554",
      "extrait": "II. - Au libellé de la consultation « MPH » de l'article 15.9 a, après les mots : « des personnes avec handicap », sont insérés les mots : « ou en perte d'autonomie ».",
      "version": "2025-11-07"
    }
  }
};
