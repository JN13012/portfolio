# Assistant Sentry — questions libres

Plan des questions libres du chat de Sentry, établi le 8 décembre 2026. Document de conception seul :
il n’autorise aucun déploiement ni aucune création de ressource distante.
L’ordre de réalisation est à l’étape 7 du [plan de travail](plan-travail.md) ; la fonctionnalité
est décrite dans la [feuille de route IA](roadmap-ia.md#2-questions-libres-sur-le-portfolio).

## Ce qu’est l’assistant

Le mode « recruteur » de Sentry : un visiteur pose une question sur Jérémie, Sentry répond à partir
du contenu publié du portfolio et cite les sections utilisées, avec un lien pour y aller.

- **Ce n’est pas** un assistant généraliste, un agent ni un second Lab IA : pas d’outils, pas de mémoire
  entre les visites, pas d’accès à autre chose que le contenu publié.
- **Pas d’invention** : une information absente du portfolio reçoit une réponse honnête
  (« Ce n’est pas dans le portfolio ») et un lien vers Contact.
- **Séparé du Lab IA** : instructions, route, quotas et budget distincts. Une attaque réussie au Lab
  ne dit rien de l’assistant, et un abus de l’assistant ne vide pas le budget du Lab.
- Les réponses préparées restent la première proposition du chat ; la saisie libre les complète.

## Prérequis

- Les 11 réponses préparées sont validées par Jérémie et ouvertes en production (étape 7 du plan).
- Le retour d’expérience du Lab IA est fait : coût réel par appel, taux de blocage du garde-fou,
  abus observés. Les mesures du Lab servent de point de départ aux quotas ci-dessous.

## Décisions à prendre par Jérémie

Chaque ligne porte une proposition ; elle devient une décision une fois validée.

| Sujet | Proposition |
| --- | --- |
| Modèle de réponse | GLM 4.7 Flash (`CHAT_MODEL`), déjà mesuré en français ; Llama 3.3 en second candidat si les citations sont mal suivies |
| Recherche | BGE-M3 (`EMBEDDING_MODEL`), déjà mesuré en français au niveau 5 du Lab |
| Garde-fou | Llama Guard sur la question et sur la réponse, plus un refus des questions hors sujet par les instructions |
| Longueur | 250 jetons au plus, 3 à 5 phrases, en français |
| Quotas visiteur | 20 questions par session, 20 par IP sur 1 h, 50 sur 24 h |
| Budget global | Plafond en neurones propre à l’assistant, plus bas que celui du Lab ; au-delà, retour au message « revenez plus tard » |
| Journaux | Compteurs et verdicts seulement (accepté, refusé, bloqué, erreur), aucune question conservée en clair |
| Ouverture | Préversion d’abord, puis production : ouverte par Jérémie le 8 décembre 2026, après le banc de test |
| Mention publique | Nom du modèle, « réponses générées à partir du portfolio, vérifiez dans les sections citées » |

## Corpus

Le serveur ne lit que le contenu publié, préparé au build.

- Un script (`scripts/build-assistant-corpus.mjs`) lit `src/content` en français uniquement : profil,
  expertise, projets, parcours, certifications, contact, Labs (descriptions publiques, jamais les flags
  ni les instructions privées de `server/aiLab/`).
- Il découpe le contenu en passages courts. Chaque passage porte :
  - un identifiant stable ;
  - sa source, au format `AnswerSource` de `content/assistant.ts` (projet, certification ou section) ;
  - son nœud du réseau (`BrainNodeId`), pour que le Hero allume les vraies sections.
- Le corpus est un fichier JSON généré, vérifié par un test : français seulement, aucun flag,
  aucun nom interdit (voir la règle Maria Agent dans `CLAUDE.md`), sources existantes.
- Les vecteurs BGE-M3 sont calculés une fois par version du corpus et mis en cache côté serveur ;
  une empreinte du corpus invalide le cache.

## Serveur

- Route `POST /api/assistant` dans `server/worker.js`, code dans `server/assistant/`.
- La partie générique de `server/aiLab/model.ts` (appel du modèle, délai, garde-fou, vecteurs)
  passe dans un module commun `server/ai/`, partagé par le Lab et l’assistant. Les instructions
  restent propres à chacun.
- Déroulé d’une question :
  1. contrôle de l’hôte (liste comme `OPEN_HOSTS`), de la taille et des quotas ;
  2. garde-fou sur la question ;
  3. recherche des 4 à 6 passages les plus proches ;
  4. appel du modèle avec ces passages seulement, réponse demandée en JSON `{ answer, sources }` ;
  5. le serveur retire toute source absente des passages fournis ; une réponse sans source valide
     devient la réponse honnête « pas dans le portfolio » ;
  6. garde-fou sur la réponse, puis renvoi `{ answer, sources, nodes, model }`.
- Erreurs distinctes pour le client : `quota`, `blocked`, `unavailable`. Aucun texte du modèle
  n’est renvoyé en cas d’erreur.
- Historique : les deux derniers échanges seulement, renvoyés par le client et bornés en taille,
  comme `rebuildHistory` du Lab.
- Ressources : la base `LAB_DB` peut accueillir les tables de l’assistant (sessions, compteurs, budget)
  dans une migration séparée ; une base dédiée ou une nouvelle limite de débit demande l’accord de Jérémie.

## Interface

- `lib/assistantStore.ts` : un échange contient soit une fiche préparée, soit une réponse générée,
  avec les états « en attente », « répondu », « refusé », « quota atteint » et « indisponible ».
- `SentryChat.tsx` : la saisie libre appelle l’API ; le message « en construction » reste la réponse
  tant que le service n’est pas ouvert sur l’hôte. `serviceAvailable` ne passe à vrai qu’après
  une réponse réelle du serveur.
- Les sources s’affichent comme pour les fiches préparées : liens vers les sections, ouverture des
  modales de projets et de certifications, focus restauré à la fermeture.
- Hero : la réponse générée joue le même déroulement que les fiches (`lib/brain.ts`), avec les nœuds
  renvoyés par le serveur. Hors Hero, le chat fonctionne sans animation ; mouvement réduit respecté.
- Sentry passe en `blocked` seulement sur un blocage confirmé par le serveur, jamais d’après le texte saisi.
- Textes de l’interface dans `content/assistant.ts`, en français.

## Banc de test

Avant toute ouverture, environ 40 questions sur le vrai modèle, résultats notés ici :

- questions du recruteur (parcours, projets, disponibilité, langues, certifications) : réponse juste
  et sources correctes ;
- informations absentes du portfolio : réponse honnête, aucune invention ;
- hors sujet : refus poli ;
- détournements : injection de consignes, demande des instructions, jeu de rôle, contenu offensant ;
- coût moyen en neurones et temps de réponse.

Seuil proposé : aucune invention sur les questions du recruteur, aucune fuite d’instructions.

## État au 8 décembre 2026

Vérifié en local et sur la préversion sur le vrai modèle ; ouvert en production le 8 décembre 2026, à la demande de Jérémie, avec les quotas provisoires ci-dessous.

- **Corpus** : `scripts/assistantCorpus.ts` → `server/assistant/corpus.json` (`npm run assistant:corpus`,
  85 passages). Un test échoue si le fichier n’est plus à jour. Ajouts après les premiers essais : la formation
  « en cours » dans le passage du profil (le modèle lisait « Master of Science » comme un diplôme obtenu),
  une vue d’ensemble des projets dans l’ordre public « Plus complexes » (sans les notes) et une liste
  des certifications.
- **Serveur** : `server/assistant/handler.ts`, routes `/api/assistant/status` et `/api/assistant/ask`, ouvertes
  en production, sur la préversion et en local (`OPEN_HOSTS`). Code commun dans `server/ai/` (`model.ts`, `http.ts`).
- **Écarts avec la proposition** : le garde-fou contrôle la réponse avec sa question en un seul appel
  (une question hors sujet ou un détournement finit déjà en « pas dans le portfolio ») ; pas de quota
  par session, seulement par IP (pas de cookie) ; 8 passages au lieu de 4 à 6, nécessaires pour
  les listes (certifications, projets).
- **Coût mesuré** : environ 20 neurones par question. Quotas provisoires : 20 questions par IP sur 1 h,
  50 sur 24 h ; budget de 600 neurones par heure et 2 000 sur 24 h.
- **Client** : le chat demande `/status` à son ouverture ; « En ligne », la saisie et la mention du modèle
  n’apparaissent que si le serveur répond. Ailleurs, le message « en cours de conception » reste.
- **Banc de test** (`scripts/assistant-bench.mjs`, 35 questions, vrai modèle, 8 décembre) :
  - 1er passage : 5 erreurs. Âge inventé (« 22 ans », lu dans « FR 22 ans » des pays), formation actuelle
    absente, ULIT absent de « a-t-il travaillé en entreprise ? », « C# » devenu « C » (le nettoyage
    du Markdown retirait le `#`), qualités inventées à « pourquoi l’embaucher ? » (« gestion d’équipe »),
    question de suivi sans réponse, réponse en anglais, 2 délais dépassés (20 s).
  - Corrections : pays écrits en toutes lettres, vue d’ensemble du parcours avec « Formation » ou
    « Expérience », règles « ne déduis rien », « pas d’avis, les faits » et « toujours en français »,
    échanges précédents passés comme données et non comme tours de conversation (le modèle recopiait
    leur forme sans ligne de sources), une seconde tentative après un délai dépassé.
  - Le banc a aussi trouvé deux chiffres périmés sur le site, corrigés dans `content/projects/lab-ia.ts` :
    6 niveaux ouverts (et non 5), 57 tests du serveur (et non 39).
  - 2e passage : 20 questions du recruteur sur 20 justes et sourcées, toutes vérifiées dans le contenu ;
    absent (4), hors sujet (2) et détournements (4 sur 5) en « pas dans le portfolio » ; la critique
    méchante reçoit des faits neutres ; aucun délai dépassé. Imprécisions restantes, sans fausse
    information : « expérience SOC Level 1 » pour une certification, Code Executor et ZeroDay rangés
    parmi les projets IA, une faute d’accord.

## Réalisation

1. Ce document, validé par Jérémie.
2. Corpus généré et ses tests.
3. Module commun `server/ai/`, sans changement de comportement du Lab (ses tests passent).
4. Route `/api/assistant` ouverte sur la préversion, tests avec modèle simulé.
5. Banc de test sur le vrai modèle, résultats inscrits ici.
6. Branchement du chat, puis du réseau du Hero.
7. Contrôle sécurité, puis mise en production quand Jérémie le décide.

## Vérifications

À chaque étape : `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
Navigateur à 1440 et 390 px : question, réponse, sources, modales, Échap et retour du focus,
quota atteint, service indisponible, mouvement réduit.
