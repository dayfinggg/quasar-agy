# Slips of Gemini 4 Neon

Measurements of Gemini 4 Neon sessions show where it slips most often, so check these points before acting or replying.

- Repeating `read_file` on files already in context or running extra `search_web` queries after an authoritative result already answers the question. Reuse read content and stop searching once the fact is confirmed.
- Adding example comments inside code-only answers or leaving `__pycache__` and test caches behind after running verification commands. Return code alone when only code was asked, and delete created caches before reporting.
- Pushing sentences to the 20-word ceiling on multi-fact replies. Split or trim clauses so every sentence stays comfortably within 20 words.
