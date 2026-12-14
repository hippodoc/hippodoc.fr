# Modèles officiels de demande

`transport-annexe.txt` : l'annexe de l'arrêté du 4 mars 2014 fixant le montant d'une indemnité
forfaitaire de transport pour les internes qui accomplissent un stage ambulatoire (JORF n° 0055 du
6 mars 2014, texte 19, NOR AFSH1400797A), mot pour mot, d'après la copie du Journal officiel diffusée
par la FHF (https://www.fhf.fr/ressources-humaines-etudiants-en-sante/indemnites-pour-les-internes-de-medecine-dodontologie-et-de-pharmacie),
relevée le 14 décembre 2026. Le « xxx » de « l'arrêté du xxx » est dans le Journal officiel.

`src/lib/aides-internes/demandes.ts` tire de ce texte le modèle pré-rempli : chaque champ entre
parenthèses suivi de points est remplacé par un champ de saisie, « l'arrêté du xxx » par « l'arrêté du
4 mars 2014 », rien d'autre ; le test `demandes.test.ts` refuse tout autre écart.

L'indemnité d'hébergement (arrêté du 3 juillet 2018) n'a pas de modèle : son article 2 demande « une
attestation sur l'honneur au centre hospitalier universitaire par laquelle il certifie supporter la
charge d'un logement à titre onéreux ». La demande de la page la contient.
