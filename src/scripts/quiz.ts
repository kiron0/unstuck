import { mount } from "@/scripts/mount.ts"

interface Round {
  title: string
  path: string
  summary: string
  limits: string[]
  answer: string
  options: string[]
  tell: string
}

const shuffle = <T>(list: T[]) =>
  list
    .map((value) => ({ value, key: Math.random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ value }) => value)

mount("[data-quiz]", (root) => {
  const all = JSON.parse(root.dataset.quiz!) as Round[]
  const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-${name}]`)!
  const template = root.querySelector<HTMLTemplateElement>("[data-option-template]")!
  let rounds: Round[] = []
  let at = 0
  let right = 0
  let seconds = 0
  let started = 0
  let missed: Round[] = []

  const ask = () => {
    const round = rounds[at]
    find("bar").style.width = `${(at / rounds.length) * 100}%`
    find("count").textContent = `${at + 1} of ${rounds.length}`
    find("score").textContent = at ? `${right} right` : ""
    find("question").textContent = round.summary
    find("limits").replaceChildren(
      ...round.limits.map((limit) => {
        const item = document.createElement("li")
        item.className = "rounded-lg bg-sunken px-2.5 py-1.5 [&_code]:bg-transparent! [&_code]:p-0!"
        item.innerHTML = limit
        return item
      }),
    )
    find("options").replaceChildren(
      ...shuffle(round.options).map((name) => {
        const button = template.content.firstElementChild!.cloneNode(true) as HTMLButtonElement
        button.textContent = name
        button.addEventListener("click", () => answer(button, name))
        return button
      }),
    )
    find("result").hidden = true
    started = performance.now()
  }

  const answer = (button: HTMLButtonElement, name: string) => {
    const round = rounds[at]
    const took = (performance.now() - started) / 1000
    const good = name === round.answer
    seconds += took
    if (good) right++
    else missed.push(round)
    for (const other of find("options").querySelectorAll("button")) {
      other.disabled = true
      if (other.textContent === round.answer) other.dataset.mark = "right"
    }
    if (!good) button.dataset.mark = "wrong"
    find("verdict").textContent = good ? `Right, in ${Math.max(1, Math.round(took))} s.` : `It is ${round.answer.toLowerCase()}.`
    find("tell").innerHTML = round.tell
    find<HTMLAnchorElement>("link").href = round.path
    find("next").textContent = at === rounds.length - 1 ? "See the result" : "Next one"
    find("result").hidden = false
    find("next").focus({ preventScroll: true })
  }

  const finish = () => {
    find("bar").style.width = "100%"
    find("round").hidden = true
    find("end").hidden = false
    find("total").textContent = `${right} of ${rounds.length} right`
    find("pace").textContent = `You took ${Math.round(seconds / rounds.length)} seconds per question.`
    find("missed").hidden = missed.length === 0
    find("missed-list").replaceChildren(
      ...missed.map((round) => {
        const item = document.createElement("li")
        item.className = "border-t"
        const link = document.createElement("a")
        link.href = round.path
        link.className = "flex justify-between gap-4 py-3 hover:text-brand"
        const title = document.createElement("span")
        title.textContent = round.title
        const topic = document.createElement("span")
        topic.className = "text-soft"
        topic.textContent = round.answer
        link.append(title, topic)
        item.append(link)
        return item
      }),
    )
  }

  const begin = () => {
    rounds = shuffle(all)
    at = right = seconds = 0
    missed = []
    find("round").hidden = false
    find("end").hidden = true
    ask()
  }

  find("next").addEventListener("click", () => {
    at++
    if (at < rounds.length) ask()
    else finish()
  })
  find("again").addEventListener("click", begin)
  begin()
})
