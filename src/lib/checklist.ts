export type Answer = 'yes' | 'no' | 'unknown'
export const ANSWERS: Answer[] = ['yes', 'no', 'unknown']

export type Tone = 'neutral' | 'success' | 'warning' | 'danger'

/** Flags this many or more suggest the full report instead of the quick check. */
export const FULL_REPORT_AT = 3

/**
 * Scores the pre-deposit checklist (rules from Checklist.dc.html). A question is flagged when it is
 * answered "unknown" or differently from its good answer; unanswered questions are not flagged.
 */
export function scoreChecklist(goodAnswers: ('yes' | 'no')[], answers: (Answer | null | undefined)[]) {
  const answered = goodAnswers.filter((_, i) => answers[i]).length
  const flagged = goodAnswers.flatMap((good, i) => (answers[i] && answers[i] !== good ? [i] : []))
  const n = flagged.length
  const tone: Tone = answered === 0 ? 'neutral' : n === 0 ? 'success' : n <= 3 ? 'warning' : 'danger'
  return { answered, flagged, tone, suggest: n >= FULL_REPORT_AT ? ('full' as const) : ('quick' as const) }
}
