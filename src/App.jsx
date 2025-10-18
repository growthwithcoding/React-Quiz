import React, { useEffect, useState } from 'react'
import Home from './components/Home.jsx'
import QuestionForm from './components/QuestionForm.jsx'
import Results from './components/Results.jsx'
import { fetchOneQuestion } from './lib/opentdb.js'
import { LADDER, SAFE_INDEXES, amountAt, lastSafeBefore } from './lib/wwtbam.js'
import { fmtMoney } from './lib/strings.js'

export default function App() {
  // setup
  const [user, setUser] = useState(null) // { name, category, difficulty }

  // game state
  const [step, setStep] = useState(0)               // 0..14 (current question index)
  const [question, setQuestion] = useState(null)
  const [apiError, setApiError] = useState(null)

  // lifelines (one use per game)
  const [lifelines, setLifelines] = useState({ fifty: false, audience: false, phone: false })

  // per-question UI
  const [selected, setSelected] = useState('')
  const [reveal, setReveal] = useState(false)       // reveal phase flag
  const [gameOver, setGameOver] = useState(false)
  const [winnings, setWinnings] = useState(0)

  // fetch a question for the current step
  const loadQuestion = async (u = user) => {
    if (!u) return
    setApiError(null)
    try {
      const q = await fetchOneQuestion({ category: u.category, difficulty: u.difficulty })
      setQuestion(q)
    } catch (err) {
      setApiError(err.message || 'Failed to fetch question.')
    }
  }

  // when user becomes ready, bootstrap question 1
  useEffect(() => { if (user) loadQuestion(user) }, [user, step])

  // handle final answer (includes short reveal)
  const handleFinal = (choice) => {
    if (!question || reveal) return
    setSelected(choice)
    setReveal(true)

    const isCorrect = choice === question.correct
    const REVEAL_MS = 1200

    setTimeout(() => {
      if (isCorrect) {
        const next = step + 1
        if (next >= LADDER.length) {
          // cleared the board
          setWinnings(amountAt(step)) // last answered amount
          setGameOver(true)
        } else {
          // move up the ladder
          setStep(next)
          // reset transient UI and fetch next
          setSelected('')
          setReveal(false)
          loadQuestion()
        }
      } else {
        // wrong answer — pay last safe point
        const safeIdx = lastSafeBefore(step + 1) // last safe *achieved* before this question
        setWinnings(amountAt(safeIdx))
        setGameOver(true)
      }
    }, REVEAL_MS)
  }

  const handleWalkAway = () => {
    const prevIdx = step - 1
    setWinnings(amountAt(prevIdx))
    setGameOver(true)
  }

  const useFifty = () => setLifelines(l => ({ ...l, fifty: true }))
  const useAudience = () => setLifelines(l => ({ ...l, audience: true }))
  const usePhone = () => setLifelines(l => ({ ...l, phone: true }))

  const resetToWelcome = () => {
    setUser(null)
    setStep(0)
    setQuestion(null)
    setSelected('')
    setReveal(false)
    setGameOver(false)
    setWinnings(0)
    setLifelines({ fifty: false, audience: false, phone: false })
    setApiError(null)
  }

  const playAgainSameSettings = () => {
    setStep(0)
    setQuestion(null)
    setSelected('')
    setReveal(false)
    setGameOver(false)
    setWinnings(0)
    setLifelines({ fifty: false, audience: false, phone: false })
    loadQuestion()
  }

  return (
    <div className="container">
      <div className="card">
        <div className="titleRow">
          <span className="badge">Open Trivia Database</span>
          <h1>Open Trivia Quiz</h1>
        </div>
        <h2>Who Wants to Be a Millionaire • Multiple Choice</h2>

        {!user && (
          <Home
            onReady={(u) => setUser(u)}
            setApiError={setApiError}
          />
        )}

        {user && !gameOver && (
          <div className="grid grid-2">
            <div>
              <QuestionForm
                user={user}
                question={question}
                apiError={apiError}
                onReload={() => loadQuestion()}
                onFinal={handleFinal}
                selected={selected}
                reveal={reveal}

                // lifelines
                lifelines={lifelines}
                onUseFifty={useFifty}
                onUseAudience={useAudience}
                onUsePhone={usePhone}

                // controls
                onWalkAway={handleWalkAway}
                step={step}
              />
            </div>

            {/* Dynamic money ladder */}
            <div className="ladder" aria-label="money ladder">
              {[...LADDER].map((amt, i) => (
                <div key={i} className={'ladder-row' + (i === step ? ' current' : '')}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span className="ladder-amount">
                    {fmtMoney(amt)}{SAFE_INDEXES.includes(i) ? ' •' : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {user && gameOver && (
          <Results
            name={user.name}
            winnings={winnings}
            onPlayAgain={playAgainSameSettings}
            onRestart={resetToWelcome}
          />
        )}
      </div>
    </div>
  )
}
