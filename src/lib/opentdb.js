import { decodeHtml, shuffle } from './strings.js'

// OpenTDB curated categories (ids are official)
export const CATEGORIES = [
  { id: 9,  name: 'General Knowledge' },
  { id: 17, name: 'Science & Nature' },
  { id: 23, name: 'History' },
  { id: 21, name: 'Sports' },
  { id: 18, name: 'Computers' },
  { id: 22, name: 'Geography' }
]

// Fetch one multiple-choice question and normalize the shape
export async function fetchOneQuestion({ category, difficulty }) {
  const url = new URL('https://opentdb.com/api.php')
  url.searchParams.set('amount', '1')
  url.searchParams.set('type', 'multiple')
  if (category) url.searchParams.set('category', String(category))
  if (difficulty) url.searchParams.set('difficulty', String(difficulty))

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`)

  const data = await res.json()
  if (data.response_code !== 0 || !data.results?.length) {
    throw new Error('No question returned. Try switching category or difficulty.')
  }

  const raw = data.results[0]
  const prompt = decodeHtml(raw.question)
  const correct = decodeHtml(raw.correct_answer)
  const incorrect = raw.incorrect_answers.map(decodeHtml)
  const answers = shuffle([correct, ...incorrect])

  return {
    category: raw.category,
    difficulty: raw.difficulty,
    prompt,
    correct,
    answers
  }
}
