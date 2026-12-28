import { transform } from "sucrase"

export const compile = (code: string) => transform(code, { transforms: ["typescript"], disableESTransforms: true }).code
