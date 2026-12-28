# Contributing to Unstuck

Thanks for helping. You can add a problem, fix a mistake or improve the site.

## Run the site

You need [Bun](https://bun.sh) and Node.js 24. To check problems, you also need `g++` and `python3`.

```bash
git clone https://github.com/kiron0/unstuck
cd unstuck
bun install
bun run dev
```

The site is built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). Pages and components are in `src/`, and every problem is in `problems/`.

## Add a problem

1. Create the folder. It comes with a small example in every file.

   ```bash
   bun run new my-problem
   ```

2. Replace the example with your own problem.

   | File | What it holds |
   | --- | --- |
   | `problem.md` | The statement, hints, thinking steps, quiz and bug |
   | `solution.cpp`, `solution.py`, `solution.ts` | Clean solutions |
   | `brute.ts` | A slow solution that is easy to trust |
   | `gen.ts` | Random small inputs, and one large one |
   | `input/`, `output/` | The samples, then the hidden tests |

3. Check it. `--write` also fills in the expected outputs.

   ```bash
   bun run verify my-problem --write
   ```

4. Run `bun run dev` and read the page once as someone who has never seen the problem.

## What makes a good problem

- **Your own story.** Don't copy or translate a statement from another site. Link to a related problem in `practice` instead.
- **Thinking that teaches.** Say how someone finds the idea, not only what the idea is.
- **Hints that go slowly.** The first one only points at the waste. The last one stops before the code.
- **A bug worth finding.** It changes one line of `solution.ts`, passes the samples and fails a hidden test.
- **Small test files.** Keep each one under 64 KB. Big inputs come from `large` in `gen.ts`.
- **Plain words.** Use short sentences.

## What gets checked

GitHub runs `bun run verify` on every pull request, and again before the site goes live. Pushes to `dev` are not checked, so run it yourself first. A problem passes when:

- The TypeScript files have no type errors.
- The solution matches the slow one on 300 random inputs.
- The C++, Python and TypeScript versions give the same answers, and finish the largest input in time.
- The broken version passes the samples and fails a hidden test.

If you changed the site, run `bun run build` too.

## Test a solution in your own editor

The tests are plain files, in the layout that [exvex](https://exvex.js.org) reads.

```bash
cd problems/festival-lights
npx exvex test my.cpp
```

## Send your change

Start from the `dev` branch and open your pull request against `dev`, with one problem or one fix. Say what you changed and why.

`dev` goes into `main` through a pull request once the checks pass. The site goes live from `main`.
