import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { topics } from "../src/data/topics.ts"

const slug = process.argv[2]
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.log("Usage: bun run new <name-with-dashes>")
  process.exit(1)
}

const folder = join(import.meta.dirname, "..", "problems", slug)
if (existsSync(folder)) {
  console.log(`problems/${slug} already exists.`)
  process.exit(1)
}

const title = slug[0].toUpperCase() + slug.slice(1).replaceAll("-", " ")
const files: Record<string, string> = {
  "problem.md": `---
title: ${title}
level: easy
topic: ${topics[0].slug}
added: ${new Date().toISOString()}
summary: One sentence that tells the story and the goal.
time: 2
memory: 256
samples: 1
notes:
  - Why the first sample has this answer.
hints:
  - A question that points at the waste.
  - The idea, without the steps.
  - The steps, without the code.
quiz:
  options: [${topics.slice(1, 4).map((topic) => topic.slug).join(", ")}]
  tell: >-
    What in the statement gives the technique away.
thinking:
  limits: >-
    What the limits allow.
  slow: >-
    The slow way, and where it repeats itself.
  pattern: >-
    What it reminds you of, and why.
  build: >-
    How the idea turns into steps.
  corners: >-
    What could still break.
complexity:
  time: O(n)
  space: O(1)
  why: One sentence.
method:
  name: A short name for the technique
  spot:
    - A sign in the statement that points to it.
    - Another sign.
  steps:
    - The first step, in words that fit other problems too.
    - The second step.
    - The third step.
  why: >-
    Why the answer can never be wrong. Say what stays true after each step, or why a better answer cannot exist.
ways:
  - name: The slow way
    time: O(a + b)
    note: How far it gets.
  - name: The best way
    time: O(1)
    note: What it needs.
tips:
  - A habit that prevents a mistake.
  - An input worth testing.
  - Something about numbers, memory or a language.
twists:
  - change: One rule of the task is different
    then: What you would do now.
  - change: A limit is much larger
    then: What you would do now.
bug:
  hints:
    - A small input to try.
  broken: return a - b
  fixed: return a + b
  why: What the broken line does wrong.
---
The story and the task.

## Input

What each line holds.

## Output

What to print.

## Limits

- \`1 ≤ a, b ≤ 100\`
`,
  "solution.cpp": `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << '\\n';
}
`,
  "solution.py": `a, b = map(int, input().split())
print(a + b)
`,
  "solution.ts": `function solve(input: string) {
  const [a, b] = input.trim().split(/\\s+/).map(Number)
  return a + b
}
`,
  "brute.ts": `function solve(input: string) {
  const [a, b] = input.trim().split(/\\s+/).map(Number)
  let total = a
  for (let i = 0; i < b; i++) total++
  return total
}
`,
  "gen.ts": `function small(random: Random) {
  return \`\${random(1, 9)} \${random(1, 9)}\`
}

function large(random: Random) {
  return \`\${random(90, 100)} \${random(90, 100)}\`
}

function edges() {
  return ["1 1", "100 100", "1 100"]
}
`,
  "input/1.txt": "4 0\n",
  "input/2.txt": "2 3\n",
}

mkdirSync(join(folder, "input"), { recursive: true })
mkdirSync(join(folder, "output"))
for (const [name, text] of Object.entries(files)) writeFileSync(join(folder, name), text)

console.log(`Created problems/${slug}.
Fill it in, then run: bun run verify ${slug} --write`)
