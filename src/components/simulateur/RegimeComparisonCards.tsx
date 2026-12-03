import { Badge } from "@/components/ui/badge";
import { ChevronDown, TrendingUp, Info, Wallet, Landmark, Shield, Briefcase, Trophy, Calculator, FileText, AlertTriangle, MapPin, Heart, Percent, Building, GraduationCap, Leaf, Home, Stethoscope } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SimulationResult } from "@/lib/simulation-types";
import { PremiumTooltip } from "@/components/simulateur/PremiumTooltip";
import { useState, useEffect } from "react";
import { impotDuMedecin, superNetDuMedecin } from "@/lib/simulateur/impotMedecin";
import { getDeclarationParams } from "@/lib/declarationParams";
import { abattement10Salaire, getBaremeIR } from "@/lib/baremes-ir";
import { SEUIL_EQUIVALENCE_ANNUEL } from "@/lib/simulateur/usePublicodesSimulation";

import type { LieuExercice } from "@/lib/dom-tom";
import { formatNombre, nombreFr } from "@/lib/simulateur/nombres";

interface DomTomResultInfo {
  territoire: string;
  tauxAbattement: number;
  plafond: number;
  abattementApplique?: number;
}

interface RegimeComparisonCardsProps {
  reel: SimulationResult;
  microBnc: SimulationResult | null;
  recommande: 'reel' | 'micro-bnc';
  economie: number;
  periode: 'annuel' | 'mensuel';
  recettesAnnuelles?: number;
  revenusSalariesAnnuels?: number;
  revenusConjointAnnuels?: number;  // ✅ Revenu du conjoint (pour affichage)
  liberalExonereAnnuel?: number;  // ✅ Revenus PDSA exonérés IR
  domTomInfo?: DomTomResultInfo | null;
  lieuExercice?: LieuExercice;
  isRSPMUsed?: boolean;  // ✅ Indique si RSPM a été utilisé
  situationFamiliale?: string;  // ✅ Pour le calcul du taux individualisé
  annee?: number;  // ✅ Année fiscale sélectionnée (pour tooltip ANCV dynamique)
  plafondMicro?: number;  // Plafond de recettes du Micro-BNC pour l'année simulée
}

// Anneau de répartition des revenus (§ 9.fu) : où partent les recettes, charges,
// cotisations, impôt, et ce qu'il reste (le Super-Net, en jaune comme sur la fiche).
// Dessiné en SVG : la bibliothèque recharts, qui le dessinait avant le § 9.ft, n'est plus
// chargée pour lui. Même taille (100 px, anneau de 30 à 46 px de rayon), mêmes couleurs.
const ANNEAU_COULEURS = {
  charges: '#8DB9F2',
  cotisations: '#4F88DE',
  impot: '#1F4FA8',
  superNet: '#FFD84A',
};
const ANNEAU_RAYON = 38;
const ANNEAU_TOUR = 2 * Math.PI * ANNEAU_RAYON;
const ANNEAU_JOUR = (2 / 360) * ANNEAU_TOUR;

function AnneauRepartition({ charges, cotisations, impot, superNet, total }: {
  charges: number; cotisations: number; impot: number; superNet: number; total: number;
}) {
  if (total <= 0) return null;
  const parts = [
    { nom: 'Charges', valeur: charges, couleur: ANNEAU_COULEURS.charges },
    { nom: 'Cotisations', valeur: cotisations, couleur: ANNEAU_COULEURS.cotisations },
    { nom: 'Impôt', valeur: impot, couleur: ANNEAU_COULEURS.impot },
    { nom: 'Super-Net', valeur: superNet, couleur: ANNEAU_COULEURS.superNet },
  ].filter((p) => p.valeur > 0);
  const somme = parts.reduce((a, p) => a + p.valeur, 0);
  const jour = parts.length > 1 ? ANNEAU_JOUR : 0;
  let depart = 0;
  const arcs = parts.map((p) => {
    const longueur = (p.valeur / somme) * ANNEAU_TOUR;
    const arc = { ...p, trait: Math.max(0, longueur - jour), decalage: -depart };
    depart += longueur;
    return arc;
  });
  const enEuros = formatNombre('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(total);

  return (
    <div className="sim-anneau">
      <div className="sim-anneau-dessin">
        <svg viewBox="0 0 100 100" width="100" height="100" aria-hidden="true">
          {arcs.map((a) => (
            <circle
              key={a.nom}
              cx="50"
              cy="50"
              r={ANNEAU_RAYON}
              fill="none"
              stroke={a.couleur}
              strokeWidth="16"
              strokeDasharray={`${a.trait} ${ANNEAU_TOUR}`}
              strokeDashoffset={a.decalage}
              transform="rotate(-90 50 50)"
            />
          ))}
        </svg>
        <p className="sim-anneau-centre">
          <span>Revenus</span>
          <strong>{enEuros}</strong>
        </p>
      </div>
      <ul className="sim-anneau-legende">
        {parts.map((p) => (
          <li key={p.nom}>
            <span className="sim-anneau-point" style={{ backgroundColor: p.couleur }} aria-hidden="true" />
            {p.nom} <strong>{Math.round((p.valeur / total) * 100)}{'\u00a0'}%</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Composant CountUp simple
function CountUp({ end, duration = 1.2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      // L'arrivée est le montant arrondi à l'euro, comme partout ailleurs (« soit … /mois »,
      // RSPM ou PAMC, conclusion) : `Math.floor` laissait 34 216 € quand le reste disait 34 217 €.
      setCount(progress < 1 ? Math.floor(easeOutQuart * end) : Math.round(end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  // § 9.gm : l'élément porte d'emblée le montant final, qui fait sa largeur ; tant que le compteur
  // tourne, ce montant est transparent et le nombre qui défile est dessiné par-dessus, calé à droite
  // contre « € », hors du flux (`.sim-compteur-en-cours::after`, simulateur.css, qui lit
  // `data-valeur`). Sa largeur ne compte plus dans la mise en page. Avant, elle changeait à chaque
  // image : « € » et « /an » bougeaient (60 à 100 petits décalages comptés par calcul, sur
  // ordinateur) et au téléphone « /an » passait à la ligne puis en revenait (les tuiles grandissaient
  // et rapetissaient de 22 px, jusqu'à huit fois). Le texte de l'élément, celui que lisent un lecteur
  // d'écran et une copie, est le montant final. Un nombre en cours plus large que lui (10 999 contre
  // 11 318 : les chiffres n'ont pas tous la même chasse) déborde à gauche, dans la marge de la tuile,
  // le temps de quelques images.
  const final = Math.round(end);
  const enCours = count !== final;
  return (
    <span className={enCours ? "sim-compteur sim-compteur-en-cours" : "sim-compteur"} data-valeur={enCours ? nombreFr(count) : undefined}>
      {nombreFr(final)}
    </span>
  );
}

export function RegimeComparisonCards({ reel, microBnc, recommande, economie, periode, recettesAnnuelles, revenusSalariesAnnuels = 0, revenusConjointAnnuels = 0, liberalExonereAnnuel = 0, domTomInfo, lieuExercice, isRSPMUsed, situationFamiliale = 'marie_pacse', annee = 2026, plafondMicro = 83600 }: RegimeComparisonCardsProps) {
  
  // Détail des fiches ouvert d'emblée à partir de 768 px (§ 9.gg). Les fiches ne se rendent
  // qu'après un calcul, dans le navigateur : la fenêtre est connue.
  const [detailOuvertParDefaut] = useState(() => typeof window === 'undefined' || window.matchMedia('(min-width: 768px)').matches);

  const formatMontant = (montant: number) => {
    const value = periode === 'mensuel' ? montant / 12 : montant;
    return formatNombre('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const periodeSuffix = periode === 'mensuel' ? '/mois' : '/an';
  const PLAFOND_MICRO_BNC = plafondMicro;
  const plafondTexte = formatNombre('fr-FR', { maximumFractionDigits: 0 }).format(PLAFOND_MICRO_BNC);
  // `recettesAnnuelles && ...` vaut 0 (et non false) quand les recettes sont
  // nulles : JSX afficherait alors littéralement « 0 » à la place du bloc.
  const depassePlafond = Boolean(recettesAnnuelles && recettesAnnuelles > PLAFOND_MICRO_BNC);
  
  // ✅ Détection revenus mixtes et conjoint
  const hasRevenusSalaries = revenusSalariesAnnuels > 0;
  const isCoupleFiscal = situationFamiliale === 'marie_pacse';
  const hasRevenusConjoint = revenusConjointAnnuels > 0;
  const revenusTotaux = (recettesAnnuelles || 0) + revenusSalariesAnnuels;

  // § 9.gh : une seule fiche « Les deux régimes » ; cette fonction en rend un morceau par régime :
  // la tuile du Super-Net, l'anneau (régime recommandé seulement) ou le détail ligne par ligne.
  const renderCard = (type: 'reel' | 'micro-bnc', result: SimulationResult, estDevant: boolean, showWarning: boolean = false, partie: 'tuile' | 'anneau' | 'detail' = 'tuile') => {
    // Le badge « Recommandé » et le Super-Net sur jaune ne vont qu'au régime qui l'emporte
    // vraiment : sous le seuil d'équivalence, les deux se valent (la conclusion le dit).
    const isRecommended = estDevant && economie >= SEUIL_EQUIVALENCE_ANNUEL;
    const title = type === 'reel' ? 'Régime Réel' : 'Micro-BNC';
    const description = type === 'reel' 
      ? 'Charges réelles déductibles' 
      : 'Abattement forfaitaire 34%';
    const Icon = type === 'reel' ? FileText : Calculator;
    const superNetLabel = 'Super-Net';

    // Impôt du médecin (sa part au taux individualisé quand le conjoint a des revenus) : le
    // même calcul que la conclusion et le pli du prélèvement (`impotDuMedecin`).
    const taxResult = impotDuMedecin(result, { revenusSalariesAnnuels, revenusConjointAnnuels, situationFamiliale });
    const { impotMedecin, impotConjoint, tauxMedecin, tauxConjoint, tauxFoyer, medecinEstMoinsDisant } = taxResult;

    // Super-Net du médecin : celui du moteur (ses revenus, charges payées, cotisations,
    // crédits remboursés), avec sa part de l'impôt du foyer au lieu de l'impôt entier. Le
    // calcul d'avant reprenait les recettes à la main et oubliait PDSA et crédits remboursés.
    const superNetMedecinReel = superNetDuMedecin(result, { revenusSalariesAnnuels, revenusConjointAnnuels, situationFamiliale });

    // Detail items with icons and JSX tooltip content
    const detailItems: Array<{
      icon: typeof Wallet;
      label: string;
      value: number;
      colorClass: string;
      negative: boolean;
      tooltip?: string;
      tooltipContent?: React.ReactNode;
      isInfoLine?: boolean;
      /** Sous-total (§ 9.gn) : la somme des montants affichés de `parts`, arrondis un à un. */
      parts?: number[];
      badge?: string;  // ✅ Badge optionnel (ex: "Exonéré IR")
    }> = [];

    // ✅ Ligne 1 : Revenus libéraux (toujours présente)
    detailItems.push({
      icon: Stethoscope,
      label: "Revenus libéraux",
      value: recettesAnnuelles || 0,
      colorClass: "sim-marque",
      negative: false,
      tooltip: "Tes recettes d'activité libérale avant toute déduction"
    });

    // ✅ Afficher les revenus salariés si présents
    if (hasRevenusSalaries) {
      // Calculer le détail pour la tooltip — abattement 10 % de l'année du barème (plancher 509 € et plafond 14 555 € pour les revenus 2025, CGI art. 83, 3°)
      const abattementSalaries = abattement10Salaire(revenusSalariesAnnuels, annee || 2026);
      const imposableSalaries = Math.max(0, revenusSalariesAnnuels - abattementSalaries);
      
      detailItems.push({
        icon: Briefcase,
        label: "Revenus salariés",
        value: revenusSalariesAnnuels,
        colorClass: "sim-marque",
        negative: false,
        tooltip: `${formatMontant(revenusSalariesAnnuels)} net imposable − ${formatMontant(abattementSalaries)} (abattement 10%) = ${formatMontant(imposableSalaries)} retenus pour l'impôt`
      });
    }

    // ✅ Afficher les revenus du conjoint si présents avec tooltip dynamique
    if (hasRevenusConjoint) {
      // Générer le tooltip selon le type de revenu du conjoint
      const typeConjoint = result.impotDetails?.typeRevenuConjoint || 'salarie';
      const revenuImposableConjoint = result.impotDetails?.revenuImposableConjoint || 0;
      
      const anneeFiscale = annee || 2026;
      // Comme l'aide du formulaire : les plafonds de l'année saisie, et pour 2026 ceux des
      // revenus 2025, les derniers connus, que le moteur applique aussi.
      const anneeDesPlafonds = Math.min(anneeFiscale, 2025);
      const plafondConjoint = getBaremeIR(anneeDesPlafonds).plafondAbattement10Salaire;
      const plafondPensionConjoint = getBaremeIR(anneeDesPlafonds).plafondAbattement10Pension;
      const getConjointTooltip = (): string => {
        switch (typeConjoint) {
          case 'salarie':
            return `Salaires nets imposables ${formatMontant(revenusConjointAnnuels)} - Abattement 10% (max ${formatMontant(plafondConjoint)} pour les revenus ${anneeDesPlafonds}) = ${formatMontant(revenuImposableConjoint)} retenus pour l'impôt`;
          case 'retraite':
            return `Pensions ${formatMontant(revenusConjointAnnuels)} - Abattement 10% (max ${formatMontant(plafondPensionConjoint)} par foyer pour les revenus ${anneeDesPlafonds}) = ${formatMontant(revenuImposableConjoint)} retenus pour l'impôt`;
          case 'liberal_micro':
            return `CA brut ${formatMontant(revenusConjointAnnuels)} × 66% (abattement 34%) = ${formatMontant(revenuImposableConjoint)} imposables`;
          case 'liberal_reel':
            return `Bénéfice fiscal déclaré : ${formatMontant(revenusConjointAnnuels)} (pas d'abattement supplémentaire)`;
          case 'autre':
            return `Montant imposable : ${formatMontant(revenusConjointAnnuels)} (revenus fonciers, autres)`;
          default:
            return "Ajoutés à ton revenu imposable pour calculer l'impôt du foyer";
        }
      };

      detailItems.push({
        icon: Heart,
        label: "Revenus du conjoint",
        value: revenusConjointAnnuels,
        colorClass: "sim-marque",
        negative: false,
        tooltip: getConjointTooltip()
      });
    }

    // ✅ Afficher les revenus PDSA exonérés si présents
    if (liberalExonereAnnuel > 0) {
      detailItems.push({
        icon: Shield,
        label: "dont PDSA",
        value: liberalExonereAnnuel,
        colorClass: "sim-marque",
        negative: false,
        badge: "Exonéré IR",
        tooltip: "Inclus dans tes honoraires. Exonéré d'IR (Art. 151 ter CGI) mais soumis aux cotisations sociales."
      });
    }

    // ✅ Helper TMI badge coloré
    const getTMIBadgeClass = (tmi: number): string => {
      if (tmi <= 0) return 'ok';
      if (tmi <= 11) return 'info';
      if (tmi <= 30) return 'attn';
      if (tmi <= 41) return 'attn';
      return 'attn fort';
    };

    // ✅ Tooltip JSX "Revenu imposable" - Composition détaillée avec optimisations
    const getRevenuImposableTooltipContent = () => {
      const liberal = result.impotDetails?.revenuImposableLiberal || 0;
      // Au réel, le calcul avec les chiffres du médecin (§ 9.id) : recettes, moins les charges et les
      // cotisations déductibles, moins les déductions listées dessous. Affiché seulement s'il retombe
      // sur le revenu imposable à l'euro près ; sinon, la formule d'avant.
      const calculReel = (() => {
        if (type !== 'reel') return null;
        const d = result.impotDetails as (typeof result.impotDetails & { revenuBrutLiberal?: number; chargesLiberales?: number }) | undefined;
        const brut = Math.round(d?.revenuBrutLiberal ?? 0);
        const charges = Math.round(d?.chargesLiberales ?? 0);
        const cotis = Math.round(d?.cotisationsDeduites ?? 0);
        if (!d || brut <= 0 || d.chargesLiberales === undefined || d.cotisationsDeduites === undefined) return null;
        const o = result.optimisationsAppliquees;
        const autres = [o?.forfait2pct, o?.deductionsS1, o?.cotisationsVolontaires, o?.chequesVacances, o?.exonerationZone]
          .reduce<number>((t, v) => t + Math.round(v || 0), 0);
        if (brut - charges - cotis - autres !== Math.round(liberal)) return null;
        return (
          <>
            {formatMontant(brut)} − {formatMontant(charges)} de charges<br />− {formatMontant(cotis)} de cotisations déductibles
            {autres > 0 && <><br />− {formatMontant(autres)} de déductions (détail dessous)</>}
          </>
        );
      })();
      const salarie = result.impotDetails?.revenuImposableSalarie || 0;
      const conjoint = result.impotDetails?.revenuImposableConjoint || 0;
      const optim = result.optimisationsAppliquees;

      return (
        <div className="space-y-2.5">
          {/* Header */}
          <div className="flex items-center gap-2">
            <Wallet className="sim-marque h-4 w-4" />
            <span className="font-semibold text-sm">Composition du revenu imposable</span>
          </div>
          
          {/* Breakdown par source */}
          <div className="space-y-1.5 text-xs">
            {/* Libéral */}
            <div className="flex justify-between gap-4 items-start">
              <div className="flex items-center gap-1.5">
                <div className="sim-point a" />
                <span className="text-muted-foreground">Libéral :</span>
              </div>
              <div className="text-right">
                <div className="font-medium">{formatMontant(liberal)}</div>
                <div className="text-[10px] text-muted-foreground">
                  {type === 'micro-bnc' 
                    ? `${formatMontant(recettesAnnuelles || 0)} × 66%`
                    : calculReel ?? "CA − charges − cotis."
                  }
                </div>
              </div>
            </div>

            {/* Optimisations appliquées (visibles dans le tooltip) */}
            {optim && type === 'reel' && (
              <div className="sim-retrait space-y-1 pl-3 ml-1">
                {optim.forfait2pct && optim.forfait2pct > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground text-[10px]">− Forfait 2% :</span>
                    <span className="sim-eau text-[10px] font-medium">−{formatMontant(optim.forfait2pct)}</span>
                  </div>
                )}
                {optim.deductionsS1 && optim.deductionsS1 > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground text-[10px]">− Déductions S1 :</span>
                    <span className="sim-eau text-[10px] font-medium">−{formatMontant(optim.deductionsS1)}</span>
                  </div>
                )}
                {optim.cotisationsVolontaires && optim.cotisationsVolontaires > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground text-[10px]">− PER/Madelin :</span>
                    <span className="sim-eau text-[10px] font-medium">−{formatMontant(optim.cotisationsVolontaires)}</span>
                  </div>
                )}
                {optim.chequesVacances && optim.chequesVacances > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground text-[10px]">− Chèques-vacances :</span>
                    <span className="sim-eau text-[10px] font-medium">−{formatMontant(optim.chequesVacances)}</span>
                  </div>
                )}
                {optim.exonerationZone && optim.exonerationZone > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground text-[10px]">− Zone exonérée ({Math.round((optim.tauxExonerationZone || 0) * 100)}%) :</span>
                    <span className="sim-eau text-[10px] font-medium">−{formatMontant(optim.exonerationZone)}</span>
                  </div>
                )}
              </div>
            )}
            
            {/* Salarié */}
            {hasRevenusSalaries && (
              <div className="flex justify-between gap-4 items-start">
                <div className="flex items-center gap-1.5">
                  <div className="sim-point b" />
                  <span className="text-muted-foreground">Salarié :</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{formatMontant(salarie)}</div>
                  <div className="text-[10px] text-muted-foreground">
                    {formatMontant(revenusSalariesAnnuels)} − 10%
                  </div>
                </div>
              </div>
            )}
            
            {/* Conjoint */}
            {hasRevenusConjoint && (
              <div className="flex justify-between gap-4 items-start">
                <div className="flex items-center gap-1.5">
                  <div className="sim-point c" />
                  <span className="text-muted-foreground">Conjoint :</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{formatMontant(conjoint)}</div>
                </div>
              </div>
            )}

            {/* Revenus fonciers */}
            {optim?.revenuFoncier && optim.revenuFoncier !== 0 && (
              <div className="flex justify-between gap-4 items-start">
                <div className="flex items-center gap-1.5">
                  <div className="sim-point d" />
                  <span className="text-muted-foreground">
                    {optim.revenuFoncier < 0 
                      ? 'Déficit foncier :' 
                      : optim.revenuFoncierType === 'micro' ? 'Foncier micro (abatt. 30%) :' : optim.revenuFoncierType === 'reel' ? 'Foncier réel :' : 'Foncier :'}
                  </span>
                </div>
                <div className="text-right">
                  <div className="font-medium">
                    {optim.revenuFoncier > 0 ? '+' : ''}{formatMontant(optim.revenuFoncier)}
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Total */}
          <div className="flex justify-between gap-4 pt-1.5 border-t border-border/40">
            <span className="text-xs font-medium">Total imposable :</span>
            <span className="text-xs font-bold">
              {formatMontant(result.revenuImposableTotal || (liberal + salarie + conjoint))}
            </span>
          </div>

          {/* Crédits d'impôt (post-impôt) */}
          {optim && ((optim.creditFormation && optim.creditFormation > 0) || (optim.creditImpotAutre && optim.creditImpotAutre > 0) || (optim.creditEmploiDomicile && optim.creditEmploiDomicile > 0) || (optim.creditGardeEnfants && optim.creditGardeEnfants > 0)) && (
            <div className="sim-note ok">
              <strong>Crédits d'impôt appliqués</strong>
              <p className="mt-1">
                {[
                  optim.creditFormation ? `Formation : −${formatMontant(optim.creditFormation)}` : '',
                  optim.creditEmploiDomicile ? `Emploi domicile : −${formatMontant(optim.creditEmploiDomicile)}` : '',
                  optim.creditGardeEnfants ? `Garde enfant : −${formatMontant(optim.creditGardeEnfants)}` : '',
                  optim.creditImpotAutre ? `Autres : −${formatMontant(optim.creditImpotAutre)}` : '',
                ].filter(Boolean).join(' · ')}
                {' '}(soustraits de l'impôt)
              </p>
            </div>
          )}
        </div>
      );
    };

    // ✅ Tooltip JSX "Impôt sur le revenu" - Foyer fiscal + quotient familial + plafonnement
    const getImpotTooltipContent = () => {
      const parts = result.impotDetails?.parts || 1;
      const tmi = result.impotDetails?.tmi;
      const tauxEffectif = result.impotDetails?.tauxEffectif;
      const revenuTotal = result.revenuImposableTotal || result.netAvantImpot;
      const qf = result.impotDetails?.quotientFamilial || Math.round(revenuTotal / parts);
      
      // ✅ Données de plafonnement QF
      const plafonnementApplique = result.impotDetails?.plafonnementApplique;
      const avantageEnfantsInitial = result.impotDetails?.avantageEnfantsInitial;
      const plafondUtilise = result.impotDetails?.plafondUtilise;

      return (
        <div className="space-y-2.5">
          {/* Header avec icône contextuelle */}
          <div className="flex items-center gap-2">
            <Landmark className="sim-marque h-4 w-4" />
            <span className="font-semibold text-sm">
              {hasRevenusConjoint 
                ? "Impôt du foyer fiscal" 
                : hasRevenusSalaries 
                  ? "Impôt sur tes revenus" 
                  : "Impôt sur ton activité"
              }
            </span>
          </div>
          
          {/* Calcul principal */}
          <div className="space-y-1 text-xs">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Revenu imposable :</span>
              <span className="font-medium">{formatMontant(revenuTotal)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">÷ {parts} part{parts > 1 ? 's' : ''} :</span>
              <span className="font-medium">{formatMontant(qf)}/part</span>
            </div>
          </div>
          
          {/* Badge TMI + Taux effectif */}
          {tmi !== undefined && (
            <div className="flex items-center gap-2 pt-1.5 border-t border-border/40">
              <div className={`sim-puce ${getTMIBadgeClass(tmi)}`}>
                TMI {tmi}%
              </div>
              <span className="text-[10px] text-muted-foreground">
                {/* Affichage seul : une décimale au plus, à la française. Le calcul rend le taux brut (3.7918173598553344). */}
                Taux effectif : {nombreFr(tauxEffectif ?? (revenuTotal > 0 ? Math.round((result.impot / revenuTotal) * 100) : 0), { maximumFractionDigits: 1 })}{'\u00a0'}%
              </span>
            </div>
          )}
          
          {/* ✅ Encart plafonnement QF si appliqué */}
          {plafonnementApplique && (
            <div className="sim-note attn">
              <strong>Plafonnement appliqué</strong>
              <p className="mt-1">
                L'avantage fiscal lié à tes enfants est limité à {formatMontant(plafondUtilise || 0)}.
                <br />
                Sans ce plafond, tu aurais économisé {formatMontant(avantageEnfantsInitial || 0)}.
              </p>
            </div>
          )}
          
          {/* Encart pédagogique */}
          <div className="sim-note neutre">
            <strong className="text-foreground">Quotient familial</strong> : ton revenu est divisé par tes parts 
            avant d'appliquer le barème progressif, puis multiplié à nouveau.
          </div>
        </div>
      );
    };

    // ✅ Tooltip JSX "Mon impôt (estimé)" - Pour couples avec taux individualisé DGFiP
    const getImpotMedecinTooltipContent = () => {
      // Calcul du pourcentage réel basé sur l'impôt
      const pourcentageMedecin = result.impot > 0 
        ? Math.round((impotMedecin / result.impot) * 100) 
        : 0;
      
      return (
        <div className="space-y-2.5">
          {/* Header */}
          <div className="flex items-center gap-2">
            <Landmark className="sim-marque h-4 w-4" />
            <span className="font-semibold text-sm">Ma part d'impôt (taux individualisé)</span>
          </div>
          
          {/* Explication taux individualisé */}
          <p className="text-xs text-muted-foreground">
            Depuis septembre 2025, chaque conjoint a son taux individualisé calculé par la DGFiP.
          </p>
          
          {/* Répartition visuelle avec taux */}
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between gap-4 items-center">
              <div className="flex items-center gap-1.5">
                <div className="sim-point a" />
                <span className="text-muted-foreground">
                  Toi (~{nombreFr(tauxMedecin)}{'\u00a0'}%) :
                </span>
              </div>
              <span className="font-medium">{formatMontant(impotMedecin)}</span>
            </div>
            <div className="flex justify-between gap-4 items-center">
              <div className="flex items-center gap-1.5">
                <div className="sim-point c" />
                <span className="text-muted-foreground">
                  Conjoint (~{nombreFr(tauxConjoint)}{'\u00a0'}%) :
                </span>
              </div>
              <span className="font-medium">{formatMontant(impotConjoint)}</span>
            </div>
            <div className="flex justify-between gap-4 pt-1 border-t border-border/40">
              <span className="font-medium">Total foyer :</span>
              <span className="font-bold">{formatMontant(result.impot)}</span>
            </div>
            {tauxFoyer > 0 && (
              <div className="flex justify-between gap-4 text-muted-foreground">
                <span className="text-[10px]">Taux foyer unique :</span>
                <span className="text-[10px]">~{nombreFr(tauxFoyer)}{'\u00a0'}%</span>
              </div>
            )}
        </div>
          
          {/* Avertissement */}
          <div className="sim-note attn">
            <strong>Estimation indicative</strong>
            <p className="mt-1">
              Les vrais taux sont calculés par la DGFiP avec des règles supplémentaires (revenus communs, arrondis officiels, etc.).
            </p>
          </div>
        </div>
      );
    };
    
    // Cotisations, par organisme (§ 9.ge). En PAMC, une ligne Urssaf et une ligne CARMF, aux
    // montants de la conclusion (CARMF = retraite du détail, Urssaf = le reste) ; une CARMF nulle
    // (dispense) n'a pas de ligne. Au RSPM, une seule ligne : tout se paie à l'Urssaf, part de la
    // CARMF comprise (§ 9.fw). Rien ne se recalcule ici : les montants viennent du moteur.
    const detail = result.cotisationsDetail;
    const isRSPM = Boolean(result.isRSPM);
    const carmfLigne = isRSPM ? 0 : Math.round(Math.max(0, detail?.retraite ?? 0));
    const urssafLigne = Math.round(Math.max(0, result.cotisationsTotales)) - carmfLigne;

    const ligneCotisation = (libelle: string, montant: number) => (
      <div key={libelle} className="flex justify-between gap-4">
        <span className="text-muted-foreground">{libelle}{'\u00a0'}:</span>
        <span className="font-medium">{formatMontant(montant)}</span>
      </div>
    );
    // Les lignes d'un organisme ; un reste d'au moins 1 € (arrondis, exonération) a sa ligne, pour
    // que le détail fasse toujours le sous-total.
    const lignesCotisations = (lignes: Array<[string, number]>, sousTotal: number, libelleReste: string) => {
      const visibles = lignes.filter(([, v]) => Math.round(v) !== 0);
      const reste = Math.round(sousTotal - visibles.reduce((t, [, v]) => t + v, 0));
      return (
        <div className="space-y-1 text-xs">
          {visibles.map(([l, v]) => ligneCotisation(l, v))}
          {Math.abs(reste) >= 1 && ligneCotisation(libelleReste, reste)}
        </div>
      );
    };
    const enTeteCotisations = (titre: string) => (
      <div className="flex items-center gap-2 flex-wrap">
        <Shield className="sim-marque h-4 w-4" />
        <span className="font-semibold text-sm">{titre}</span>
        <Badge variant="outline" className={cn("sim-puce petite", isRSPM ? "info" : "neutre")}>
          {isRSPM ? 'RSPM' : 'PAMC'}
        </Badge>
      </div>
    );
    const totalCotisations = (montant: number) => (
      <div className="flex justify-between gap-4 pt-1.5 border-t border-border/40">
        <span className="text-xs font-medium">Total{'\u00a0'}:</span>
        <span className="text-xs font-bold">{formatMontant(montant)}</span>
      </div>
    );
    // Déductibilité : au réel seulement (en micro-BNC, l'abattement de 34 % en tient lieu).
    const deductibiliteCotisations = (avecCsg: boolean) => type === 'reel' ? (
      <div className="sim-note info">
        <strong>Déductibles du revenu libéral</strong>
        <p className="mt-1">
          {avecCsg
            ? "Ces cotisations réduisent ton revenu imposable, sauf la part non déductible de la CSG-CRDS (2,9 points sur 9,7)."
            : "Ces cotisations réduisent ton revenu imposable."}
        </p>
      </div>
    ) : (
      <div className="sim-note neutre">
        <strong>Non déduites en Micro-BNC</strong>
        <p className="mt-1">
          L'abattement forfaitaire de 34 % tient lieu de toutes tes déductions, cotisations comprises.
        </p>
      </div>
    );

    // Au RSPM, le calcul avec les chiffres du médecin (§ 9.ic) : chaque tranche, son taux et sa
    // base, puis l'invalidité-décès. La dernière tranche prend le reste des arrondis, pour que les
    // lignes fassent le total affiché, à l'euro près (règle des montants affichés, § 9.gh).
    const calculRspm = () => {
      const t = result.rspmTranches;
      const rid = Math.round(detail?.retraiteRid ?? detail?.retraite ?? 0);
      const taux = urssafLigne - rid;
      if (!t) return lignesCotisations([['Cotisation RSPM (taux global)', taux], ['Invalidité-décès (part de la CARMF)', rid]], urssafLigne, 'Autres contributions');
      const pourcent = (v: number) => `${String(v).replace('.', ',')}\u00a0%`;
      const t1 = t.tranche2.montant > 0 ? Math.round(t.tranche1.cotisation) : taux;
      const lignes: Array<[string, number]> = [[`${pourcent(t.tranche1.taux)} sur ${formatMontant(t.tranche1.montant)}`, t1]];
      if (t.tranche2.montant > 0) lignes.push([`${pourcent(t.tranche2.taux)} sur ${formatMontant(t.tranche2.montant)} au-delà de 19\u00a0000\u00a0€`, taux - t1]);
      lignes.push([`Invalidité-décès (${rid >= 600 ? '100' : '25'}\u00a0%)`, rid]);
      return <div className="space-y-1 text-xs">{lignes.map(([l, v]) => ligneCotisation(l, v))}</div>;
    };

    const getUrssafTooltipContent = () => (
      <div className="space-y-2.5">
        {enTeteCotisations(isRSPM ? 'Cotisations Urssaf (RSPM)' : 'Cotisations Urssaf')}
        {isRSPM
          ? calculRspm()
          : lignesCotisations([
              ['Maladie, indemnités journalières', detail?.maladie ?? 0],
              ['Allocations familiales', detail?.allocationsFamiliales ?? 0],
              ['CSG-CRDS', detail?.csgCrds ?? 0],
              ['Formation et CURPS', detail?.formation ?? 0],
            ], urssafLigne, 'Autres contributions')}
        {totalCotisations(urssafLigne)}
        {deductibiliteCotisations(true)}
        <p className="text-[10px] text-muted-foreground italic">
          {isRSPM
            ? "Sur tes recettes brutes, sans déduire tes charges : 13,5 % jusqu'à 19 000 €, 21,2 % sur la part au-delà, plus l'invalidité-décès (158 € par an à 25 %, 631 € à 100 %). Tout se paie à l'Urssaf, part de la CARMF comprise."
            : carmfLigne === 0
              ? "Calculées par le modèle de l'Urssaf. CARMF : dispense d'affiliation, aucune cotisation."
              : "Calculées par le modèle de l'Urssaf. La retraite est appelée par la CARMF : ligne suivante."}
        </p>
      </div>
    );

    const getCarmfTooltipContent = () => {
      const base = detail?.retraiteBase ?? 0;
      const asv = detail?.asv ?? 0;
      // Sans détail de la base et de l'ASV (ancien calcul de secours), le reste les regroupe.
      const libelleReste = base === 0 && asv === 0 ? 'Retraite de base et ASV' : 'Exonération';
      return (
        <div className="space-y-2.5">
          {enTeteCotisations('Cotisations CARMF')}
          {lignesCotisations([
            ['Retraite de base', base],
            ['Retraite complémentaire', detail?.retraiteComplementaire ?? 0],
            ['ASV (allocations supplémentaires de vieillesse)', asv],
            ['Invalidité-décès', detail?.retraiteRid ?? 0],
          ], carmfLigne, libelleReste)}
          {totalCotisations(carmfLigne)}
          {deductibiliteCotisations(false)}
          <p className="text-[10px] text-muted-foreground italic">
            En secteur 1, l'Assurance maladie prend en charge une partie de la retraite de base et les deux tiers de l'ASV : les montants sont nets de cette prise en charge.
          </p>
        </div>
      );
    };

    // ========================================
    // Tooltip premium pour les charges professionnelles
    // ========================================
    const getChargesTooltipContent = () => {
      const chargesAmount = result.chargesReelles || 0;
      
      return (
        <div className="space-y-2.5">
          {/* Header */}
          <div className="flex items-center gap-2">
            <Briefcase className="sim-marque h-4 w-4" />
            <span className="font-semibold text-sm">Charges professionnelles</span>
          </div>
          
          {/* Montant */}
          <div className="flex justify-between gap-4 text-xs">
            <span className="text-muted-foreground">Montant déclaré :</span>
            <span className="font-medium">{formatMontant(chargesAmount)}</span>
          </div>
          
          {/* Explication contextuelle selon régime */}
          {type === 'micro-bnc' ? (
            <div className="sim-note attn">
              <strong>Non déductibles en Micro-BNC</strong>
              <p className="mt-1">
                L'abattement forfaitaire de 34 % (CGI art. 102 ter) remplace tes charges réelles pour
                l'impôt. Tu les paies quand même : elles sont retirées de ton Super-Net.
              </p>
            </div>
          ) : (
            <div className="sim-note ok">
              <strong>Déductibles en Régime Réel</strong>
              <p className="mt-1">
                Ces charges réduisent directement ton revenu imposable, diminuant ainsi ton impôt.
              </p>
            </div>
          )}
        </div>
      );
    };

    // ========================================
    // 1. CHARGES PROFESSIONNELLES (déduction #1 du CA)
    // ========================================
    if (result.chargesReelles && result.chargesReelles > 0) {
      detailItems.push({
        icon: Briefcase,
        label: "Charges professionnelles",
        value: result.chargesReelles,
        colorClass: "sim-eau",
        negative: true,
        tooltipContent: getChargesTooltipContent()
      });
    }

    // ========================================
    // 2. COTISATIONS, PAR ORGANISME (déduction #2 du CA ; § 9.ge)
    // ========================================
    detailItems.push({
      icon: Shield,
      label: isRSPM ? "Cotisations Urssaf (RSPM)" : "Cotisations Urssaf",
      value: urssafLigne,
      colorClass: "sim-eau",
      negative: true,
      tooltipContent: getUrssafTooltipContent()
    });
    if (carmfLigne > 0) {
      detailItems.push({
        icon: Shield,
        label: "Cotisations CARMF",
        value: carmfLigne,
        colorClass: "sim-eau",
        negative: true,
        tooltipContent: getCarmfTooltipContent()
      });
      // Le total des deux, pour ne pas l'additionner de tête (§ 9.gn). Au RSPM, une seule ligne.
      detailItems.push({
        icon: Shield,
        label: "Total des cotisations",
        value: urssafLigne + carmfLigne,
        parts: [urssafLigne, carmfLigne],
        colorClass: "sim-eau",
        negative: true,
      });
    }

    // ========================================
    // 2.5. OPTIMISATIONS FISCALES (Phase 1/2/3) — lignes conditionnelles
    // ========================================
    const optim = result.optimisationsAppliquees;
    
    // Optimisations RÉEL ONLY (forfait 2%, déductions S1)
    if (optim && type === 'reel') {
      // Forfait 2%
      if (optim.forfait2pct && optim.forfait2pct > 0) {
        detailItems.push({
          icon: Percent,
          label: "Forfait 2% (représentation)",
          value: optim.forfait2pct,
          colorClass: "sim-eau",
          negative: true,
          tooltip: "Frais de représentation forfaitaires (2% du CA) déductibles pour les médecins conventionnés Secteur 1 en BNC réel."
        });
      }
      // Déductions S1
      if (optim.deductionsS1 && optim.deductionsS1 > 0) {
        detailItems.push({
          icon: Building,
          label: "Déductions S1 (3% + Grp III)",
          value: optim.deductionsS1,
          colorClass: "sim-eau",
          negative: true,
          tooltip: "Déduction conventionnelle de 3% sur les honoraires + barème Groupe III (770 € à 3 050 € selon le CA) pour les Secteur 1 en BNC réel."
        });
      }
      // Chèques-vacances ANCV — tooltip dynamique selon l'année sélectionnée
      if (optim.chequesVacances && optim.chequesVacances > 0) {
        const plafondCV = getDeclarationParams(annee).plafondChequesVacances;
        const plafondLabel = `${nombreFr(plafondCV)} € pour ${annee}`;
        detailItems.push({
          icon: Leaf,
          label: "Chèques-vacances ANCV",
          value: optim.chequesVacances,
          colorClass: "sim-eau",
          negative: true,
          tooltip: `Chèques-vacances ANCV déductibles du BNC réel, dans la limite d'un SMIC mensuel brut au 1er janvier : ${plafondLabel}.`
        });
      }
    }

    // Optimisations TOUS RÉGIMES (PER, zone, fonciers, crédits)
    if (optim) {
      // PER/Madelin
      if (optim.cotisationsVolontaires && optim.cotisationsVolontaires > 0) {
        detailItems.push({
          icon: Leaf,
          label: "PER / Madelin",
          value: optim.cotisationsVolontaires,
          colorClass: "sim-eau",
          negative: true,
          tooltip: type === 'reel'
            ? "Cotisations volontaires (PER individuel, contrat Madelin) déductibles du revenu imposable libéral."
            : "Versements PER déductibles du revenu imposable. En Micro-BNC, seul le PER est déductible (pas Madelin)."
        });
      }
      // Zone exonérée
      if (optim.exonerationZone && optim.exonerationZone > 0) {
        detailItems.push({
          icon: MapPin,
          label: `Zone exonérée (${Math.round((optim.tauxExonerationZone || 0) * 100)}%)`,
          value: optim.exonerationZone,
          colorClass: "sim-eau",
          negative: true,
          tooltip: `Exonération ZFU-TE ou ZFRR : ${Math.round((optim.tauxExonerationZone || 0) * 100)}% du bénéfice libéral est exonéré d'impôt.`
        });
      }
      // Revenus fonciers (positifs = ajoutés, négatifs = déficit)
      if (optim.revenuFoncier && optim.revenuFoncier !== 0) {
        const isDeficit = optim.revenuFoncier < 0;
        const foncierLabel = isDeficit
          ? "Déficit foncier"
          : optim.revenuFoncierType === 'micro' 
            ? "Foncier micro (abatt. 30%)" 
            : optim.revenuFoncierType === 'reel' 
              ? "Foncier régime réel" 
              : "Revenus fonciers";
        const foncierTooltip = isDeficit
          ? `Déficit foncier de ${formatMontant(Math.abs(optim.revenuFoncier))} déduit du revenu global (plafonné à −10 700 €/an).`
          : optim.revenuFoncierType === 'micro'
            ? `Revenus bruts ${formatMontant(optim.revenuFoncierBrut || 0)} − abattement 30% = ${formatMontant(optim.revenuFoncier)} imposable.`
            : optim.revenuFoncierType === 'reel'
              ? `Résultat foncier net : ${formatMontant(optim.revenuFoncier)} ajouté au revenu global.`
              : "Revenus fonciers imposables ajoutés au revenu global.";
        detailItems.push({
          icon: Home,
          label: foncierLabel,
          value: Math.abs(optim.revenuFoncier),
          colorClass: isDeficit ? "sim-eau" : "sim-marque",
          negative: isDeficit,
          tooltip: foncierTooltip
        });
      }
      // Crédits d'impôt (info line)
      const totalCredits = (optim.creditFormation || 0) + (optim.creditImpotAutre || 0)
        + (optim.creditEmploiDomicile || 0) + (optim.creditGardeEnfants || 0);
      if (totalCredits > 0) {
        detailItems.push({
          icon: GraduationCap,
          label: "Crédits d'impôt",
          value: totalCredits,
          colorClass: "sim-eau",
          negative: true,
          tooltip: "Crédits d'impôt (emploi à domicile, garde d'enfants, autres) soustraits directement de l'impôt. Ne réduisent pas le revenu imposable ; la part qui dépasse l'impôt est remboursée."
        });
      }
    }

    // Crédits d'impôt qui dépassent l'impôt : remboursés, ils s'ajoutent au Super-Net.
    const restitution = result.impotDetails?.restitutionCredits || 0;
    if (restitution > 0) {
      detailItems.push({
        icon: GraduationCap,
        label: "Crédits d'impôt remboursés",
        value: restitution,
        colorClass: "sim-marque",
        negative: false,
        tooltip: "La part de tes crédits d'impôt (emploi à domicile, garde d'enfants…) qui dépasse ton impôt t'est remboursée par le fisc : elle s'ajoute à ton Super-Net.",
      });
    }

    // ========================================
    // 3. REVENU IMPOSABLE (résultat après les 2 déductions)
    // ========================================
    detailItems.push({ 
      icon: Wallet, 
      label: "Revenu imposable", 
      value: result.revenuImposableTotal || result.netAvantImpot, 
      colorClass: "sim-marque",
      negative: false,
      tooltipContent: getRevenuImposableTooltipContent()
    });

    // ========================================
    // 5. IMPÔT (individuel médecin si conjoint, sinon foyer)
    // ========================================
    detailItems.push({ 
      icon: Landmark, 
      label: hasRevenusConjoint ? "Mon impôt (estimé)" : "Impôt sur le revenu", 
      value: hasRevenusConjoint ? impotMedecin : result.impot, 
      colorClass: "sim-eau",
      negative: true,
      tooltipContent: hasRevenusConjoint ? getImpotMedecinTooltipContent() : getImpotTooltipContent()
    });

    if (partie === 'anneau') {
      return (
        <AnneauRepartition
          charges={result.chargesReelles || 0}
          cotisations={result.cotisationsTotales}
          impot={hasRevenusConjoint ? impotMedecin : result.impot}
          superNet={superNetMedecinReel}
          total={revenusTotaux}
        />
      );
    }

    if (partie === 'detail') {
      return (
        <details className="sim-fiche-detail" open={detailOuvertParDefaut}>
          <summary className="sim-fiche-detail-titre">
            <span>Détail{'\u00a0'}: {title}</span>
            <ChevronDown className="sim-chevron h-5 w-5" aria-hidden="true" />
          </summary>
            <div className="space-y-1.5 pt-2">
              {detailItems.map((item, i) => (
                <div
                  key={item.label}
                  className={`sim-ligne-detail${item.parts ? ' sous-total' : ''} flex items-center justify-between`}
                >
                  <div className="flex items-center gap-2">
                    <item.icon className={`h-4 w-4 ${item.colorClass}`} />
                    <span className="sim-ligne-nom">{item.label}</span>
                    {item.badge && (
                      <Badge variant="outline" className="sim-puce ok petite">
                        {item.badge}
                      </Badge>
                    )}
                    {/* Tooltip JSX structuré (premium) */}
                    {item.tooltipContent && (
                      <PremiumTooltip
                        title={item.label}
                        content={item.tooltipContent}
                      >
                        <Info className="sim-aide h-3.5 w-3.5 cursor-help" />
                      </PremiumTooltip>
                    )}
                    {/* Tooltip texte simple (revenus salariés, conjoint, charges) */}
                    {!item.tooltipContent && item.tooltip && (
                      <PremiumTooltip
                        title={item.label}
                        content={<p className="text-sm">{item.tooltip}</p>}
                      >
                        <Info className="sim-aide h-3.5 w-3.5 cursor-help" />
                      </PremiumTooltip>
                    )}
                  </div>
                  <span className={`sim-ligne-valeur ${item.negative ? item.colorClass : ''}`}>
                    {/* Pas de signe devant un montant nul : « -0 € » s'affichait pour un impôt de quelques centimes (§ 9.gi). */}
                    {item.isInfoLine 
                      ? '' 
                      : item.parts
                        ? `-${formatNombre('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(item.parts.reduce((t, v) => t + Math.round(periode === 'mensuel' ? v / 12 : v), 0))}`
                        : `${item.negative && Math.round(periode === 'mensuel' ? item.value / 12 : item.value) !== 0 ? '-' : ''}${formatMontant(item.value)}`
                    }
                  </span>
                </div>
              ))}
            </div>
        </details>
      );
    }

    // La tuile : le régime, son Super-Net (sur jaune pour le régime recommandé), par mois et en part.
    return (
      <div className={`sim-tuile${isRecommended ? ' recommande' : ''}`}>
        {(isRecommended || showWarning) && (
          <div className="sim-tuile-marque">
            {isRecommended ? (
              <Badge className="sim-puce encre">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                Recommandé
              </Badge>
            ) : (
                <PremiumTooltip
                  title="Plafond Micro-BNC"
                  texteVisible
                  content={
                    <p className="text-sm">
                      Tes recettes dépassent {plafondTexte}{' '}€. Vérifie si tu as aussi dépassé ce seuil l'année dernière.
                    </p>
                  }
                >
                  <Badge 
                    variant="outline" 
                    className="sim-puce attn grande cursor-help"
                  >
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    Vérifie
                  </Badge>
                </PremiumTooltip>
            )}
          </div>
        )}
        <h4 className="sim-tuile-nom"><Icon className="h-4 w-4" aria-hidden="true" />{title}</h4>
        <p className="sim-tuile-desc">{description}</p>
        <p className="sim-tuile-label">
          {superNetLabel}
            <PremiumTooltip
              title="Super-Net"
              content={
                <div className="space-y-2">
                  <p className="font-medium">Calcul du Super-Net :</p>
                  <p className="sim-formule">
                    CA - Impôt{hasRevenusConjoint ? " (ta part)" : ""} - Cotisations - Charges
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {hasRevenusConjoint 
                      ? `L'impôt utilisé est ta part estimée (taux ~${nombreFr(tauxMedecin)}\u00a0%), basée sur le taux individualisé DGFiP (défaut depuis sept. 2025).`
                      : type === 'micro-bnc' 
                        ? "En Micro-BNC, l'abattement forfaitaire de 34 % (CGI art. 102 ter) remplace tes charges pour l'impôt. Tu les paies quand même : elles sont retirées du Super-Net, comme au Régime Réel."
                        : "En Régime Réel, charges et cotisations sont déductibles du revenu imposable."
                    }
                  </p>
                </div>
              }
            >
              <Info className="sim-aide h-3.5 w-3.5 cursor-help" />
            </PremiumTooltip>
        </p>
        <p className="sim-tuile-montant">
          <span className="aff sim-supernet-montant">
            <CountUp end={periode === 'mensuel' ? superNetMedecinReel / 12 : superNetMedecinReel} />
            <span className="sim-supernet-euro">€</span>
          </span>
          <span className="sim-supernet-par">{periodeSuffix}</span>
        </p>
        <p className="sim-tuile-soit">
          {periode === 'mensuel'
            ? `soit ${formatNombre('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(superNetMedecinReel)} /an`
            : `soit ${formatNombre('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Math.round(superNetMedecinReel / 12))} /mois`}
          {revenusTotaux > 0 && <> · {Math.round(((superNetMedecinReel || 0) / revenusTotaux) * 100)}{'\u00a0'}% {hasRevenusSalaries ? 'des revenus' : 'du CA'}</>}
        </p>
      </div>
    );
  };

  // Couple dont le conjoint a des revenus (§ 9.gi) : les tuiles montrent le Super-Net du
  // médecin (sa part de l'impôt), la conclusion l'écart du foyer, qui décide du régime. Quand
  // l'impôt du conjoint change d'un régime à l'autre (médecin qui gagne moins que son conjoint),
  // les deux écarts diffèrent : une phrase sous les tuiles le dit, avec l'écart du foyer.
  const foyerMedecin = { revenusSalariesAnnuels, revenusConjointAnnuels, situationFamiliale };
  const ecartTuiles = microBnc
    ? Math.abs(Math.round(superNetDuMedecin(microBnc, foyerMedecin)) - Math.round(superNetDuMedecin(reel, foyerMedecin)))
    : 0;
  const ecartFoyer = microBnc ? Math.abs(Math.round(microBnc.superNet ?? 0) - Math.round(reel.superNet ?? 0)) : 0;
  const noteFoyer = hasRevenusConjoint && microBnc && ecartTuiles !== ecartFoyer
    ? `Chaque Super-Net compte ta part de l'impôt du foyer, au taux individualisé. L'écart de la conclusion, ${formatNombre('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(ecartFoyer)} par an, est celui de ton foyer\u00a0: d'un régime à l'autre, l'impôt de ton conjoint change aussi.`
    : null;

  return (
    <div className="space-y-6">
      {/* Encart pédagogique DOM-TOM si applicable */}
      {domTomInfo && (
        <div
          className="sim-fiche sim-dom"
        >
          <div className="flex items-start gap-3">
            <div className="sim-rond grand flex-shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="sim-fiche-titre">
                  Avantage fiscal DOM : {domTomInfo.territoire}
                </h3>
                <Badge className="sim-puce ok">
                  DOM
                </Badge>
              </div>
              <p className="sim-texte mb-2">
                Ton impôt est réduit de <strong>{Math.round(domTomInfo.tauxAbattement * 100)}{'\u00a0'}%</strong>, dans la limite de{' '}
                <strong>{formatNombre('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(domTomInfo.plafond)}</strong> (CGI, art. 197).
              </p>
              {domTomInfo.abattementApplique && domTomInfo.abattementApplique > 0 && (
                <div className="sim-note ok flex items-center gap-2 mt-2">
                  <TrendingUp className="h-4 w-4" />
                  <span className="sim-note-in sim-fort">
                    Économie réalisée : {formatNombre('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Math.round(domTomInfo.abattementApplique))}
                  </span>
                </div>
              )}
              {/* Phase 4C Bug #14 (Option A) — Disclaimer pédagogique cotisations DOM */}
              <p className="sim-petit mt-2 flex items-start gap-1">
                <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
                <span>{isRSPMUsed
                  ? "Au RSPM, le simulateur applique les taux de la métropole."
                  : lieuExercice === 'mayotte'
                    ? "Mayotte a son propre régime de cotisations : le résultat est une approximation."
                    : "Cotisations aux taux d'outre-mer. À partir des revenus 2025, l'exonération des indépendants d'outre-mer est comptée : 50\u00a0% de moins sur la maladie, les allocations familiales et la CSG-CRDS, ou leur exonération entière les deux premières années d'une activité commencée sur place (la 3e année, la loi donne 75\u00a0% : le simulateur garde 50\u00a0%)."}</span>
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Plafond du Micro-BNC dépassé : dit une fois, dans la conclusion au-dessus des fiches
          (règle des deux années précédentes), et rappelé par « Vérifie » sur la fiche Micro-BNC.
          L'encadré repliable d'ici le disait une troisième fois (MIGRATION.md § 9.ft). */}
      {/* Les deux régimes, en une fiche (§ 9.gh) : deux tuiles côte à côte, l'anneau du régime
          recommandé (les deux anneaux d'avant étaient presque identiques), puis le détail de
          chacun. Les deux fiches faisaient 1 030 px au téléphone. */}
      <section className="sim-fiche sim-comparaison" aria-labelledby="sim-comparaison-titre">
        <h3 id="sim-comparaison-titre" className="sim-fiche-titre">Les deux régimes</h3>
        <div className="sim-tuiles">
          {microBnc ? (
            renderCard('micro-bnc', microBnc, recommande === 'micro-bnc', depassePlafond, 'tuile')
          ) : (
            <div className="sim-tuile">
              <h4 className="sim-tuile-nom"><Calculator className="h-4 w-4" aria-hidden="true" />Micro-BNC</h4>
              <p className="sim-tuile-desc">Calcul indisponible pour le moment.</p>
            </div>
          )}
          {renderCard('reel', reel, recommande === 'reel', false, 'tuile')}
        </div>
        {noteFoyer && (
          <p className="sim-comparaison-note">
            <Info className="h-4 w-4" aria-hidden="true" />
            <span>{noteFoyer}</span>
          </p>
        )}
        <div className="sim-comparaison-anneau">
          <p className="sim-comparaison-sous">
            Où vont tes revenus, {recommande === 'micro-bnc' && microBnc ? 'au Micro-BNC' : 'au régime réel'}
          </p>
          {recommande === 'micro-bnc' && microBnc
            ? renderCard('micro-bnc', microBnc, true, false, 'anneau')
            : renderCard('reel', reel, true, false, 'anneau')}
        </div>
        <div className="sim-details-regimes">
          {microBnc && renderCard('micro-bnc', microBnc, recommande === 'micro-bnc', depassePlafond, 'detail')}
          {renderCard('reel', reel, recommande === 'reel', false, 'detail')}
        </div>
      </section>
    </div>
  );
}
