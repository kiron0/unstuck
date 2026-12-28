Keep all project source files, markup, styles, assets and configuration free of comments. Do not add comments in future edits.

Never push to `main`. Push every change to `dev` first. GitHub checks pull requests only, so run `bun run verify` and `bun run build` before each push. At the end of the day, open one pull request from `dev` to `main` and merge it with a merge commit once the checks pass. Merging deploys the site.

Everything about one problem lives in `problems/<name>/`. To add one, run `bun run new <name>`, fill in the files, then run `bun run verify <name> --write`. Do not push a problem that fails `bun run verify`.

- Write a new story for every problem. Never copy or translate a statement from Codeforces, LeetCode or any other site. Link to a related problem in `practice` instead, and only after you have opened the page and checked its name.
- `input/` and `output/` hold the samples first, then the hidden tests. Keep each file under 64 KB. Big inputs come from `large` in `gen.ts`.
- `brute.ts` must use a different, simpler method than the solution.
- `bug.fixed` is one line that appears exactly once in `solution.ts`. `bug.broken` replaces it. The broken version must pass the samples and fail a hidden test.
- The five thinking steps are always the same: limits, slow, pattern, build, corners. Say how someone finds the idea, not only what the idea is.
- Use plain words and short sentences. No em dashes.

The site moves between pages without a full reload, so a script runs once and the page under it changes. Wrap page code in `mount(selector, setup)` from `src/scripts/mount.ts`, and pass its `signal` to every listener on `window` or `document`. Use the inputs in `src/components/ui/` and the `field` class, never a bare `<input>`, `<select>` or `<dialog>`. Links to other websites use `ExternalLink`, so they open in a new tab. Icons are drawn in `src/components/Icon.astro`; do not add an icon package.
