---
name: research-and-synthesis
description: Researches current versions, APIs, limits, pricing, and docs on the web, checks claims, and compares tools and approaches. Use when a task asks for the best modern approach, a comparison, a fact check, or a choice of technology, even when paired with local coding, UI, or ops work. Don't use for tasks answered solely from local files or by a single trivial lookup.
---

<discovery_budget_and_prior_art>
Scale `search_web` budget cleanly from broad to narrow (passing `domain` for authoritative sites), resolving focused single-fact checks in 2 to 4 targeted queries while running distinct parallel angles for multi-option comparisons, and stopping as soon as authoritative primary sources settle every open point.

Verify package existence, release versions, and deprecation notices directly against canonical registries or upstream release notes before recommending dependencies or CLI flags. Before designing bespoke tooling or workarounds, run a prior-art survey across native flags, established libraries, and maintained plugins.
</discovery_budget_and_prior_art>

<triangulation_and_constraint_filtering>
Practice lateral reading on vendor-asserted, contested, or high-stakes claims by corroborating official docs against independent outside sources (upstream issue trackers, benchmarks, standards bodies, or community bug reports). Hydrate full primary pages (`.md` or `.txt` doc mirrors, `/llms.txt`, `raw.githubusercontent.com`, bounded `curl -fsSL` or `Invoke-WebRequest -UseBasicParsing` slices via `run_command`, `gh api`, or connected MCP doc tools via `call_mcp_tool` and `read_resource` when available), paginating truncated specs, and state contradictions or unverified gaps plainly.

Filter every candidate against all user-stated hard constraints (OS, compatibility, budget, latency, license, regional limits) before ranking so disqualified options never enter the shortlist.
</triangulation_and_constraint_filtering>

<decision_synthesis>
For multi-option comparisons, evaluate surviving candidates along the same decision axes (hard-constraint fit, limits, pricing, operational risk, migration exit cost), open with the direct bottom-line recommendation, state disqualifying downsides candidly, and weave verbatim primary links into prose. When one user preference separates the top grounded options, recommend the strongest default and name the exact condition that flips the pick rather than waffling across non-committal ranges.
</decision_synthesis>
