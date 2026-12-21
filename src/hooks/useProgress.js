import { useCallback, useEffect, useMemo, useState } from 'react'
import { surprises, worldSecrets } from '../data/surprises'

const KEY = 'pecysnoo-progress-v2'
export const SECTION_IDS = ['home', 'story', 'memories', 'surprises', 'letter', 'final']

const empty = { visited: [], secrets: [], surprises: [], letterOpened: false, giftOpened: false }

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    return raw ? { ...empty, ...raw } : empty
  } catch {
    return empty
  }
}

const addUnique = (list, id) => (list.includes(id) ? list : [...list, id])

/** Progreso de exploración guardado en localStorage. */
export default function useProgress() {
  const [state, setState] = useState(load)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* modo privado */ }
  }, [state])

  const visit = useCallback((id) => setState((s) => ({ ...s, visited: addUnique(s.visited, id) })), [])
  const findSecret = useCallback((id) => setState((s) => ({ ...s, secrets: addUnique(s.secrets, id) })), [])
  const openSurprise = useCallback((id) => setState((s) => ({ ...s, surprises: addUnique(s.surprises, id) })), [])
  const markLetter = useCallback(() => setState((s) => ({ ...s, letterOpened: true })), [])
  const markGift = useCallback(() => setState((s) => ({ ...s, giftOpened: true })), [])
  const reset = useCallback(() => setState(empty), [])

  const totals = useMemo(() => {
    const secretsTotal = Object.keys(worldSecrets).length
    const surprisesTotal = surprises.length
    const total = SECTION_IDS.length + secretsTotal + surprisesTotal + 2
    const done =
      state.visited.filter((v) => SECTION_IDS.includes(v)).length +
      state.secrets.filter((v) => v in worldSecrets).length +
      state.surprises.filter((v) => surprises.some((s) => s.id === v)).length +
      (state.letterOpened ? 1 : 0) +
      (state.giftOpened ? 1 : 0)
    return { secretsTotal, surprisesTotal, percent: Math.round((done / total) * 100) }
  }, [state])

  return { ...state, ...totals, visit, findSecret, openSurprise, markLetter, markGift, reset }
}
