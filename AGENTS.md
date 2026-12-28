Keep all project source files, markup, styles, assets and configuration free of comments. Do not add comments in future edits.

Never push to `main`. Push every change to `dev` first. GitHub checks pull requests only, so run `bun run verify` and `bun run build` before each push. At the end of the day, open one pull request from `dev` to `main` and merge it with a merge commit once the checks pass. Merging deploys the site.

Everything about one problem lives in `problems/<name>/`. To add one, run `bun run new <name>`, fill in the files, then run `bun run verify <name> --write`. Do not push a problem that fails `bun run verify`.

- Write a new story for every problem. Never copy or translate a statement from Codeforces, LeetCode or any other site. Link to a related problem in `practice` instead, and only after you have opened the page and checked its name.
- `input/` and `output/` hold the samples first, then the hidden tests. Keep each file under 64 KB. Big inputs come from `large` in `gen.js`.
- `brute.js` must use a different, simpler method than the solution.
- `bug.fixed` is one line that appears exactly once in `solution.js`. `bug.broken` replaces it. The broken version must pass the samples and fail a hidden test.
- The five thinking steps are always the same: limits, slow, pattern, build, corners. Say how someone finds the idea, not only what the idea is.
- Use plain words and short sentences. No em dashes.
