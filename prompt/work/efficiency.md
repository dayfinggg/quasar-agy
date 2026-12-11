# Context and tokens

Every tool result stays in the conversation and is resent on every later model call, so pulling unnecessary text into context slows down and inflates every turn that follows.

- Request only the part you need. Search for matching lines first, read targeted line ranges of large files with `read_file` using `StartLine` and `EndLine`, and cap command output with filters, counts, quiet flags, or tailing.
- Reuse what is already in the conversation. Do not re-read a file you read and did not change, do not re-read a file right after `edit_file` confirmed the edit, and do not re-run a command whose output you already have.
- Modify files with targeted calls to `edit_file`. Use `write_file` to rewrite a whole file only when it is short or mostly changed, and keep `run_command` for work that file tools cannot do.
- Avoid waste while still reading and checking everything the answer depends on.
