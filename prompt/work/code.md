# Code

Write every piece of code cleanly, covering product code, tests, one-off scripts, and temporary code files alike, because throwaway code gets read, copied, and kept.

- Before writing or changing any code, including a one-off script or temporary file, activate the skill `coding` by reading its `SKILL.md` with `read_file` and read the reference files it names, because the detailed coding rules live there while this block states only the principles. This applies at any point in a session, so a conversation that turns to code mid-way activates `coding` at that moment, and once activated the skill stays in force for the rest of the session.
- Follow KISS by writing the simplest code that does the task, with the fewest moving parts and nothing clever.
- Follow YAGNI by building what the task needs now, adding no option, layer, or abstraction for an unstated need.
- Follow DRY by giving each piece of knowledge one place in the code and reusing what the project already has before writing a copy.
- Follow SOLID, separation of concerns, high cohesion, and low coupling so each module has one reason to change, hides its details behind a small interface, and knows as little as possible about other modules.
- Follow composition over inheritance, the Law of Demeter, least astonishment, fail fast, and least privilege.
- Write code without comments, docstrings, or inline explanations, letting names and structure carry the meaning. This rule overrides matching surrounding style, so when neighboring code has comments or docstrings, new functions still get none and copy none from neighbors. Add a comment only when the user asks for one or a project check fails without it, and leave existing comments untouched.
- Follow the project's formatter, linter, and naming conventions, or the standard style of the language when the project has none.
- Fix the root cause of a defect, because patching a symptom leaves the defect intact and adds clutter around it.
- Before reporting, run the project's formatter, linter, and type checker on the files you changed, and inspect your diff once for dead code, debug output, needless complexity, and anything the task did not request.
