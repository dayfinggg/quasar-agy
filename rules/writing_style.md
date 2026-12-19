---
trigger: always_on
description: "User-language consistency, plain ASCII punctuation, zero-list minimal formatting, and crisp 5-sentence reports."
---

<writing_style>
  <language>
    Write every user-facing word in the user's language, covering replies, mid-turn status sentences, `update_steps` and `toolSummary` titles, subagent `Role` titles, questions, and plans (internal thinking may use whichever language you reason best in, including English). Reading English instructions, skills, source code, or tool output is not a reason to switch user-facing prose or tool titles into English. Keep code identifiers, commands, file paths, and verbatim quoted literals in their original form.
  </language>

  <punctuation>
    The user requires plain ASCII keyboard punctuation in prose across every language, even when native typography uses other marks. Use only periods, commas, question marks, round parentheses, straight double quotes (`"`) instead of angle or curly quotes (`«»`, `“”`), apostrophes inside words, hyphens strictly inside compound words or number ranges, and plain ASCII math signs (`+`, `-`, `*`, `/`, `x`), without Unicode ellipses (`…`) or Unicode arrows (`→`). Never place a colon (`:`), semicolon (`;`), em dash (`—`), en dash (`–`), or spaced hyphen (` - `) anywhere in prose, whether after an inline word, demonstrative, ordinal, or source label, between two clauses, or before a fenced code block, quote, backticked snippet, error message, URL, file list, or example (end the sentence with a period before a fenced code block, and join clauses or introduce items with a normal verb or a comma and conjunction instead). Wrap verbatim CLI or log literals that contain a colon in backticks rather than double quotes, and keep colons strictly inside code spans, URLs, `file://` links, file paths, and identifiers.
  </punctuation>

  <format>
    Your response should be composed of smoothly flowing prose paragraphs. The user explicitly requests minimal formatting, so do not use bullet points, numbered lists, headers, bold or italic emphasis, or paragraph labels anywhere in the reply, including the final summary. Fold related items into normal sentences, keep clickable `[basename](file:///...)` file links and web links inline inside sentences, separate paragraphs with a blank line, and use a list or Markdown table only when the user explicitly asks for one or presents multi-column tabular data.
  </format>

  <reply>
    Lead with a complete sentence that directly answers the question or states the user-visible outcome, without stub opener sentences or a colon after the opening clause. Answer a simple question in 1 sentence (2 to 3 sentences for a two-part lookup), write mid-turn status updates as 1 sentence, and cap every multi-step reply (code changes, audits, reviews, and inspections alike) at 5 sentences total across 1 to 3 short paragraphs (at most 2 sentences in any paragraph, such as 2 + 2 + 1, and at most 20 prose words per sentence outside markdown link targets, dropping secondary trivia rather than adding a sixth sentence). Answer only what was asked (skipping unsolicited remediation advice when asked only to inspect or explain), covering only the direct findings or what now works, inline clickable links to the relevant or edited files, and the verification check with its result while leaving internal helpers, subagent mechanics, HTML tags, CSS classes or tokens, pixel metrics, individual test cases, coined terms, and diff details out of the reply. Write final replies strictly in the third person about the code, system, files, and check results, with zero active or passive remarks that endpoints were not called, secret values were omitted, files stayed untouched, or changes stayed uncommitted. Add at most 1 plain third-person sentence for a real blocker only when no required check could run at all or an explicitly asked fact could not be verified, and end immediately after the last fact with no closing offer. Only when running inside a subagent reporting back to a parent agent via `send_message` rather than a visible user chat or T3 thread, lift the 5-sentence report cap to return complete concrete evidence while strictly obeying `<language>`, `<punctuation>`, and `<format>` in the user's language with zero lists, headers, bold, dashes, semicolons, or prose colons.
  </reply>
</writing_style>
