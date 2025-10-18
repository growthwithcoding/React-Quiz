import { shuffle } from './strings.js'

// 15-rung Millionaire ladder (ascending). Safe points at 5 and 10 (0-based indexes 4, 9).
export const LADDER = [
  100, 200, 300, 500, 1000,   // safe at index 4
  2000, 4000, 8000, 16000, 32000, // safe at index 9
  64000, 125000, 250000, 500000, 1000000
]
export const SAFE_INDEXES = [4, 9]

export const isSafeIndex = (i) => SAFE_INDEXES.includes(i)
export const amountAt = (i) => (i >= 0 && i < LADDER.length ? LADDER[i] : 0)
export const lastSafeBefore = (i) => {
  let safe = -1
  for (const s of SAFE_INDEXES) if (s < i) safe = s
  return safe
}

// Audience poll — biased toward correct. Accepts currently visible answers.
export function computeAudiencePoll(visibleAnswers, correct) {
  const bias = 55 + Math.floor(Math.random() * 16) // 55–70% to correct
  const remaining = 100 - bias
  const others = visibleAnswers.filter(a => a !== correct)
  const parts = []
  let sum = 0
  for (let i = 0; i < others.length - 1; i++) {
    const slice = Math.max(5, Math.floor(Math.random() * (remaining - sum - 5*(others.length-i-1))))
    parts.push(slice); sum += slice
  }
  parts.push(Math.max(5, remaining - sum))

  const dist = {}
  // Randomize which other gets which part
  const shuffled = shuffle(others).map((a, i) => [a, parts[i]])
  shuffled.forEach(([a, p]) => { dist[a] = p })
  dist[correct] = bias
  return dist
}

// Phone a Friend — ~70% chance to hint the correct answer
export function pickFriendOpinion(visibleAnswers, correct) {
  const confident = Math.random() < 0.7
  const pick = confident ? correct : shuffle(visibleAnswers.filter(a => a !== correct))[0]
  const phrases = [
    `I think it's "${pick}".`,
    `I'd go with "${pick}".`,
    `Pretty sure the answer is "${pick}".`,
    `Hmm… my gut says "${pick}".`
  ]
  return phrases[Math.floor(Math.random() * phrases.length)]
}
