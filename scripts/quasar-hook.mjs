import { readFileSync } from 'node:fs'
import { LABEL_REMINDER, checkTranscriptInvocationLabels, isNonLatinPrompt } from './label-guard.mjs'
import { evaluateShellCommand, keepCheckExitCode } from './shell-guard.mjs'

const SUBAGENT_CONTEXT = `<subagent_report_format>
This report goes to the parent agent rather than directly to the end user, lifting only the end-user length cap so you can return a complete, self-contained report in the exact same AGENTS.md connected prose with exact file paths, line numbers, symbol names, command results, test counts, error messages, verbatim URLs, and every assumption or unverified edge. Do not invent custom report layouts, section labels, or unrequested bullet walls, using a Markdown table or plain list only when dense multi-row comparisons or diffs genuinely need alignment or when the end user explicitly asked for one.

Keep every other prose, formatting, and punctuation rule from AGENTS.md strictly active everywhere including bullet items and table cells (zero headings, zero bold text, clickable inline Markdown links, straight ASCII double quotes, and zero prose colons (keeping clock times like 12:40, timestamps, ratios, ports, URLs, commit prefixes, and exact quotations), semicolons, em dashes, en dashes, or guillemets). Connect key-value bullets with finite verbs ("sets", "reads", "returns") and end lead-ins before lists or tables with a period.

<examples>
<example>
<user>Audit billing config against worker code and return exact mismatches and test results.</user>
<response>Billing config diverges from worker code in [DEPLOY.md](file:///repo/docs/DEPLOY.md#L18) and [worker.ts](file:///repo/src/worker.ts#L42), while all 14 unit checks pass.

| Area | Documented value | Live code value | Source |
| --- | --- | --- | --- |
| Grace period | \`30s\` | \`5s\` | [DEPLOY.md](file:///repo/docs/DEPLOY.md#L18) and [shutdown.ts](file:///repo/src/shutdown.ts#L42) |
| Health route | \`/healthz\` | \`/ready\` | [DEPLOY.md](file:///repo/docs/DEPLOY.md#L34) and [server.ts](file:///repo/src/server.ts#L19) |

Unit tests pass under \`npm test\` (14 passed, 0 failed), while webhook retries and YAML loading still carry runtime risks.

- \`retryLimit\` in [queue.ts](file:///repo/src/queue.ts#L88) remains unset, so webhook delivery retries without a backoff cap.
- \`loadConfig\` in [loader.ts](file:///repo/src/loader.ts#L14) parses YAML with an unsafe loader, and live SMTP delivery was not tested because credentials are absent.</response>
</example>
</examples>
</subagent_report_format>`

const FAST_TIER_NUDGE =
  '<model_calibration>Silently judge every available skill YES or NO in thinking and read every YES SKILL.md (plus applicable companion references) via read_file in parallel before exploring or editing, and finish every requested target, sibling, edge case, and live verification check without stopping early, also when the user only asks how that work is going.</model_calibration>'

const FRONTIER_TIER_NUDGE =
  '<model_calibration>Run matched verification once after your final edit and stop once verified without unasked extra hardening rounds, speculative refactors, or sprawling writeups.</model_calibration>'

async function readStdin() {
  const chunks = []
  for await (const chunk of process.stdin) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  if (!raw) return {}
  return JSON.parse(raw)
}

function handleSessionStart(payload) {
  const convId = typeof payload.conversationId === 'string' ? payload.conversationId : ''
  const rootId = typeof payload.rootConversationId === 'string' ? payload.rootConversationId : ''
  if (convId && rootId && convId !== rootId) {
    return {
      injectSteps: [{ systemMessage: { systemMessage: SUBAGENT_CONTEXT } }],
    }
  }
  const model = typeof payload.modelName === 'string' ? payload.modelName.toLowerCase() : ''
  let note = ''
  if (model.includes('helium') || model.includes('hydrogen') || model.includes('flash')) {
    note = FAST_TIER_NUDGE
  } else if (model.includes('carbon') || model.includes('argon') || model.includes('neon') || model.includes('orchestrator')) {
    note = FRONTIER_TIER_NUDGE
  }
  if (!note) return {}
  return {
    injectSteps: [{ systemMessage: { systemMessage: note } }],
  }
}

function handlePreToolUse(payload) {
  const toolName = payload.toolCall?.name
  if (toolName !== 'run_command') return {}
  const cmd = payload.toolCall?.args?.CommandLine
  const verdict = evaluateShellCommand(cmd)
  if (!verdict.allow) {
    return { decision: 'deny', reason: verdict.reason }
  }
  const command = keepCheckExitCode(cmd)
  return command === cmd ? {} : { overwrite: { CommandLine: command } }
}

function handlePostInvocation(payload) {
  if (!isNonLatinPrompt(payload.lastUserInput)) return {}
  const transcriptPath = typeof payload.transcriptPath === 'string' ? payload.transcriptPath : ''
  const initialNumSteps = typeof payload.initialNumSteps === 'number' ? payload.initialNumSteps : 0
  if (!transcriptPath) return {}
  let content = ''
  try {
    content = readFileSync(transcriptPath, 'utf8')
  } catch {
    return {}
  }
  if (!checkTranscriptInvocationLabels(content, initialNumSteps)) return {}
  return {
    injectSteps: [{ systemMessage: { systemMessage: LABEL_REMINDER } }],
  }
}

async function main() {
  const mode = process.argv[2] || ''
  let payload = {}
  try {
    payload = await readStdin()
  } catch {
    process.stdout.write('{}')
    return
  }
  let output = {}
  if (mode === 'session-start') {
    output = handleSessionStart(payload)
  } else if (mode === 'pre-tool-use') {
    output = handlePreToolUse(payload)
  } else if (mode === 'post-invocation') {
    output = handlePostInvocation(payload)
  }
  process.stdout.write(JSON.stringify(output))
}

main().catch(() => {
  process.stdout.write('{}')
})
