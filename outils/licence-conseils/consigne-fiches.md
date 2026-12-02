# Consigne : des relevés aux fiches

Tu transformes des relevés (`outils/licence-conseils/releves/<zone>.json`, écrits par d'autres, avec
citations et URL) en fiches pour le site, au format `ConseilLicence` de
`src/data/licenceConseils.ts` (lis ce fichier : les commentaires disent chaque champ). Une fiche par
conseil, toutes dans un tableau JSON, dans le fichier indiqué. Lis aussi
`src/pages/licence-remplacement/[conseil].astro` et `src/lib/licence-conseils.ts` pour voir comment
chaque champ s'affiche (phrases complètes, affichées telles quelles).

Règles, sans exception :
1. **Rien d'inventé.** Chaque information vient d'une citation du relevé. Une information absente
   reste `null` (ou `[]` pour `aSavoir`). Jamais de règle « habituelle » glissée dans un champ du conseil.
2. **E-mail, téléphone, adresse, URL** : copiés à l'identique du relevé (et seulement ceux du conseil,
   jamais une adresse nominative). `email` : celle que le conseil donne pour la licence ou les
   étudiants, sinon son adresse générale `cd.XX@ordre.medecin.fr` publiée. `site` : l'accueil du site
   du conseil tel que relevé ; si le conseil n'a pas de site, la page du Conseil national qui donne ses
   coordonnées, si le relevé en cite une.
3. **`action`** :
   - `mail` seulement si le conseil dit qu'on lui envoie la demande (première demande) par e-mail ;
   - `monespace` si c'est par la messagerie de Mon Espace Médecin ;
   - `courrier` si c'est par courrier ou dépôt sur place (et qu'il publie un questionnaire en `formulaire`) ;
   - `rdv` si une prise de rendez-vous par téléphone ouvre la démarche ;
   - `page` sinon (rien de publié sur le canal).
4. **`envoi`** : UNE phrase (deux au plus) qui dit comment envoyer, au tutoiement, fidèle au relevé,
   avec ce qui compte (originaux exigés, entretien, rendez-vous, rien par e-mail…). Si le canal n'est
   pas publié : « Le conseil ne précise pas comment envoyer la demande : appelle-le ou écris-lui avant. »
5. **`pieces`** : la liste du conseil, une pièce par élément, reformulée court et clair (« 2 photos
   d'identité », « Copie de ta pièce d'identité, certifiée conforme de ta main »…), sans perdre une
   condition (originaux, « seul ce document sera accepté », MG / autres spécialités : écris les deux
   variantes dans l'élément). `null` si le conseil ne publie pas sa liste.
6. **`dateFin`, `delai`, `frais`, `renouvellement`, `docteurJunior`, `disponibilite`** : une ou deux
   phrases complètes au tutoiement, fidèles au relevé, terminées par un point. `dateFin` commence par
   « Jusqu'au … » quand le conseil donne une date. Si le relevé signale une date douteuse (« 31
   novembre », date contraire à d'autres pages du conseil), écris-la telle que publiée et ajoute
   « (date publiée par le conseil : à lui faire confirmer) ». `frais` : `null` si rien n'est publié.
7. **`aSavoir`** : 0 à 4 phrases courtes sur les consignes propres au conseil (entretien, fichiers à
   renommer, CV, assurance, conseil compétent…). Pas de répétition de `envoi` ou `pieces`.
8. **Champs de présentation** : `slug` (ville en minuscules sans accents : `lille`, `lyon`,
   `clermont-ferrand`, `saint-etienne`, `nimes`…), `ville`, `aVille` (« à Lille », « à Nancy »),
   `region` (exactement une valeur de `REGIONS` dans `src/lib/licence-conseils.ts`), `departement`
   (« Nord (59) »), `duDepartement` (« du Nord », « de la Loire », « du Bas-Rhin », « de la
   Meurthe-et-Moselle »…), `nomConseil` (« conseil départemental de l'Ordre des médecins du Nord »,
   minuscule initiale : la phrase commence par « Au »), `facs` (noms courts des facultés, ex.
   « Université de Lille », « Université catholique de Lille »), `sources` (les URL lues du relevé,
   officielles), `verifieLe` : « 2026-12-03 ».
9. Apostrophes typographiques (’) dans les textes. Aucun mot anglais.
10. Si un conseil n'a presque rien publié, la fiche existe quand même : `action: 'page'` (ou `rdv` si
    seul un téléphone est connu, en le disant dans `envoi`), `pieces: null`, et `aSavoir` dit
    « Le conseil ne publie pas sa démarche en ligne : appelle-le avant d'envoyer ton dossier. »

Réponds par la liste des fiches écrites et, pour chacune, ce qui est resté `null` et tout point douteux.
