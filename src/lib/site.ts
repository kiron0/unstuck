export const site = {
  name: "Unstuck",
  title: "Unstuck: learn to think like a top coder",
  description:
    "Original DSA and contest problems that show how a strong coder gets to the answer: small hints, five clear steps, clean solutions and a bug to fix.",
  repo: "https://github.com/kiron0/unstuck",
  author: "Toufiq Hasan Kiron",
  authorUrl: "https://kiron.dev",
}

export const href = (path = "") => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`

export const inline = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll(/`([^`]+)`/g, "<code>$1</code>")
    .replaceAll(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
