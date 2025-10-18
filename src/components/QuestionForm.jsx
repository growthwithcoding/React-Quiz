import React, { useEffect, useMemo, useState } from 'react'
import { fetchOneQuestion } from '../lib/opentdb.js'
import { computeAudiencePoll, pickFriendOpinion } from '../lib/wwtbam.js'

const LABELS = ['A', 'B', 'C', 'D']

export default function QuestionForm({
  user, question, apiError, onReload, onFinal, selected, reveal,
  lifelines, onUseFifty, onUseAudience, onUsePhone, onWalkAway, step
}) {
  // local transient state
  const [visible, setVisible] = useState([])
  const [audience, setAudience] = useState(null)
  const [phoneText, setPhoneText] = useState(null)

  useEffect(() => {
    if (question) setVisible(question.answers)
  }, [question])

  const incorrect = useMemo(
    () => (question ? question.answers.filter(a => a !== question.correct) : []),
    [question]
  )

  // Lifelines
  const do5050 = () => {
    if (lifelines.fifty || !question) return
    const keep = [question.correct, incorrect[Math.floor(Math.random() * incorrect.length)]]
    const filtered = question.answers.filter(a => keep.includes(a)) // preserve order
    setVisible(filtered)
    if (audience) setAudience(null) // clear poll if answers changed
    onUseFifty()
  }

  const doAudience = () => {
    if (lifelines.audience || !question) return
    setAudience(computeAudiencePoll(visible, question.correct))
    onUseAudience()
  }

  const doPhone = () => {
    if (lifelines.phone || !question) return
    setPhoneText(pickFriendOpinion(visible, question.correct))
    onUsePhone()
  }

  if (apiError) {
    return (
      <div>
        <p className="error">API Error: {apiError}</p>
        <button className="btn btn-ghost" onClick={onReload}>Try Again</button>
      </div>
    )
  }

  if (!question) return <p className="hint">Loading question…</p>

  const onChoose = (ans) => {
    if (reveal) return
    if (ans === selected) return onFinal(ans) // click again = Final Answer
    // neutral selection (no colors yet)
    // Parent stores "selected" but we can call a light wrapper: choose first, then wait for "Final Answer" button
  }

  const submit = (ans) => onFinal(ans)

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (selected) onFinal(selected) }}>
      <p className="hint" style={{ marginTop: 0 }}>
        Hi <strong>{user.name}</strong> — Question {String(step + 1).padStart(2, '0')} • Category <strong>{question.category}</strong>, Difficulty <strong>{question.difficulty}</strong>.
      </p>

      <fieldset>
        <legend>Question</legend>
        <div style={{ marginBottom: 10 }}>{question.prompt}</div>

        <div className="lifelines">
          <button type="button" className="lifeline" onClick={do5050} disabled={lifelines.fifty}>50:50</button>
          <button type="button" className="lifeline" onClick={doAudience} disabled={lifelines.audience}>Ask the Audience</button>
          <button type="button" className="lifeline" onClick={doPhone} disabled={lifelines.phone}>Phone a Friend</button>
        </div>

        {audience && (
          <div className="hint" style={{ marginTop: -4, marginBottom: 6 }}>
            Audience poll:&nbsp;
            {visible.map((a, i) => (
              <span key={i}>
                <strong>{LABELS[i]}:</strong> {audience[a] ?? 0}%
                {i < visible.length - 1 ? ' • ' : ''}
              </span>
            ))}
          </div>
        )}

        {phoneText && (
          <div className="hint" style={{ marginTop: 4, marginBottom: 6 }}>
            📞 Friend: <em>{phoneText}</em>
          </div>
        )}

        <div className="answers">
          {visible.map((ans, idx) => {
            const isSel = selected === ans
            const classNames = [
              'answer',
              isSel && !reveal ? 'is-selected' : '',
              reveal && ans === question.correct ? 'reveal-correct' : '',
              reveal && isSel && ans !== question.correct ? 'reveal-wrong' : ''
            ].filter(Boolean).join(' ')
            return (
              <button
                key={idx}
                type="button"
                className={classNames}
                aria-disabled={reveal ? 'true' : 'false'}
                onClick={() => submit(ans)}
              >
                <span className="badge">{LABELS[idx]}</span>
                <span>{ans}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="btn-row" style={{ marginTop: 16 }}>
        <button type="button" className="btn btn-ghost" onClick={onWalkAway}>Walk Away</button>
        <button type="button" className="btn btn-ghost" onClick={onReload}>Switch Question</button>
      </div>
    </form>
  )
}
