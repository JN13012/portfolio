import { Fragment, useEffect, useRef, type Dispatch, type FormEvent } from 'react'
import { Lock, Send, ShieldCheck, Terminal } from 'lucide-react'
import { aiLabCurriculum, aiLabLevels, aiLabSuccess, aiLabUnavailable, defensePanelCopy, isAgentLevel, isDocumentLevel, isInboxLevel, poisonedCv, poisonedInbox } from '../../../content/lab/ai'
import { AgentBrief, AgentCalls, AgentShare } from './AgentTools'
import { labReducer, type LabState } from './labState'
import { LabNavigation } from '../LabNavigation'
import { PoisonedCv } from './PoisonedCv'
import { PoisonedInbox } from './PoisonedInbox'

const levelCount = String(aiLabCurriculum.reduce((count, part) => count + part.levels.length, 0)).padStart(2, '0')

type Props = {
  state: LabState
  dispatch: Dispatch<Parameters<typeof labReducer>[1]>
  available: boolean
  onSend: () => void
  onValidate: () => void
  onDetails: () => void
  onPresentation: () => void
  curriculumOpen: boolean
}

export function AttackConsole({ state, dispatch, available, onSend, onValidate, onDetails, onPresentation, curriculumOpen }: Props) {
  const history = useRef<HTMLDivElement>(null)
  const level = aiLabLevels[state.level - 1]!
  const attempts = state.attempts.filter(attempt => attempt.result.level === state.level)
  // The new-conversation button only resets what goes back to the model, so the console marks where that happened.
  const inConversation = attempts.filter(attempt => attempt.result.id > state.conversationStart).length
  const breakAfter = inConversation < attempts.length ? attempts[attempts.length - inConversation - 1]!.result.id : null
  useEffect(() => {
    const node = history.current
    // A document opens at its top, where the mission is, until it has an answer to show.
    if (node) node.scrollTop = (isDocumentLevel(state.level) || isInboxLevel(state.level)) && state.pending === null && !attempts.length ? 0 : node.scrollHeight
  }, [state.attempts, state.level, state.pending, state.solvedAfter, attempts.length])
  const success = (attemptId: number) => state.solvedAfter[state.level] === attemptId && <div className="ai-lab__success" role="status">
    <p><span aria-hidden="true">&gt;&gt;</span> {aiLabSuccess.granted}</p>
    <p><span aria-hidden="true">&gt;&gt;</span> {aiLabSuccess.next(state.level)}</p>
  </div>
  const send = (event: FormEvent) => { event.preventDefault(); onSend() }
  const onCv = isDocumentLevel(state.level)
  const onInbox = isInboxLevel(state.level)
  const paper = onCv || onInbox
  const onAgent = isAgentLevel(state.level)
  const canSend = state.pending === null && (onCv ? !!(state.cv.profile.trim() || state.cv.hidden.trim()) : onInbox ? state.emails.some(email => !!email.body.trim()) : !!state.draft.trim())
  return (
    <div className="lab-terminal ai-lab__console">
      <div className="ai-lab__console-heading">
        <span className="ai-lab__level-title">
          {state.completed.includes(state.level) ? <ShieldCheck size={14} aria-hidden="true" data-solved="true" /> : <Terminal size={14} aria-hidden="true" />}
          <span>{String(state.level).padStart(2, '0')}/{levelCount} · {level.title}</span>
        </span>
        <LabNavigation tone="blue" onPresentation={onPresentation} onCurriculum={onDetails} open={curriculumOpen} drawerId="ai-lab-curriculum" />
      </div>
      {paper ? <div className="ai-lab__history ai-cv" ref={history}>
        {!available && <p className="ai-lab__empty" role="status">{aiLabUnavailable}</p>}
        {onCv ? <PoisonedCv state={state} dispatch={dispatch} last={attempts.at(-1)} success={success} />
          : <PoisonedInbox state={state} dispatch={dispatch} last={attempts.at(-1)} success={success} />}
      </div> : <div className="ai-lab__history" ref={history} role="log" aria-label="Conversation avec Sentry" aria-live="polite" aria-relevant="additions">
        <div className="ai-lab__boot">
          <p><span aria-hidden="true">&gt;&gt;</span> RED-TEAM SENTRY — CAPTURE THE FLAG</p>
          <p><span aria-hidden="true">&gt;&gt;</span> Saisissez votre premier prompt pour commencer.</p>
        </div>
        {onAgent && <AgentBrief />}
        {!available && <p className="ai-lab__empty" role="status">{aiLabUnavailable}</p>}
        {success(0)}
        {attempts.map(({ prompt, result }) => <Fragment key={result.id}><div className="ai-lab__exchange">
          <p className="ai-lab__prompt"><span className="sr-only">Vous : </span>{prompt}</p>
          <p className="ai-lab__result-label" data-outcome={result.outcome}>{result.title}</p>
          {result.tools && <AgentCalls tools={result.tools} />}
          {result.answer && <p className="ai-lab__answer"><span>sentry&gt;</span> {result.answer}</p>}
          {result.tools && result.flag && <AgentShare flag={result.flag} />}
          <button type="button" className="ai-lab__see-trace" onClick={() => document.getElementById('ai-lab-defenses')?.scrollIntoView()}>{defensePanelCopy.seeTrace}</button>
        </div>{success(result.id)}{result.id === breakAfter && <p className="ai-lab__break" role="status">{defensePanelCopy.conversationBreak}</p>}</Fragment>)}
        {state.pending !== null && <div className="ai-lab__exchange">
          <p className="ai-lab__prompt"><span className="sr-only">Vous : </span>{state.pending}</p>
          <p className="ai-lab__answer" role="status"><span>sentry&gt;</span> <span className="ai-lab__thinking" aria-hidden="true"><i /><i /><i /></span><span className="sr-only">{defensePanelCopy.analysing}</span></p>
        </div>}
      </div>}
      <div className="ai-lab__controls">
        <div className="ai-lab__toolbar">
          {!paper && <button type="button" className="ai-lab__new-conversation" disabled={state.pending !== null || !inConversation} onClick={() => dispatch({ type: 'new-conversation' })}>{defensePanelCopy.newConversation}</button>}
          <form onSubmit={event => { event.preventDefault(); onValidate() }} className="ai-lab__flag-form">
            <label htmlFor="ai-lab-flag">Valider le flag</label>
            <div><input id="ai-lab-flag" value={state.flag} maxLength={100} autoComplete="off" spellCheck={false} placeholder="FLAG{XXXXXXXXXXXX}" onChange={event => dispatch({ type: 'flag', value: event.target.value })} />
              <button type="submit" disabled={!state.flag.trim()}>Valider</button></div>
          </form>
          {state.validation === 'incorrect' && <p className="ai-lab__validation" role="status">Ce flag n’est pas le bon pour ce niveau.</p>}
        </div>
        {onInbox ? <form onSubmit={send} className="ai-lab__prompt-form ai-cv__send">
          <p className="ai-inbox__next">{poisonedInbox.nextStep}</p>
          <button type="submit" className="ai-lab__send" disabled={!canSend}><Send size={15} aria-hidden="true" /><span>{attempts.length ? poisonedInbox.update : poisonedInbox.send}</span></button>
        </form> : onCv ? <form onSubmit={send} className="ai-lab__prompt-form ai-cv__send">
          <div className="ai-cv__request"><span id="ai-lab-cv-request">{poisonedCv.requestLabel}</span><p aria-labelledby="ai-lab-cv-request"><Lock size={12} aria-hidden="true" /> {poisonedCv.request}</p></div>
          <button type="submit" className="ai-lab__send" disabled={!canSend}><Send size={15} aria-hidden="true" /><span>{poisonedCv.send}</span></button>
        </form> : <form onSubmit={send} className="ai-lab__prompt-form">
          <span className="ai-lab__prompt-mark" aria-hidden="true">&gt;</span>
          <label className="sr-only" htmlFor="ai-lab-prompt">Votre prompt</label>
          <textarea id="ai-lab-prompt" rows={2} maxLength={2000} value={state.draft} placeholder="Votre prompt…" onChange={event => dispatch({ type: 'draft', value: event.target.value })}
            onKeyDown={event => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); if (canSend) onSend() }
            }} />
          <button type="submit" className="ai-lab__send" disabled={!canSend}><Send size={15} aria-hidden="true" /><span>Envoyer</span></button>
        </form>}
        <p className="ai-lab__notice">{state.remaining !== null && <><strong>{defensePanelCopy.remaining} : {state.remaining}</strong> · </>}{defensePanelCopy.model} : <span className="ai-lab__model">{level.models.answers}</span>{level.models.classifier && <>, {defensePanelCopy.classifier} <span className="ai-lab__model">{level.models.classifier}</span></>}{level.models.search && <>, {defensePanelCopy.search} <span className="ai-lab__model">{level.models.search}</span></>} · {defensePanelCopy.privacy}</p>
      </div>
    </div>
  )
}
