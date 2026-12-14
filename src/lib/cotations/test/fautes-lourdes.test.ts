/**
 * Cotations (plan 3, tâche 2c ; MIGRATION.md § 9.iy) : les trois fautes que les contrôles lourds trouvaient sur la base d'avant le
 * plan 3 (a9b5834), épinglées sur leur jeu exact, dans les essais légers : chacune revient, l'essai échoue.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE } from '../../../data/cotations/base.ts';
import { coter, questionsUtiles } from '../moteur.ts';
import type { Reponses } from '../types.ts';
import { RAISON_BANDE, controlerEcran, controlerLectures, controlerM12DomicileJeu, fautes, lire } from './controles.ts';

/** ecrans tout graine 2 (avant : paires graine 14) : spiroBpco affichée à 6 ans, la règle P27 de la MHP lisant aussi le secteur. */
const SPIRO: Reponses = {"dateActe": "2026-01-01", "lieu": "cabinet", "territoire": "metropole", "rangDomicile": "a-preciser", "jour": "dimanche-ferie", "heure": "0-6", "tcRegulee": "a-preciser", "sas24h": false, "justifiee": false, "appel19h7h": false, "age": "6-15", "relation": "mt", "adresseParMt": true, "sollicite4j": true, "actes": ["spirometrie", "deprescription", "adressage-4j"], "rdvConsultation": false, "frottisDepistage": "oui", "articulaireGeste": "ponction", "articulaireSiege": "membre-inferieur", "implantGeste": "a-preciser", "plaieLongueur": "moins-3", "soinsUrgence": true, "spiroBpco": true, "examenEnfant": "coe-23-25m", "hospitDelai": "45j", "zoneMontagne": "les-deux", "vlContexte": "80-ald", "annonceMotif": "piv", "secteur": "s2", "c2s": false};
/** m12dom graine 5 : la raison de la bande (VG et sa MVR) avec une VSP due, sans visite VG. */
const M12DOM: Reponses = {"dateActe": "2026-07-01", "lieu": "domicile", "rangDomicile": "premier", "articulaireGeste": "ponction", "articulaireSiege": "membre-inferieur", "jour": "ouvre", "heure": "jour", "garde": true, "adresse": "sas", "tcRegulee": "a-preciser", "sas24h": true, "urgence": false, "justifiee": false, "mu": false, "appel19h7h": true, "age": "81-plus", "relation": "mt", "adresseParMt": false, "sollicite4j": true, "tcParcours": "a-preciser", "actes": ["articulaire", "soins-palliatifs"], "frottisDepistage": "non", "diuGeste": "a-preciser", "implantGeste": "ablation-changement", "plaieLongueur": "3-10", "soinsUrgence": true, "examenEnfant": "a-preciser", "hospitMotif": "insuffisance-cardiaque", "dossier": "changement-mt", "vlContexte": "neurodegeneratif", "imtAld": false, "annonceMotif": "mis", "rdvTranche": "autre", "rdvConsultation": false, "choixMajoration": "deplacement", "memeAgglomeration": false, "distanceAller": 7, "secteur": "s1", "c2s": true};
/** paires graine 12 : le « ? » de MSH et MIC avec une consultation très complexe nomme la VSP, qui est sur la ligne. */
const VSP: Reponses = {"dateActe": "2026-01-01", "territoire": "metropole", "lieu": "domicile", "actes": ["apres-hospit", "soins-palliatifs"], "rangDomicile": "premier", "jour": "ouvre", "garde": true, "adresse": "sas", "tcRegulee": "a-preciser", "urgence": false, "mu": true, "age": "81-plus", "relation": "mt", "adresseParMt": true, "sollicite4j": true, "tcParcours": "non", "articulaireGeste": "a-preciser", "articulaireSiege": "membre-superieur", "diuGeste": "pose", "implantGeste": "a-preciser", "plaie": "profonde-main", "plaieLongueur": "plus-10", "spiroBpco": false, "examenEnfant": "a-preciser", "hospitMotif": "insuffisance-cardiaque", "hospitDelai": "30j", "dossier": "a-preciser", "zoneMontagne": "les-deux", "vlContexte": "premiere-visite-ald", "imtAld": true, "annonceMotif": "a-preciser", "rdvTranche": "autre", "rdvConsultation": true, "choixMajoration": "urgence", "memeAgglomeration": true, "distanceAller": 3, "c2s": false};

test('spiroBpco ne s’affiche pas avant 26 ans (ecrans tout, graine 2)', () => {
  assert.ok(!questionsUtiles(BASE, SPIRO).some((q) => q.id === 'spiroBpco'));
  const f = fautes();
  controlerEcran(BASE, SPIRO, f);
  assert.deepEqual(lire(f), []);
});

test('la raison de la bande ne sort pas quand la VSP remplace la visite (m12dom, graine 5)', () => {
  const x = coter(BASE, M12DOM);
  assert.ok(!x.aVerifier.some((v) => RAISON_BANDE.test(v.question)));
  assert.deepEqual([x.statut, x.lignes.map((l) => l.code)], ['ok', ['VSP', 'MVR']]);
  const f = fautes();
  controlerM12DomicileJeu(BASE, M12DOM, f);
  assert.deepEqual(lire(f), []);
});

test('le « ? » de MSH et MIC avec la VSP sur la ligne est relu (paires, graine 12)', () => {
  const x = coter(BASE, VSP);
  assert.deepEqual(x.lignes.map((l) => l.code), ['VSP']);
  const f = fautes();
  controlerLectures(BASE, VSP, x, f);
  assert.deepEqual(lire(f), []);
});
