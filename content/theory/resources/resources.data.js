import fs from 'fs'
import { fileURLToPath } from 'url'
import { evaluate } from 'mdld-parse'

export default {
  load: async () => {
    const text = fs.readFileSync(fileURLToPath(new URL('./resources.mdld', import.meta.url)), 'utf-8')
    return evaluate({ text }).records['https://chromatone.center/theory/resources/Resources']
  }
}