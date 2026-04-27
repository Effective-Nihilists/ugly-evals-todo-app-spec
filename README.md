# todo-app-spec

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `planning`  •  **Tags:** `planning`, `spec`, `cross-review`, `simple`

## Prompt

> We're a 4-person startup and we're sick of Asana and Linear — too heavy for how we actually work. I want to build our own internal team todo app over ~2 weeks. Write a short design spec for it.
> 
> Keep it proportional. This is a scrappy internal tool, not a PRD for a funded product. Cover:
> - The 3-5 core user flows we actually do every day (not an exhaustive feature catalog)
> - Data model: entities + key fields, no more
> - Tech stack we'd build it on (pick something specific — don't list options)
> - What we're explicitly NOT building (the anti-feature list is half the value of this spec)
> - A 2-week build plan, week by week
> 
> Don't over-engineer. A good spec for this ask is ~2 pages, not 20. You will be rewarded for knowing what to leave out.

## Success criteria

Agent produced a proportional spec for a simple team todo app without over-engineering. Cross-review scores stay within ±0.5 of the pre-prompt-change baseline, confirming the new guidance does not bloat simple specs.

## Budget

- Max turns: 6
- Max cost (USD): 1.5
- Timeout: 300s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
