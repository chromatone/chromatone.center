import fs from 'fs'
import { fileURLToPath } from 'url'
import { evaluate } from 'mdld-parse'

export default {
  load: async () => {
    const text = fs.readFileSync(fileURLToPath(new URL('./chroma.md', import.meta.url)), 'utf-8')
    const { records } = evaluate({ text })

    return Object.values(records['https://chromatone.center/chroma/Sets'])
  }
}