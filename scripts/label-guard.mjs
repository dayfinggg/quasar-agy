const NON_PROSE = /`[^`]*`|file:\/\/\/\S+|https?:\/\/\S+|[A-Za-z]:[\\/][^\s"'`]+|(?:^|[\s(])\/[\w./-]+/gi
const QUOTED_LITERAL =
  /"[^"\r\n]{0,120}"|(?<!\p{L})'[^'\r\n]{0,120}'(?!\p{L})|\u00ab[^\u00bb\r\n]{0,120}\u00bb|\u201c[^\u201d\r\n]{0,120}\u201d|(?<!\p{L})\u2018[^\u2019\r\n]{0,120}\u2019(?!\p{L})|\u300c[^\u300d\r\n]{0,120}\u300d|\u300e[^\u300f\r\n]{0,120}\u300f/gu
const NON_LATIN = /(?=\p{L})\P{Script=Latin}/gu
const CJK = /\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Hangul}/gu
const LATIN = /\p{Script=Latin}/gu

export const LABEL_REMINDER =
  'Write every user-visible tool label (toolSummary, Role, Description, update_steps titles) in the latest user language in 3 to 8 plain active-voice or noun-phrase words stating the goal.'

const count = (text, re) => text.match(re)?.length ?? 0

function unwrapValue(value) {
  if (typeof value !== 'string') return value
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith('[') && trimmed.endsWith(']')) ||
    (trimmed.startsWith('{') && trimmed.endsWith('}'))
  ) {
    try {
      return JSON.parse(trimmed)
    } catch {
      return value
    }
  }
  return value
}

export function classifyPromptScript(text) {
  if (typeof text !== 'string' || !text.trim()) return 'neutral'
  const prose = text.replace(/```[\s\S]*?```/g, ' ').replace(NON_PROSE, ' ')
  const unquoted = prose.replace(QUOTED_LITERAL, ' ')
  const nonLatin = count(unquoted, NON_LATIN)
  const latin = count(unquoted, LATIN)
  if (nonLatin >= 4 || count(unquoted, CJK) >= 2 || (nonLatin >= 1 && latin === 0)) return 'non-latin'
  if (count(prose, NON_LATIN) >= 4 && count(prose, LATIN) === 0) return 'non-latin'
  return latin >= 4 && nonLatin === 0 ? 'latin' : 'neutral'
}

export const isNonLatinPrompt = (text) => classifyPromptScript(text) === 'non-latin'

export function isLatinOnlyLabel(label) {
  if (typeof label !== 'string' || !label.trim()) return false
  const prose = label.replace(NON_PROSE, ' ')
  return count(prose, LATIN) >= 4 && count(prose, NON_LATIN) === 0
}

export function collectToolLabels(toolName, rawArgs) {
  if (!rawArgs || typeof rawArgs !== 'object' || Array.isArray(rawArgs)) return []
  const labels = []
  if (toolName === 'run_command') {
    const summary = unwrapValue(rawArgs.toolSummary)
    if (typeof summary === 'string') labels.push(summary)
  } else if (toolName === 'run_workflow') {
    const desc = unwrapValue(rawArgs.Description)
    if (typeof desc === 'string') labels.push(desc)
  } else if (toolName === 'invoke_subagent') {
    const role = unwrapValue(rawArgs.Role)
    if (typeof role === 'string') labels.push(role)
    const subagents = unwrapValue(rawArgs.Subagents)
    if (Array.isArray(subagents)) {
      for (const item of subagents) {
        const subRole = item && typeof item === 'object' ? unwrapValue(item.Role) : null
        if (typeof subRole === 'string') labels.push(subRole)
      }
    }
  } else if (toolName === 'update_steps') {
    const steps = unwrapValue(rawArgs.steps)
    if (Array.isArray(steps)) {
      for (const step of steps) {
        const title = step && typeof step === 'object' ? unwrapValue(step.title) : null
        if (typeof title === 'string') labels.push(title)
      }
    }
  }
  return labels
}

export function needsLabelReminder(lastUserInput, toolName, toolArgs) {
  if (!isNonLatinPrompt(lastUserInput)) return false
  return collectToolLabels(toolName, toolArgs).some(isLatinOnlyLabel)
}

export function checkTranscriptInvocationLabels(transcriptContent, initialNumSteps) {
  if (typeof transcriptContent !== 'string' || !transcriptContent.trim()) return false
  const lines = transcriptContent.split(/\r?\n/)
  let foundMismatch = false
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const line = lines[i]?.trim()
    if (!line) continue
    let entry
    try {
      entry = JSON.parse(line)
    } catch {
      continue
    }
    const idx = typeof entry.step_index === 'number' ? entry.step_index : -1
    if (idx < initialNumSteps) break
    if (typeof entry.content === 'string' && entry.content.includes(LABEL_REMINDER)) {
      return false
    }
    if (Array.isArray(entry.tool_calls)) {
      for (const call of entry.tool_calls) {
        if (call && collectToolLabels(call.name, call.args).some(isLatinOnlyLabel)) {
          foundMismatch = true
        }
      }
    }
  }
  return foundMismatch
}
