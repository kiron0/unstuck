let last = 0

export const nextId = (name: string) => `${name}-${(last++).toString(36)}`
