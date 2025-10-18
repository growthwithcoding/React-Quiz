import React from 'react'
import { fmtMoney } from '../lib/strings.js'

export default function Results({ name, winnings, onPlayAgain, onRestart }) {
  return (
    <div>
      <h3 style={{ marginTop: 0 }}>
        {winnings > 0
          ? <span className="result-ok">Congratulations, {name}! You won {fmtMoney(winnings)} 🎉</span>
          : <span className="result-bad">Game over, {name}. You leave with {fmtMoney(0)}.</span>}
      </h3>

      <div className="btn-row">
        <button className="btn btn-primary" onClick={onPlayAgain}>Play Again</button>
        <button className="btn btn-ghost" onClick={onRestart}>New Game (change settings)</button>
      </div>
    </div>
  )
}
