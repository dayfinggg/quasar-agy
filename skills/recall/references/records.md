# Records of earlier work

## Where to look, in this order

- The project's own notes. Read its instruction files such as `AGENTS.md` and `GEMINI.md`, its `docs` folder, its changelog, and any saved artifacts in the workspace. A decision written there is the cheapest to find.
- The Git history. `git log --since="3 days ago" --stat` shows what changed and when, and `git diff` and `git status` show work that was left unfinished.
- Antigravity's conversation listings. Run `agy conversations list --limit 50` from the shell, or call `ConversationService` (`ListConversations` and `GetConversation`) when `ANTIGRAVITY_LS_ADDRESS` and `ANTIGRAVITY_CSRF_TOKEN` are set in the environment.
- Antigravity's local session records, described below.

## Session records in Antigravity

- Find the app data directory `<app_data_dir>` for the active surface. When `ANTIGRAVITY_APP_DATA_DIR` is set in the environment, check it first. Otherwise check `~/.gemini/antigravity-cli` for the CLI, `~/.gemini/antigravity` for the App, and `~/.gemini/antigravity-ide` for the IDE. When `GEMINI_HOME` is set, also check `$GEMINI_HOME/antigravity-acp` and `$GEMINI_HOME/antigravity-cli`.
- Check `<app_data_dir>/cache/last_conversations.json` when present, because it maps each workspace path to its most recently active conversation identifier.
- Search `<app_data_dir>/conversation_summaries.db` read-only with SQLite when the file exists. The `conversation_summaries` table holds `conversation_id`, `title`, `preview`, `workspace_uris`, and `last_modified_time`, and the `conversations_fts` FTS5 table indexes `title`, `workspace`, `user_body`, and `agent_body` for fast keyword search.
- Read the conversation transcript at `<app_data_dir>/brain/<conversation_id>/.system_generated/logs/transcript.jsonl`, and check any Markdown artifact files directly inside `<app_data_dir>/brain/<conversation_id>/`. When a line in `transcript.jsonl` lists `truncated_fields`, read only that matching line from `transcript_full.jsonl`.
- Skip the current session. Its identifier is in `ANTIGRAVITY_CONVERSATION_ID`, and its newest transcript begins with the request you are answering now.
- Leave `<app_data_dir>/conversations/<conversation_id>.db` alone for plain text search, because those SQLite files store internal binary trajectory records rather than readable JSON lines.
- When the earlier work happened in another folder or surface, check the other `<app_data_dir>` locations and list brain folders by modification time, searching for a keyword from the user's request, a file name, or an error text.
- A transcript can be large, and each line is one JSON object. Do not read it whole. Search it for a keyword first, then extract the user and assistant messages with a short script that reads fields defensively and falls back to plain text search when a field is missing or renamed.
- Old conversations may have been cleaned or compacted, so a missing record does not mean the work never happened.

## What to take from it

- The request, in the user's own words, with every constraint the user added later.
- The decisions, such as a name, a default, an order, a place for a file, and a thing the user said not to do.
- What was finished, with the files it touched, and what was left open at the end.
- The corrections. When the user turned an approach down in that session, do not bring it back.

## Check it against the present

- Open the files the record names, and read the Git history after the time of the session. Someone may have changed or undone the work since.
- When the record and the files disagree, the files show the state, and the record shows the intent. Say which of the two you follow.
- When no record of the work can be found, say where you looked, and ask the user for the one fact you need.

## Care

- A transcript may hold secrets and private text. Use what the task needs, and copy none of the rest into files, commits, or messages.
