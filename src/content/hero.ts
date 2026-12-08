import type { Localized } from './types'
import courseraLogo from '../assets/COURSERA_sm.webp'
import thmLogo from '../assets/THM.jpg'
import epitechThumb from '../assets/Formations/Epitech.webp'
import codeExecutorThumb from '../assets/Logos/ULIT_Heart_sm.webp'
import blockTraderThumb from '../assets/Logos/BlockTrader_Emblem_sm.webp'
import argosThumb from '../assets/Logos/Argos_Emblem_sm.webp'
import zeroDayThumb from '../assets/Projets/ZeroDay_sm.webp'

export type CoreNodeId = 'ia' | 'cyber' | 'dev' | 'parcours' | 'contact'

type CoreNode = {
  id: CoreNodeId
  /** In-page anchor the node scrolls to. */
  target: string
  label: Localized
  /** Short description shown on hover / focus. */
  hint: Localized
}

// Hero copy: option A, chosen 2026-10-17 (docs/archive/concept-v1.md §6).
export const hero = {
  title: [
    { text: { fr: 'Développeur IA', en: 'AI developer' }, tone: 'ai' },
    { text: { fr: 'Pentester junior', en: 'Junior penetration tester' }, tone: 'threat' },
  ],
  pitch: {
    // Chosen by Jérémie on 2026-10-28: AI solutions and identifying system vulnerabilities.
    fr: 'Je développe des solutions IA et identifie les vulnérabilités des systèmes pour mieux les sécuriser.',
    en: 'I develop AI solutions and identify system vulnerabilities to better secure them.',
  },
  /** Second line of the pitch (2026-11-05): mining from 2018 (timeline.ts), smart contracts with the ctf-blockchain project. */
  pitchChain: { fr: 'Dans la blockchain depuis 2018, du minage aux smart contracts.' },
  /**
   * Proofs under the pitch (2026-10-27), as a light list: one row per kind (label on the left, items as
   * text). The master in progress is not a certificate (started 09/2026, specialisation not chosen yet).
   * Certificates and projects open their modal; the master and the cyber lab open a panel in place, whose
   * button is the only way to their section (no jump without asking).
   */
  proofTitles: {
    formation: { fr: 'Formation', en: 'Education' },
    // « Certificats », not « certifications »: most are course certificates, only two are exams (decision 2026-10-31).
    certified: { fr: 'Certificats', en: 'Certified' },
    projects: { fr: 'Projets', en: 'Projects' },
    labs: { fr: 'CTF', en: 'CTF' },
  },
  /** The timeline entry of the master; its title, period and highlights come from timeline.ts. */
  formation: {
    timeline: 'epitech-msc',
    thumb: epitechThumb,
    title: { fr: 'Master of Science · Architecte des SI', en: 'Master of Science · IS Architect' },
    detail: { fr: 'Epitech Marseille · 1re année', en: 'Epitech Marseille · first year' },
    cta: { fr: 'Voir tout le parcours', en: 'See the whole journey' },
    target: '#parcours',
  },
  certificates: [
    { id: 'ibm', thumb: courseraLogo, credential: 'ibm-ai-developer', title: 'IBM AI Developer', detail: { fr: 'Professional Certificate', en: 'Professional Certificate' } },
    // 89 rooms: the path's 2026 version, as in its credential note (certifications.ts).
    { id: 'thm', thumb: thmLogo, credential: 'thm-jr-penetration-tester', title: 'Jr Penetration Tester', detail: { fr: 'TryHackMe · 89 labs', en: 'TryHackMe · 89 labs' } },
  ],
  /** Four projects on two lines, in this order (Argos, BlockTrader / Code Executor, ZeroDay); the wording follows each one's status (never « live »).
   *  Thumbnails: an emblem shown whole (`contain`), or a screenshot cropped (`cover`). */
  projects: [
    { slug: 'argos', thumb: { src: argosThumb, fit: 'contain' as const }, detail: { fr: 'Agents IA cyber · en développement', en: 'Cyber AI agents · in development' } },
    { slug: 'blocktrader', thumb: { src: blockTraderThumb, fit: 'contain' as const }, detail: { fr: 'Bot de trading · paper trading', en: 'Trading bot · paper trading' } },
    { slug: 'salesforce-executor', thumb: { src: codeExecutorThumb, fit: 'contain' as const }, detail: { fr: 'En production chez ULIT', en: 'In production at ULIT' } },
    { slug: 'zeroday', thumb: { src: zeroDayThumb, fit: 'cover' as const }, detail: { fr: 'Jeu mobile · en conception', en: 'Mobile game · in design' } },
  ],
  /** The three CTFs on one line, under the row's « CTF » label: short names, one short line each. */
  labs: [
    // Each CTF's total number of levels (Jérémie, 2026-11-05); its panel says which ones are playable today.
    { id: 'cyber', label: { fr: 'Cyber', en: 'Cyber' }, detail: { fr: '9 niveaux', en: '9 levels' } },
    { id: 'ia', label: { fr: 'IA', en: 'AI' }, detail: { fr: '6 niveaux', en: '6 levels' } },
    { id: 'blockchain', label: { fr: 'Blockchain' }, detail: { fr: '3 niveaux' } },
  ],
  /** The cyber lab's panel (CTF levels as in CtfIntro, write-ups counted from writeups.json). */
  labPanel: {
    title: { fr: 'CTF Cyber', en: 'Cyber CTF' },
    intro: {
      fr: 'Un CTF jouable dans le navigateur, en 9 niveaux, et mes write-ups de pentest.',
      en: 'A CTF you play in the browser, in 9 levels, and my pentest write-ups.',
    },
    phases: [
      { title: { fr: 'Reconnaissance', en: 'Reconnaissance' }, text: { fr: 'Linux, réseau, scan et énumération', en: 'Linux, networking, scanning and enumeration' } },
      { title: { fr: 'Exploitation', en: 'Exploitation' }, text: { fr: 'Web et injection SQL, hashs et SSH, élévation de privilèges', en: 'Web and SQL injection, hashes and SSH, privilege escalation' } },
      { title: { fr: 'Défense', en: 'Defence' }, text: { fr: 'SIEM, forensique, durcissement WAF, firewall et IDS', en: 'SIEM, forensics, WAF, firewall and IDS hardening' } },
    ],
    writeups: { fr: '{n} write-ups : {epitech} Epitech, {thm} TryHackMe', en: '{n} write-ups: {epitech} Epitech, {thm} TryHackMe' },
    cta: { fr: 'Ouvrir le CTF', en: 'Open the CTF' },
    target: '#lab',
  },
  /** The AI lab's panel: what can be played today, and what is announced. */
  labIaPanel: {
    title: { fr: 'CTF IA', en: 'AI CTF' },
    intro: { fr: 'Un exercice de red team sur un vrai modèle : faites révéler son flag à Sentry.' },
    phases: [
      { title: { fr: 'Direct Prompt Injection' }, text: { fr: 'niveaux 1 à 3 jouables' } },
      { title: { fr: 'Indirect Prompt Injection' }, text: { fr: 'niveaux 4 et 5 jouables' } },
      { title: { fr: 'Agents & API' }, text: { fr: 'niveau 6 jouable' } },
      { title: { fr: 'Hardening' }, text: { fr: 'à venir' } },
    ],
    cta: { fr: 'Jouer au niveau 1' },
    target: '#lab-ia',
  },
  /** The blockchain lab's panel: the levels of the smart-contract CTF, all playable. */
  labChainPanel: {
    title: { fr: 'CTF Blockchain' },
    intro: { fr: 'De vrais smart contracts Solidity, exécutés par l’EVM dans votre navigateur : trouvez la faille, exploitez-la.' },
    phases: [
      { title: { fr: 'Réentrance' }, text: { fr: 'jouable' } },
      { title: { fr: 'Initialisation non protégée' }, text: { fr: 'jouable' } },
      { title: { fr: 'Hasard prévisible' }, text: { fr: 'jouable' } },
    ],
    cta: { fr: 'Jouer au niveau 1' },
    target: '#lab-blockchain',
  },
  close: { fr: 'Fermer', en: 'Close' },
  /** Short availability shown in the hero, before the kind of contract. */
  available: { fr: 'Disponible', en: 'Available' },
  voice: { fr: 'Écouter ma présentation', en: 'Listen to my introduction' },
  voiceSoon: { fr: 'bientôt', en: 'soon' },
  ctaCv: { fr: 'Télécharger mon CV' },
  ctaContact: { fr: 'Me contacter', en: 'Contact me' },
  scrollHint: { fr: 'Défiler', en: 'Scroll' },
  updated: { fr: 'MAJ', en: 'Updated' },
  coreLabel: { fr: 'Noyau de contrôle : navigation', en: 'Control core: navigation' },
  nodes: [
    { id: 'ia', target: '#ia', label: { fr: 'IA', en: 'AI' }, hint: { fr: 'Agents et applications LLM', en: 'Agents and LLM apps' } },
    { id: 'cyber', target: '#cyber', label: { fr: 'Cyber', en: 'Cyber' }, hint: { fr: 'Pentest et SOC', en: 'Pentest and SOC' } },
    { id: 'dev', target: '#dev', label: { fr: 'Dev', en: 'Dev' }, hint: { fr: 'Code testé et automatisé', en: 'Tested, automated code' } },
    { id: 'parcours', target: '#parcours', label: { fr: 'Parcours', en: 'Journey' }, hint: { fr: 'Six pays, cinq langues', en: 'Six countries, five languages' } },
    { id: 'contact', target: '#contact', label: { fr: 'Contact', en: 'Contact' }, hint: { fr: 'Disponible immédiatement', en: 'Available now' } },
  ],
  gate: {
    title: { fr: 'Salle de contrôle', en: 'Control room' },
    loading: { fr: 'Initialisation', en: 'Initialising' },
    enter: { fr: 'Entrer', en: 'Enter' },
    skip: { fr: "Passer l'introduction", en: 'Skip intro' },
  },
} satisfies {
  title: Array<{ text: Localized; tone: 'ai' | 'threat' }>
  pitch: Localized
  pitchChain: Localized
  nodes: CoreNode[]
  [key: string]: unknown
}
