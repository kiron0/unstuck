import { mount } from "@/scripts/mount.ts"

mount("[data-linked]", (root, signal) => {
  const values = new Map<string, string>()
  for (const { dataset, textContent } of root.querySelectorAll<HTMLElement>("pre [data-var]")) {
    if (!values.has(dataset.var!)) values.set(dataset.var!, `${textContent!.slice(0, 24)} in sample 1`)
  }
  for (const code of root.querySelectorAll<HTMLElement>(".prose code")) {
    const value = values.get(code.textContent!)
    if (!value) continue
    code.dataset.var = code.textContent!
    code.dataset.value = value
  }

  const parts = [...root.querySelectorAll<HTMLElement>("[data-var]")]
  const show = (event: Event) => {
    const name = (event.target as Element).closest<HTMLElement>("[data-var]")?.dataset.var
    for (const part of parts) part.toggleAttribute("data-on", part.dataset.var === name)
  }
  root.addEventListener("pointerover", show, { signal })
  root.addEventListener("pointerleave", show, { signal })
})
