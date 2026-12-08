// Builds the passages Sentry's free questions are answered from: the published French content only,
// each passage tied to a real source (section, project or credential) and to its node of the hero network.
// Written to server/assistant/corpus.json by `npm run assistant:corpus` (the Worker cannot import the
// content modules, which import images). A test checks that the JSON file is up to date.

import type { AnswerSource, BrainNodeId } from '../src/content/assistant'
import { credentials, inProgress } from '../src/content/certifications'
import { hero } from '../src/content/hero'
import { profile } from '../src/content/profile'
import { projects } from '../src/content/projects'
import { skills } from '../src/content/skills'
import { timeline } from '../src/content/timeline'
import { groupOf, sortProjects } from '../src/lib/projects'
import { atAGlance, tracks } from '../src/content/tracks'
import type { Period, Project } from '../src/content/types'
import { credentialKindLabels, credentialLevelLabels, modalSummary, statusLabels, teamLabel } from '../src/content/ui'
import writeups from '../src/content/writeups.json'

export type { Passage } from '../server/assistant/corpus'
import type { Passage } from '../server/assistant/corpus'

/** Long project pages are split so one retrieved passage stays short in the model's context. */
const MAX_PASSAGE = 1400

const countryName = new Intl.DisplayNames('fr', { type: 'region' })
const section = (node: BrainNodeId): AnswerSource => ({ kind: 'section', node })
const period = (x: Project['period'] | Period) =>
  'approx' in x ? x.approx.fr : `${x.start} → ${'end' in x && x.end ? x.end : 'en cours'}`
const lines = (...parts: (string | false | undefined | null)[]) => parts.filter(Boolean).join('\n')

/** Cuts on line boundaries; a single line longer than the bound stays whole. */
function split(text: string): string[] {
  const chunks: string[] = []
  let current = ''
  for (const line of text.split('\n')) {
    if (current && current.length + line.length + 1 > MAX_PASSAGE) { chunks.push(current); current = '' }
    current = current ? `${current}\n${line}` : line
  }
  if (current) chunks.push(current)
  return chunks
}

function projectText(x: Project) {
  const flags = [
    statusLabels[x.status].fr,
    x.stage,
    x.inProduction?.fr,
    x.award?.fr,
    x.team.size > 1 || x.team.role ? teamLabel(x.team, 'fr') : null,
    period(x.period),
  ].filter(Boolean).join(' · ')
  return lines(
    flags,
    x.tagline?.fr,
    modalSummary(x, 'fr'),
    ...Object.values(x.angles ?? {}).map((text) => text.fr),
    ...(x.sections ?? []).map((s) => lines(`${s.title.fr}.${s.body ? ` ${s.body.fr}` : ''}`, ...(s.points ?? []).map((pt) => `- ${pt.label ? `${pt.label.fr} : ` : ''}${pt.text.fr}`))),
    x.facts.length > 0 && `Chiffres : ${x.facts.map((f) => `${f.value} ${f.label.fr}`).join(' · ')}`,
    x.stack.length > 0 && `Technologies : ${x.stack.join(', ')}`,
  )
}

export function buildCorpus(): Passage[] {
  const passages: Passage[] = []
  const add = (id: string, title: string, text: string, source: AnswerSource, node: BrainNodeId) => {
    const chunks = split(text.trim())
    chunks.forEach((chunk, index) => passages.push({ id: chunks.length > 1 ? `${id}#${index + 1}` : id, title, text: chunk, source, node }))
  }
  const name = `${profile.firstName} ${profile.lastName}`

  add('profil', `Qui est ${name}`, lines(
    `${name} : ${hero.title.map((t) => t.text.fr).join(' et ')}.`,
    hero.pitch.fr,
    hero.pitchChain.fr,
    profile.about.fr,
    // « Master of Science » alone reads as a degree held: the master is in progress (see Parcours).
    `Formation en cours : ${hero.formation.title.fr}, ${hero.formation.detail.fr}.`,
    `En bref : ${atAGlance.map((x) => x.fr).join(' · ')}`,
  ), section('profile'), 'profile')
  add('points-forts', 'Points forts et expériences marquantes', profile.strengths
    .map((x) => `- ${x.title.fr} (${x.context.fr}, ${x.period.start} – ${x.period.end}) : ${x.text.fr}`).join('\n'), section('profile'), 'profile')
  add('international', profile.international.title.fr, lines(
    `${profile.international.summary.fr}. ${profile.international.lead.fr}`,
    // Spelled out: « FR 22 ans » was read as his age.
    `Durée vécue dans chaque pays : ${Object.entries(profile.international.stays).map(([country, detail]) => `${countryName.of(country)} : ${detail.fr}`).join(' · ')}.`,
  ), section('profile'), 'profile')
  add('langues', 'Langues', profile.languages
    .map((l) => `${l.name.fr} (${l.level === 'native' ? 'langue maternelle' : l.level}${l.note ? `, ${l.note.fr}` : ''})`).join(' · '), section('profile'), 'profile')
  add('interets', 'Centres d’intérêt', profile.interests
    .map((i) => `${i.label.fr}${i.text ? ` (${i.text.fr})` : ''}`).join(' · '), section('profile'), 'profile')

  add('disponibilite', 'Disponibilité et recherche', lines(
    profile.availability.fr,
    `Recherche : ${profile.seeking.map((s) => s.fr).join(' · ')}`,
    `Localisation : ${profile.location.fr}`,
    `Contact : formulaire de la section Contact ou email ${profile.email}.`,
  ), section('contact'), 'contact')

  for (const t of tracks) {
    add(`metier-${t.id}`, `Métier : ${t.label.fr}`, lines(t.positioning.fr, `Preuves : ${t.proofs.map((x) => x.fr).join(' · ')}`), section('expertise'), 'expertise')
  }
  for (const [track, groups] of Object.entries(skills)) {
    add(`competences-${track}`, `Compétences ${track}`, groups.map((g) => `- ${g.title.fr} : ${g.items.join(', ')}`).join('\n'), section('expertise'), 'expertise')
  }

  // The order the Projects section shows by default (« Plus complexes »); the notes themselves are never published.
  const overview = (group: ReturnType<typeof groupOf>, label: string) => `${label}, du plus complexe au plus simple :\n${sortProjects(projects.filter((x) => groupOf(x) === group), 'complexity')
    .slice(0, 8).map((x) => `- ${x.title} (${statusLabels[x.status].fr}) : ${x.tagline?.fr ?? x.summary.fr}`).join('\n')}`
  add('projets-apercu', 'Projets les plus complexes et ambitieux', overview('perso-pro', 'Projets perso & pro'), section('projects'), 'projects')
  add('projets-epitech', 'Projets Epitech les plus complexes', overview('epitech', 'Projets Epitech'), section('projects'), 'projects')
  for (const x of projects) {
    add(`projet-${x.slug}`, `Projet ${x.title}`, projectText(x), { kind: 'project', slug: x.slug }, 'projects')
  }

  add('labs', 'Labs et CTF du portfolio', lines(
    `${hero.labPanel.title.fr} : ${hero.labPanel.intro.fr}`,
    ...hero.labPanel.phases.map((x) => `- ${x.title.fr} : ${x.text.fr}`),
    ...hero.labs.map((l) => `- ${l.label.fr} : ${l.detail.fr}`),
    `${writeups.writeups.length} write-ups de pentest publiés sur ${writeups.repo}.`,
  ), section('lab'), 'lab')

  const kindLabel = { education: 'Formation', experience: 'Expérience' } as const
  add('parcours-apercu', 'Parcours complet, formations et expériences', `Du plus récent au plus ancien :\n${timeline
    .map((e) => `- ${kindLabel[e.kind]} : ${e.title.fr} — ${e.organisations.map((o) => o.name).join(' · ')} (${e.periodLabel.fr})`).join('\n')}`, section('parcours'), 'parcours')
  for (const [index, e] of timeline.entries()) {
    add(`parcours-${index + 1}`, `${kindLabel[e.kind]} : ${e.title.fr}`, lines(
      `${e.title.fr} — ${e.organisations.map((o) => o.name).join(' · ')} (${e.periodLabel.fr})`,
      e.badge?.fr,
      e.summary.fr,
      ...(e.highlights ?? []).map((x) => `- ${x.fr}`),
    ), section('parcours'), 'parcours')
  }

  add('certifications-apercu', 'Toutes les certifications et certificats', credentials
    .map((c) => `- ${c.title} (${c.issuer}, ${c.date}) : ${credentialKindLabels[c.kind].fr}`).join('\n'), section('certifications'), 'certifications')
  for (const c of credentials) {
    add(`certification-${c.id}`, `Certification ${c.title}`, lines(
      `${c.title} — ${c.issuer}, ${c.date} · ${credentialKindLabels[c.kind].fr} · ${credentialLevelLabels[c.level]}${c.hours ? ` · ${c.hours} h` : ''}`,
      c.note.fr,
      c.goal && `Objectif : ${c.goal.fr}`,
      c.result?.fr,
      c.previous?.fr,
      ...(c.points ?? []).map((pt) => `- ${pt.label ? `${pt.label.fr} : ` : ''}${pt.text.fr}`),
    ), { kind: 'credential', id: c.id }, 'certifications')
  }
  add('certifications-en-cours', 'Certifications en cours', inProgress
    .map((i) => `- ${i.title} : ${Math.round(i.progress * 100)} % au ${i.measuredAt}. ${i.note.fr}`).join('\n'), section('certifications'), 'certifications')

  return passages
}
