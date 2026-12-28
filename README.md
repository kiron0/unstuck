<p align="center">
  <img src="assets/icon.png" width="112" height="112" alt="Unstuck icon" />
</p>

<h1 align="center">Unstuck</h1>

<p align="center">
  Learn to think like a top coder.<br />
  Original DSA and contest problems that show how someone gets to the answer, not only the answer.
</p>

<p align="center">
  <a href="https://github.com/kiron0/unstuck/actions/workflows/deploy.yml"><img src="https://github.com/kiron0/unstuck/actions/workflows/deploy.yml/badge.svg" alt="Check and deploy" /></a>
  <img src="https://img.shields.io/badge/Astro-7-3a53ee?logo=astro&logoColor=white" alt="Astro 7" />
  <img src="https://img.shields.io/badge/C%2B%2B%20%C2%B7%20Python%20%C2%B7%20JavaScript-3a53ee" alt="Solutions in C++, Python and JavaScript" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-3a53ee" alt="MIT license" /></a>
</p>

<p align="center">
  <a href="https://kiron0.github.io/unstuck/"><strong>Open Unstuck</strong></a> ·
  <a href="https://kiron0.github.io/unstuck/problems/">Problems</a> ·
  <a href="https://kiron0.github.io/unstuck/topics/">Topics</a> ·
  <a href="https://kiron0.github.io/unstuck/quiz/">Pattern quiz</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/home-dark.png" />
    <img src="assets/home.png" width="100%" alt="The Unstuck home page. A row of lanterns shows how two pointers find the shortest stretch with three colours, above the five thinking steps." />
  </picture>
</p>

## See how someone gets there

Every problem walks through the same five steps. Each step asks a question first, so you can answer it before you read on.

1. **Read the limits.** How much time do you have?
2. **Try the slow way.** Where does it waste work?
3. **Spot the pattern.** What have you seen before?
4. **Build on it.** How do the pieces fit?
5. **Check the corners.** What could still break?

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/thinking-dark.png" />
    <img src="assets/thinking.png" width="100%" alt="A problem page with three thinking steps open on the left and the code editor on the right." />
  </picture>
</p>

## Get help in small steps

- **Three hints.** The first one only points at the waste. The next one appears after you open it.
- **Tests in the browser.** Write JavaScript, run it, and see the exact input that breaks it. The last test is as big as the limits allow.
- **A broken version to fix.** It passes the samples and still fails. Find the one wrong line.
- **Clean solutions.** C++, Python and JavaScript, with the time and memory they need.
- **A pattern quiz.** One sentence and the limits. Name the technique.
- **The same idea on Codeforces.** Each problem links to a real one for more practice.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/bug-dark.png" />
    <img src="assets/bug.png" width="100%" alt="The find the bug mode after a run. The samples pass, and test 3 shows the input, the expected answer and the wrong answer." />
  </picture>
</p>

## Use C++, Python or another language

The tests are plain files, in the layout that [exvex](https://exvex.js.org) reads.

```bash
git clone https://github.com/kiron0/unstuck
cd unstuck/problems/festival-lights
npx exvex test my.cpp
```

## Every solution is checked

`bun run verify` runs on every push. Nothing goes live until all of this is true:

- The solution matches a slow, simple one on 300 random inputs.
- The C++, Python and JavaScript versions give the same answers, and finish the largest input in time.
- The broken version passes the samples and fails a hidden test.

## Add a problem

```bash
bun install
bun run new my-problem
bun run verify my-problem --write
bun run dev
```

`new` creates a folder with everything a problem needs. `verify --write` fills in the expected outputs and tells you what is wrong. Please write your own story, and don't copy a statement from another site.

| File | What it holds |
| --- | --- |
| `problem.md` | The statement, hints, thinking steps, quiz and bug |
| `solution.cpp`, `solution.py`, `solution.js` | Clean solutions |
| `brute.js` | A slow solution that is easy to trust |
| `gen.js` | Random small inputs, and one large one |
| `input/`, `output/` | The samples, then the hidden tests |

The site is built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## License

[MIT](LICENSE) © [Toufiq Hasan Kiron](https://kiron.dev)
