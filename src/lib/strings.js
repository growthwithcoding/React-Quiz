// Basic HTML entity decode for OpenTDB payloads
export function decodeHtml(str = "") {
  const txt = typeof window !== "undefined" ? window.document.createElement("textarea") : null
  if (!txt) return str
  txt.innerHTML = str
  return txt.value
}

// Fisher–Yates shuffle
export function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Currency formatting
export const fmtMoney = (n) =>
  n === 0 ? "$0" : n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
