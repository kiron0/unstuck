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
   | `problem.md` | The statement, hints, thinking steps, method, tips, quiz and bug |
   | `solution.cpp`, `solution.py`, `solution.ts` | Clean solutions |
   | `brute.ts` | A slow solution that is easy to trust |
   | `gen.ts` | Random small inputs, one large one, and a list of edge cases |
   | `input/`, `output/` | The samples, then the hidden tests |

3. Check it. `--write` also fills in the expected outputs.

   ```bash
   bun run verify my-problem --write
   ```

4. Check it once more with other random inputs.

   ```bash
   bun run verify my-problem --seed 2027
   ```

5. Run `bun run dev` and read the page once as someone who has never seen the problem.

## Before you write

Read about the technique on a few good pages first. Look for the signs that give it away, the slower ways and their cost, the reason why it is correct, the usual mistakes, and what people ask next. Then close the pages and explain it in your own words, for your own story.

## What goes into problem.md

The text above the statement has these parts. All of them are required.

| Part | What it says |
| --- | --- |
| `notes` | One line for each sample: why this is the answer |
| `hints` | Three hints, from a question to the steps without code |
| `quiz` | Three wrong topics, and what gives the right one away |
| `thinking` | The five steps from the limits to the corner cases |
| `complexity` | Time, memory and one sentence |
| `method` | The technique as something to keep: a short `name`, the signs in `spot`, three to five `steps`, and `why` it is correct |
| `ways` | Two to four ways from slow to best, each with its `time` and a `note` on how far it gets |
| `tips` | Three to five habits, tests or traps that help beyond this problem |
| `twists` | Two to four changes to the task, and what you would do `then` |
| `practice` | A link to a related problem on another site |
| `bug` | One broken line, the fixed line, two hints and the reason |

`method`, `ways`, `tips` and `twists` show up under "Keep the method" on the page.

- **`thinking` tells the story of this problem.** What you try first, what it wastes, and the idea that saves it.
- **`method` works without the story.** Someone should be able to use it on another problem.
- **`why` is a real reason.** Say what stays true after each step, or why no better answer can exist. "It works because it is greedy" is not a reason.
- **`tips` are concrete.** "Test one house at each end" helps. "Be careful" does not.
- **Quotes.** Put a line in single quotes when it contains a colon followed by a space.

## Edge cases

`edges` in `gen.ts` returns a list of inputs. Think about what could break a solution:

- The smallest input, and the largest one the limits allow.
- All values equal, all at the highest value, all `0` where that is allowed.
- Rising, falling and alternating values. For maps, a long chain, a star and a ring.
- Answers that need more than 32 bits.
- The input on which your solution is slowest.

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
- The solution matches the slow one on 1,000 random inputs, and on every edge case that the slow one can finish.
- The C++, Python and TypeScript versions give the same answers, and finish the largest input and every edge case in time.
- The method, ways, tips and twists are there.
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
