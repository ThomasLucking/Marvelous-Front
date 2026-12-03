---
name: marvelous-pr-review
description: Review a PR in this repo against its spec, the CLAUDE.md hard rules and the docs, then post short inline comments on the exact file/line.
disable-model-invocation: true
---

# marvelous-pr-review

Usage: `/marvelous-pr-review <PR number or URL>`. No argument → ask for the PR number.

## 1. Load the PR

```bash
gh pr view <N> --json number,title,body,author,headRefName,headRefOid,baseRefName,files,commits
gh pr diff <N>
gh pr checks <N>
```

Read every changed file in full at the PR head (`gh api repos/{owner}/{repo}/contents/<path>?ref=<headRefOid>`), not just the hunks.

Find the spec the PR implements: from the branch name (`feat/04-atoms-invert` → `specs/04-atoms-invert.md`), the title (`(spec 04)`) or the body. Read every issue it names (`closes #10`, commit messages): `gh issue view <N>`. A `feat/` PR with no spec and no issue → that is a finding.

Do not check out the PR branch or create a worktree: read files through `gh api` / `git show`.

## 2. Review

Read the rules before judging; they are the yardstick, not your taste. Read them as they are on the PR's base branch (`git fetch origin <baseRefName>`, then `git show origin/<baseRefName>:<path>`), not your local checkout: a rule the PR author cannot see is not a finding.

- **Hard rules** (`CLAUDE.md` "Hard rules", `specs/README.md` "Rules every spec inherits"). Grep the added lines for each:
  - Colour: hex, `oklch(`, `rgb(` or primitive tokens (`--ink-*`, `--piece-*`) inside `src/components/{atoms,molecules,organisms}`. Semantic tokens only (ADR 0002).
  - Motion: `transition`, tweens, springs, easing outside Drift and the Block wall (ADR 0001, 0003, 0004). Motion triggers other than Wake refresh, Scanline draw, Typewriter, Falling blocks, Drift, Block wall glide/Sway/pointer follow/click (ADR 0004, 0005). A Refresh on scroll, hover or focus.
  - `prefers-reduced-motion` handled for any new motion (rule 5).
  - Rounded corners other than the ServiceRow toggle; hover styles outside `@media (hover: hover)`.
  - Real client logos, undithered photos.
- **Layers** (`ARCHITECTURE.md` §2 and §3): file in the right folder; each layer imports only from the layers below it; behaviour wrappers draw nothing; templates hold no copy; copy lives in `src/content/`.
- **Technical**: React 19 / TypeScript idioms, no `any` or dead code, the `@/` import alias, committed build output or secrets, failing checks.
- **Spec**: every item in the spec's **Build** and **Done when** is met, or the PR says why not. Nothing from its **Not here** list slipped in. A missing item conflicts with `specs/<file>.md:<line>` (quote it). Where the spec and `pocs/v3/` disagree, the POC wins (`specs/README.md`): check the **Port from** lines when the output looks off.
- **Docs**: terms match `docs/CONTEXT.md` (no `_Avoid_` words in code, comments or docs). A new term or design decision → `docs/CONTEXT.md` or a new ADR updated in the PR (hard rule 8). Folder or layer changes → `ARCHITECTURE.md` updated; "Current state" in `CLAUDE.md` and §6 "Known gaps" still true. Token values match `docs/design-system.md`. Doc edits belong on a `docs/` branch, not mixed into a `feat/` PR, unless the PR says why.

Done when every changed file has been checked against all five lists. A **conflict** is two sources that disagree (code vs spec, doc vs code, doc vs doc): open both and quote the exact line of each.

## 3. Write findings

One finding = one comment, pinned to the exact line it's about. Body format, nothing else:

~~~
**<Short title>**

**Conflicts:** `<other/file.md:line>`

<One or two plain sentences: what is wrong and what to do.>

<details>
<summary>Prompt for an agent</summary>

```text
In `<file>:<line>`, <what to change>.
<Why, in a few words>.
Done when <checkable condition>.
```

</details>

<details>
<summary>Code to fix it yourself</summary>

```<lang>
// <file>
<the fixed code, only the lines that change plus 1-2 lines of context>
```

</details>
~~~

- Keep the empty line between each part, also around `<summary>` and the code fences: GitHub joins lines with no gap into one paragraph and won't render markdown inside `<details>` without it.
- The `Conflicts` line appears only when the issue contradicts another file.
- One sentence per line in every prompt: a code block never wraps, so one long line scrolls off screen.
- The prompt is self-contained: an agent with no other context can apply it from the file path, line and done condition alone.
- The code block appears only when the fix is under 20 lines in one file. Bigger or multi-file fixes get the prompt only.
- The snippet must be correct code at the PR head: read the surrounding file before writing it.
- Use the repo's terms (Paper, Ink, Role, Refresh, Invert…) in every comment.

Skip nits oxlint catches; report real issues only. Zero findings is a valid result.

The review `body` (the global comment) holds PR-level findings (title, `Conflicts`, description only: no per-finding `<details>`), then ends with every prompt combined, numbered in the same order as the findings:

~~~
<details>
<summary>Prompt to fix all issues</summary>

```text
Fix these issues in PR #<N>:

1. <prompt of finding 1, line 1>
   <line 2, indented 3 spaces>
   Done when <condition>.
2. <prompt of finding 2>
```

</details>
~~~

## 4. Confirm, then post

Show the user the list (`file:line` + body). Post only after they approve. Then post one review, event `COMMENT`:

```bash
gh api repos/{owner}/{repo}/pulls/<N>/reviews --input review.json
# review.json: {"commit_id":"<headRefOid>","event":"COMMENT","body":"","comments":[{"path":"...","line":12,"side":"RIGHT","body":"..."}]}
```

A finding about the PR itself (no spec or issue, empty description) goes in the review `body`, same format. A line comment must target a line inside the diff. When the issue is on an unchanged line or the whole file (e.g. `docs/CONTEXT.md` never updated), post a file-level comment instead:

```bash
gh api repos/{owner}/{repo}/pulls/<N>/comments -f commit_id=<headRefOid> -f path=<path> -f subject_type=file -f body="..."
```

Write `review.json` in the scratchpad. Finish by printing the review URL and the count of comments posted.
