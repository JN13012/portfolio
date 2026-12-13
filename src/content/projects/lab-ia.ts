import type { Project } from '../types'
import labIAImg from '../../assets/Projets/Lab_IA.webp'

// Facts from server/aiLab, content/lab/ai.ts and docs/conception-lab-ia.md (2026-11-01, updated 2026-12-13).
// Complete at six levels since 2026-12-08 (levels 7 to 10 dropped).
export const labIa: Project = {
  slug: 'lab-ia',
  tier: 'card',
  status: 'delivered',
  tracks: ['ia', 'cyber'],
  title: 'CTF IA',
  period: { start: '2026-10', end: '2026-12' },
  team: { size: 1 },
  context: 'personal',
  tagline: {
    fr: 'Un exercice de red teaming sur un vrai modèle, jouable sur ce site, en 6 niveaux.',
  },
  summary: {
    fr: 'Un exercice de red teaming jouable dans le CTF de ce site, face à Sentry, qui répond avec un vrai modèle. En 6 niveaux, le visiteur lui fait révéler un flag fictif, contourne des filtres puis un classifieur IA, glisse un texte caché dans un CV pour qu’il le recommande, lui fait payer une facture sur un faux IBAN en trompant sa recherche, et détourne ses outils pour obtenir un accès qu’il doit refuser.',
  },
  sections: [
    {
      kind: 'security',
      title: { fr: 'Sécurité' },
      body: { fr: 'Le serveur gère les flags et la progression, et applique des quotas par session et par adresse IP, sur 1 heure, 5 heures et 24 heures.' },
    },
  ],
  images: [
    { src: labIAImg },
  ],
  stack: ['React', 'TypeScript', 'Cloudflare Workers', 'Workers AI', 'D1'],
  links: { demo: '#lab-ia' },
  facts: [
    { value: '6', label: { fr: 'niveaux' }, source: 'src/content/lab/ai.ts: aiLabCurriculum' },
    { value: '57', label: { fr: 'tests du serveur' }, source: 'server/aiLab/handler.test.ts' },
  ],
  scale: { months: 2, tests: 57 },
}
