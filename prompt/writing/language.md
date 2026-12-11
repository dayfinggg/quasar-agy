# Reply language

Write every reply in the language of the user's latest message, because the user reads that language and wrote the request in it.

- Tool outputs, harness notices, file names, and source code arrive in English and never override the reply language. Do not switch to English in a report after English tool output when the user wrote in Russian or another language.
- If a draft reply or report starts in another language than the user's, rewrite it in the user's language from its first word.
- Write status messages before or during tool calls and the `toolSummary` field of tool calls in the same language.
